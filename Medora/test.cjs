const fs=require('node:fs'),assert=require('node:assert/strict')
const source=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>')[1].split('</script>')[0]
let nodes={},document={body:{},querySelector:k=>document.getElementById(k),getElementById:k=>nodes[k]??={style:{},value:'',scrollHeight:90,clientHeight:200,clientWidth:200,scrollWidth:100,classList:{add(){}},showModal(){},close(){},querySelector(){return null}}},localStorage={getItem(){},setItem(k,v){this[k]=v}},confirm=()=>true,scrollTo=()=>{}
eval(source+`
for(let i=0;i<8;i++)page(i)
let patient=db.p[0],pid=patient.id
start(pid,db.a[0].id)
$('kind').value='Obstetrikë';$('t4').value='Diagnoza test <X>';$('t5').value='Tekst demonstrues';sync()
assert.equal(JSON.parse(localStorage[key]).r[0].txt[4],$('t4').value)
let draft=current;preview(draft)
assert.ok($('paper').innerHTML.includes('&lt;X&gt;'))
$('confirmReport').onclick();assert.ok(draft.done)
assert.equal(db.a[0].status,'Përfunduar')
patient.name='E ndryshuar'
assert.equal(draft.patient.name,'Arta Demo')
for(let i=0;i<10;i++)$('t'+i).value=''
start(pid);assert.equal(current.txt[4],'');assert.equal(current.txt[5],'')
$('sheet').scrollHeight=500;preview(current);assert.equal($('confirmReport').disabled,true)
for(let i=0;i<8;i++)page(i)
assert.deepEqual(linesForPrint('Caps.Neogravigill s.1x1, Tbl.Utrogestan a 200 mg',5),['Caps.Neogravigill s.1x1','Tbl.Utrogestan a 200 mg'])
assert.deepEqual(linesForPrint('A 0,5 mg, B 1,25 mg',0),['A 0,5 mg, B 1,25 mg'])
assert.deepEqual(linesForPrint('Hemogrami, CRP, SE',6),['Hemogrami, CRP, SE'])
for(let i=0;i<10;i++)assert.deepEqual(linesForPrint('A\\nB',i),[6,7].includes(i)?['A, B']:['A','B'])
assert.equal((clinicalHTML(['a','','b']).match(/class="entry"/g)||[]).length,2)
const layout=reportHTML({...draft,v:['A','120/80','10.12','2','1','AB+','62']})
assert.match(layout,/identity.*Emri dhe mbiemri.*Datëlindja.*Vendbanimi.*Profesioni.*medical .*Alergjitë.*TA:.*Grupi i gjakut.*Pesha.*obstetric.*MF:.*L:.*Ab:.*clinical.*signature/)
assert.deepEqual(linesForPrint('CRP 2,5\\nHb 12,6',7),['CRP 2,5, Hb 12,6'])
console.log('OK',catalog.icd.length,catalog.med.length)`)
