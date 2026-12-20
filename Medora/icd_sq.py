"""Extract headings from the local Albanian ICD-10 volume, for private review."""
import re,json,sys,fitz
def extract(path):
    headings={}
    pattern=re.compile(r'^([A-Z]\d[\dA-Z](?:\.\d)?)[*†‡]?\s+(.+)')
    for page in fitz.open(path):
        if page.number<70:continue
        active=None
        for block in page.get_text('dict',flags=0)['blocks']:
            lines=[]
            for row in block.get('lines',[]):
                if lines and abs(row['bbox'][1]-lines[-1]['bbox'][1])<4:
                    lines[-1]['spans'].extend(row['spans'])
                else:lines.append(row)
            for line in lines:
                spans=[s for s in line['spans'] if s['text'].strip()]
                if not spans:continue
                text=' '.join(' '.join(s['text'] for s in spans).split())
                if 'bold' not in spans[0]['font'].lower():
                    active=None
                    continue
                m=pattern.match(text)
                if m:
                    active,title=m.groups()
                    headings[active]=title
                elif active and len(text)>1 and line['bbox'][0]>90 and not re.match(r'^(Përfshi|Përjasht|Shënim|[A-Z]\d)',text):
                    headings[active]+=' '+text
                else:active=None
    return headings
if __name__=='__main__':
    json.dump(extract(sys.argv[1]),sys.stdout,ensure_ascii=False)

def localize(rows,headings,extra):
    labels=[]
    for row in rows:
        code,en=row.split(' · ',1)
        title=extra.get(code) or headings[code]
        title=title.lstrip('†*‡ ').replace('papërcakturar','papërcaktuara')
        if ': ' in en and code not in extra:
            parent=headings.get(code[:3],'').lstrip('†*‡ ')
            if not parent:raise ValueError(code)
            if not title.lower().startswith(parent.lower()):
                title=parent+' – '+title
        labels.append(code+' · '+title)
    return labels
