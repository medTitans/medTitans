const fs=require('node:fs'),assert=require('node:assert/strict')
const source=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>')[1].split('</script>')[0]
let prints=0,window={print(){prints++}},nodes={},document={body:{},querySelector:k=>document.getElementById(k),getElementById:k=>nodes[k]??={style:{},value:'',scrollHeight:90,clientHeight:200,clientWidth:200,scrollWidth:100,classList:{add(){}},showModal(){},close(){},querySelector(){return null}}},localStorage={getItem(){},setItem(k,v){this[k]=v}},confirm=()=>true,scrollTo=()=>{}
assert.ok(fs.readFileSync(process.argv[2]||'index.html','utf8').includes('#sheet .identity,#sheet .medical{display:grid;text-align:center;'))
let fetch
eval(source.replace('/*CONFIG*/null','{url:"https://example.invalid",key:"fake"}')+`
assert.equal(date('2026-01-09'),'09/01/2026')
assert.equal(isoDate('29/02/2024'),'2024-02-29')
assert.equal(isoDate('29/02/2025'),'')
assert.equal(isoDate('31/04/2026'),'')
assert.equal(datesIn('Kontroll më 1.2.2027'),'Kontroll më 01/02/2027')
if(catalog.icd.length){
 assert.equal(catalog.icd.length,10633)
 assert.equal(new Set(catalog.icd.map(x=>x.split(' ')[0])).size,10633)
 assert.ok(catalog.icd.every((x,i)=>x.split(' ')[0]===catalog.en[i].split(' ')[0]&&x.split(' · ')[1].length>2))
 $('filter').focus=()=>{}
 lookup(4);$('filter').value='N80.1';$('filter').oninput()
 assert.match(matches[0],/Endometrioza e ovarit/)
 $('langICD').selectedIndex=1;$('langICD').onchange()
 assert.match(matches[0],/Endometriosis of ovary/)
 $('langICD').selectedIndex=0;$('filter').value='O03.0';$('filter').oninput()
 assert.match(matches[0],/Aborti spontan/)
}
for(let i=0;i<8;i++)page(i)
let patient=db.p[0],pid=patient.id
start(pid,db.a[0].id)
$('kind').value='Obstetrikë';$('t4').value='Diagnoza test <X>';$('t5').value='Tekst demonstrues';sync()
assert.equal(JSON.parse(localStorage[key]).r[0].txt[4],$('t4').value)
db.cfg.place='Kijevë';let draft=current;preview(draft)
assert.ok($('paper').innerHTML.includes('&lt;X&gt;'))
assert.ok($('paper').innerHTML.includes(note))
assert.ok(!reportHTML({...draft,kind:types[0]}).includes(note))
assert.ok(!reportHTML({...draft,includeEcho:false}).includes(note))
assert.equal(reportHTML({...draft,note:note}).split(note).length,2)
assert.ok(reportHTML({...draft,note:'Tekst personal'}).includes('Tekst personal'))
assert.ok($('paper').innerHTML.includes('>Printo</button>'))
assert.equal($('printReport').disabled,false)
$('printReport').onclick();assert.equal(prints,1);assert.equal(draft.done,false)
assert.equal($('printHelp').hidden,false)
window.top={}
let calls=0,markup=''
window.open=()=>({document:{open(){},write(html){markup=html},close(){},images:[],getElementById(){return {}}},focus(){},print(){calls++}})
$('sheet').outerHTML='<section id="sheet">DEMO</section>'
$('printReport').onclick();assert.equal(calls,1);assert.ok(markup.includes('DEMO'));assert.ok(!markup.includes('confirmReport'))
window.open=()=>null
$('printReport').onclick();assert.equal(prints,2)
prints=1;delete window.top

assert.ok($('paper').innerHTML.includes('DRAFT ·'))
$('confirmReport').onclick();assert.ok(draft.done)
assert.ok(!$('paper').innerHTML.includes('DRAFT ·'))
$('printReport').onclick();assert.equal(prints,2)
assert.equal(draft.echoSnapshot,note)
assert.ok(echoText({...draft,done:false,screening:1}).includes('51%'))
assert.ok(echoText({...draft,done:false,screening:2}).includes('84%'))
assert.equal(echoText({...draft,screening:2}),note)
assert.equal(echoText({...draft,done:false,kind:types[0],screening:2}),'')
assert.ok(reportHTML(draft).includes(note))
assert.ok(!reportHTML({...draft,echoSnapshot:undefined}).includes(note))
assert.equal(db.a[0].status,'Përfunduar')
patient.name='E ndryshuar'
assert.equal(draft.patient.name,'Arta Demo')
db.cfg.place='Pejë'
assert.ok(reportHTML(draft).includes(date(draft.day)+'<br>Kijevë'))
assert.ok(reportHTML({...draft,config:db.cfg}).includes(date(draft.day)+'<br>Pejë'))
assert.ok(!reportHTML({...draft,config:{...db.cfg,place:''}}).includes(date(draft.day)+'<br>'))
for(let i=0;i<10;i++)$('t'+i).value=''
start(pid);assert.equal(current.txt[4],'');assert.equal(current.txt[5],'')
assert.deepEqual(gestation('01/10/2026','2026-12-20'),{weeks:11,days:3,due:'2027-07-08'})
const sample15={...draft,done:false,kind:types[1],day:'2026-12-20',v:['','','01/10/2026','1','0','','']}
assert.match(reportHTML(sample15),/MF:.*01.10.2026.*TL:.*08.07.2027.*L:.*Ab:/)
assert.ok(!reportHTML({...sample15,kind:types[0]}).includes('TL:'))
assert.ok(!reportHTML({...sample15,done:true,dueSnapshot:undefined}).includes('TL:'))
assert.ok(reportHTML({...sample15,done:true,dueSnapshot:'09/07/2027'}).includes('09/07/2027'))
assert.equal(due15('','2026-01-01'),'')
assert.equal(gestation('29/02/2024','2024-03-07').weeks,1)
assert.equal(gestation('31/02/2024','2024-03-07'),null)
assert.equal(gestation('10/03/2024','2024-03-07'),null)
assert.equal(gestation('','2024-03-07'),null)
assert.equal(priorVisits(current)[0].id,draft.id)
assert.equal(priorVisits({...current,pid:'999'}).length,0)
$('take4').checked=true
confirm=()=>false;applyFields(draft.id);assert.equal(current.txt[4],'')
confirm=()=>true;applyFields(draft.id);assert.equal(current.txt[4],draft.txt[4]);assert.equal(current.txt[5],'')
let immutable=JSON.stringify(draft),second=newRevision(draft,'Korrigjim prove')
second.txt[4]='Version tjetër';second.v[0]='Alergji provë';second.control=true
db.r.push(second)
assert.equal(latestReports()[0],draft)
second.done=true;second.patient=draft.patient;second.config=draft.config
assert.equal(JSON.stringify(draft),immutable)
assert.equal(latestReports()[0],second)
assert.equal(amendable(draft),false)
assert.equal(rootId(newRevision(second,'test')),draft.id)
assert.match(allergyInfo(current),/Alergji provë/)
assert.match(reportHTML(draft),/Zëvendësuar/)
db.fees.push({id:draft.id,day:draft.day,amount:30})
assert.deepEqual(dayTotals(draft.day),{patients:1,visits:1,controls:1,unknown:0,income:30})
db.fees.pop();db.r.pop()
let prevented=false
shortcut15({ctrlKey:true,key:'s',preventDefault(){prevented=true}})
assert.ok(prevented)
$('sheet').scrollHeight=500;preview(current);assert.equal($('confirmReport').disabled,true);assert.equal($('printReport').disabled,true);$('printReport').onclick();assert.equal(prints,2)
for(let i=0;i<8;i++)page(i)
assert.deepEqual(linesForPrint('Caps.Neogravigill s.1x1, Tbl.Utrogestan a 200 mg',5),['Caps.Neogravigill s.1x1','Tbl.Utrogestan a 200 mg'])
assert.deepEqual(linesForPrint('A 0,5 mg, B 1,25 mg',0),['A 0,5 mg, B 1,25 mg'])
assert.deepEqual(linesForPrint('Hemogrami, CRP, SE',6),['Hemogrami, CRP, SE'])
for(let i=0;i<10;i++)assert.deepEqual(linesForPrint('A\\nB',i),[6,7].includes(i)?['A, B']:['A','B'])
assert.equal((clinicalHTML(['a','','b']).match(/class="entry"/g)||[]).length,2)
const branded=reportHTML({...draft,config:{...db.cfg,clinic:'AR-JETA',logo:'data:image/png;base64,AA=='}})
assert.match(branded,/clinicHead.*clinicName.*Ordinanca Specialistike.*Gjinekologjike.*"AR-JETA".*clinicLogo.*<img .*clinicInfo/)
const other=reportHTML({...draft,config:{clinic:'Test & Co',doc:'Dr. Test',phone:'123',mail:'a@example.com',address:'Rruga'}})
assert.ok(other.includes('Test &amp; Co'))
assert.ok(other.includes('Dr. Test</b>123<br>a@example.com<br>Rruga'))
assert.ok(!other.includes('AR-JETA'))
assert.ok(fs.readFileSync(process.argv[2]||'index.html','utf8').includes('minmax(0,1fr) 38mm minmax(0,1fr)'))
const layout=reportHTML({...draft,v:['A','120/80','10.12','2','1','AB+','62']})
assert.match(layout,/identity.*Emri dhe mbiemri.*Datëlindja.*Vendbanimi.*Profesioni.*medical .*Alergjitë.*TA:.*Grupi i gjakut.*Pesha.*obstetric.*MF:.*L:.*Ab:.*clinical.*signature/)
assert.deepEqual(linesForPrint('CRP 2,5\\nHb 12,6',7),['CRP 2,5, Hb 12,6'])
console.log('OK',catalog.icd.length,catalog.med.length)
;(async()=>{
const before=localStorage[key]
let serverRows={},attempts=[],fail=false
fetch=async(url,opt)=>{
 const x=JSON.parse(opt.body)
 if(url.includes('/auth/'))return {ok:true,json:async()=>({access_token:'fake',user:{id:'test'},expires_in:3600})}
 if(!x.changes)return {ok:true,json:async()=>({rev:0,rows:serverRows})}
 attempts.push(x)
 if(fail)throw Error()
 return {ok:true,json:async()=>({rev:x.expected+1})}
}
$('email9').value='test@example.invalid'
await enter({preventDefault(){}})
assert.ok(first);assert.equal(db.p.length,0);assert.match(main.innerHTML,/Regjistro ordinancën/)
db.cfg.clinic='Test';db.cfg.doc='Dr. Test';save();assert.equal(stored,false);await flush()
assert.ok(stored&&!first);assert.equal(rev,1);assert.equal(attempts[0].changes[0].kind,'cfg')
db.p.push({name:'Demo',id:'123'});fail=true;save();await flush();assert.equal(stored,false)
db.p[0].name='Demo 2';fail=false;await flush();assert.equal(rev,3)
assert.equal(attempts[1].request_id,attempts[2].request_id)
assert.equal(attempts[3].changes[0].data.name,'Demo 2')
assert.equal(localStorage[key],before)
clearTimeout(delay);clearTimeout(refreshTimer);clearTimeout(idle);clearTimeout(timer)
const secure=await seal14('test-only passphrase 14',{db,rev,stored})
const recovered=await read14('test-only passphrase 14',secure)
assert.deepEqual(recovered.db,db)
await assert.rejects(read14('invalid',secure))
const damaged=new Uint8Array(await secure.arrayBuffer());damaged[damaged.length-1]^=1
await assert.rejects(read14('test-only passphrase 14',new Blob([damaged])))
assert.equal(activeFactor({user:{factors:[{id:'factor',factor_type:'totp',status:'verified'}]}}).id,'factor')
await assert.rejects(verifyCode(session,'id','12'))
const routes=[]
fetch=async(url,opts)=>{routes.push(url);return {ok:true,json:async()=>url.endsWith('/challenge')?{id:'challenge'}:{access_token:'example',refresh_token:'test',user:{id:'test'}}}}
await verifyCode(session,'id','123456');assert.ok(routes[1].endsWith('/factors/id/verify'))
preview({id:'unconfirmed',done:true});assert.ok($('notice').textContent.includes('konfirmuar'));clearTimeout(timer)
console.log('Cloud simulation, MFA, archive and pending print checks OK')
})().catch(err=>{console.error(err);process.exit(1)})
`)
