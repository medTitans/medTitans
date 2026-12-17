create table public.medora_demo (
 owner_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
 payload jsonb not null check(jsonb_typeof(payload)='object' and octet_length(payload::text)<5000000),
 updated_at timestamptz default now() not null);
alter table public.medora_demo enable row level security;
revoke all on public.medora_demo from anon, public, authenticated;
grant select,insert,update on public.medora_demo to authenticated;
create policy own_demo on public.medora_demo for all to authenticated using ((select auth.uid())=owner_id) with check ((select auth.uid())=owner_id);
