create schema if not exists medora_private;
revoke all on schema medora_private from public, anon, authenticated;
create table medora_private.owners(
 email text primary key check(email=lower(trim(email))),
 account uuid unique references auth.users(id),
 rev bigint not null default 0, enabled boolean not null default true);
create table medora_private.records(
 account uuid references medora_private.owners(account) not null,
 kind text check(kind in ('p','a','r','fees','cfg','fav')),
 ident text check(ident ~ '^[0-9]{1,32}$'),
 seq bigint generated always as identity, data jsonb not null, primary key(account,kind,ident));
create table medora_private.events(
 account uuid not null, at_time timestamptz default clock_timestamp(),
 revision bigint not null, operation text not null, keys_changed jsonb);
alter table medora_private.owners enable row level security;
alter table medora_private.records enable row level security;
alter table medora_private.events enable row level security;
revoke all on all tables in schema medora_private from public,anon,authenticated;
create function public.medora_sync(expected bigint default null,changes jsonb default null,request_id uuid default null)
returns jsonb language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid(); v bigint; item jsonb; result jsonb; k text; i text; payload jsonb;
begin
 if u is null then raise insufficient_privilege; end if;
 if exists(select 1 from auth.mfa_factors f where f.user_id=u and f.status='verified')
    and (auth.jwt()->>'aal') is distinct from 'aal2' then
   raise insufficient_privilege using message='MFA required';
 end if;
 update medora_private.owners o set account=u from auth.users a
 where a.id=u and a.email_confirmed_at is not null and lower(a.email)=o.email
 and o.account is null and o.enabled;
 select rev into v from medora_private.owners where account=u and enabled for update;
 if not found then raise insufficient_privilege; end if;
 if changes is null then
  select coalesce(jsonb_object_agg(kind,rows),'{}') into result from (
  select kind,jsonb_agg(data order by seq) as rows from medora_private.records where account=u group by kind) q;
  insert into medora_private.events values(u,default,v,'read',null);
  return jsonb_build_object('rev',v,'rows',result);
 end if;
 if request_id is null or jsonb_typeof(changes)<>'array' or jsonb_array_length(changes)=0 then raise exception 'invalid'; end if;
 if expected is distinct from v then
  if expected=v-1 and exists(select 1 from medora_private.events where account=u and revision=v and operation=request_id::text) then return jsonb_build_object('rev',v); end if;
  return jsonb_build_object('conflict',true);
 end if;
 for item in select * from jsonb_array_elements(changes) loop
  k:=item->>'kind'; i:=item->>'id'; payload:=item->'data';
  if k in ('cfg','fav') and i<>'0' then raise exception 'invalid'; end if;
  if payload is null then
   if k<>'fees' then raise exception 'invalid'; end if;
   delete from medora_private.records where account=u and kind=k and ident=i;
  else
   if k='fav' then
    if jsonb_array_length(payload)<>10 then raise exception 'invalid'; end if;
   elsif jsonb_typeof(payload)<>'object' or (k<>'cfg' and (payload->>'id') is distinct from i) then raise exception 'invalid';
   end if;
   insert into medora_private.records as old(account,kind,ident,data) values(u,k,i,payload)
   on conflict(account,kind,ident) do update set data=excluded.data
    where old.kind<>'r' or old.data->>'done' is distinct from 'true';
   if not found then raise exception 'final'; end if;
  end if;
 end loop;
 update medora_private.owners set rev=v+1 where account=u;
 insert into medora_private.events values(u,default,v+1,request_id::text,(select jsonb_agg(x-'data') from jsonb_array_elements(changes) x));
 return jsonb_build_object('rev',v+1);
end $$;
revoke all on function public.medora_sync(bigint,jsonb,uuid) from public,anon,authenticated;
grant execute on function public.medora_sync(bigint,jsonb,uuid) to authenticated;
