import pdfplumber, re, json, sys
pdf_path, out = sys.argv[1], sys.argv[2]
lines=[]
with pdfplumber.open(pdf_path) as pdf:
    for pi,p in enumerate(pdf.pages):
        f=p.filter(lambda o: o.get('object_type')!='char' or o['size']>=9)
        got=f.extract_text_lines(return_chars=True)
        for l in p.extract_text_lines(return_chars=True):
            if l['chars'][0]['size']<9 and re.match(r'^(KAPITEL [IVX]+|AVSNITT \d+|BILAGA [IVX]+|HÄRIGENOM FÖRESKRIVS FÖLJANDE)',l['text']) and 65<l['top']<800:
                got.append(l)
        got.sort(key=lambda l:l['top'])
        marks=[(w['top'],w['text']) for w in p.extract_words(extra_attrs=['size']) if re.match(r'^\(\d+\)$',w['text']) and w['x0']<75 and 8<w['size']<9]
        for l in got:
            for mt,mx in marks:
                if abs(mt-l['top'])<2.5: l['text']=mx+' '+l['text']
        for l in got:
            top=l['top']
            if top>800: continue
            if pi==0 and top<90: continue
            if pi>0 and top<65: continue
            fn=l['chars'][0]['fontname']
            st='b' if 'Bold' in fn else ('i' if 'Ital' in fn else 'r')
            lines.append(dict(p=pi+1,top=top,x=l['x0'],t=l['text'],st=st))
KEEP=set()
for l in lines:
    for m in re.finditer(r'(\w+)-(\w+)', l['t']):
        KEEP.add((m.group(1).lower(), m.group(2).lower()))
CONJ={'och','eller','samt','respektive','som','till','i','inom'}
def dehyph(m):
    left, right = m.group(1), m.group(2)
    rw=re.match(r'\w*',right).group(0)
    if rw.lower() in CONJ: return left+'- '+right
    if (left.lower(), rw.lower()) in KEEP: return left+'-'+right
    if left.isupper() or left[-1].isdigit() or right[:1].isdigit() or right[:1].isupper(): return left+'-'+right
    return left+right
def clean(s):
    s=re.sub(r'\s*\(\s*\)\s*',' ',s)
    s=s.replace('­','')
    s=re.sub(r'(\w+)-\n(\S+)', dehyph, s)
    s=s.replace('\n',' ')
    s=re.sub(r'\s+',' ',s).strip()
    s=re.sub(r' ([,.;:)])',r'\1',s)
    return s
paras=[]; cur=None; prev=None
start_pat=re.compile(r'^(\(\d+\)|\d+\.\s|[a-z]{1,2}\)\s|[ivx]+\)\s|—|Artikel \d+$|KAPITEL |AVSNITT |BILAGA )')
for l in lines:
    newp = cur is None or (l['st']!=cur['st'] and (l['st']=='b' or cur['st']=='b')) or (prev['p']==l['p'] and l['top']-prev['top']>13.5) or bool(start_pat.match(l['t']))
    if prev and prev['p']!=l['p'] and not start_pat.match(l['t']) and l['st']!='b' and cur['st']!='b':
        newp=False
    if newp:
        cur=dict(st=l['st'],p=l['p'],raw=l['t'],x=l['x']); paras.append(cur)
    else:
        cur['raw']+='\n'+l['t']
    prev=l
for p in paras: p['t']=clean(p['raw'])
json.dump([{k:p[k] for k in ('st','p','t')} for p in paras],open(out,'w'),ensure_ascii=False,indent=0)
print(len(paras))
