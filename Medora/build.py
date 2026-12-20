import csv,json,zipfile,io,pathlib
P=pathlib.Path
z=zipfile.ZipFile('Klinika_2026-12-17.zip')
def rows(n):return list(csv.reader(io.TextIOWrapper(z.open(next(k for k in z.namelist() if n in k)),encoding='utf-8-sig')))[1:]
a=rows('Katalog_referues')

m=zipfile.ZipFile(io.BytesIO(z.read('02_Diagnoza/icd102019enMeta.zip')))
d=[r[6]+' · '+r[8] for r in csv.reader(m.read('icd102019syst_codes.txt').decode('utf8',errors='strict').splitlines(),delimiter=';') if r[1]=='T']
print(len(d),sum('�' in r for r in d))
import os
catalog={'med':[' · '.join([r[2],r[3],r[5],r[6]]) for r in a],'icd':d,'town':sorted(set(r[2] for r in rows('Vendbanimet.csv'))|{'Kijevë','Prishtinë','Malishevë','Pejë','Gjakovë','Drenas','Fushë Kosovë'})}
from icd_sq import localize,extract
extra=json.loads(P('sq_extra.json').read_text())
catalog.update(en=d,icd=localize(d,extract('icdAL.pdf'),extra),extra=list(extra))
out=P('index.html').read_text().replace('/*DATA*/{icd:[],med:[],town:[]}',json.dumps(catalog,ensure_ascii=False).replace('<',r'\u003c'))
if P('config.json').exists():out=out.replace('/*CONFIG*/null',P('config.json').read_text())
P('dist').mkdir(exist_ok=True);P('dist/index.html').write_text(out)
