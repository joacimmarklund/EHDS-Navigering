import json, re, sys
P=json.load(open(sys.argv[1])); out=sys.argv[2]
CH_TITLES={'I':'Allmänna bestämmelser','II':'Primäranvändning','III':'Elektroniska hälsodokumentationssystem och hälsoapplikationer','IV':'Sekundäranvändning','V':'Kompletterande åtgärder','VI':'Styrning och samordning på EU-nivå','VII':'Delegering av befogenheter och kommittéförfarande','VIII':'Övrigt','IX':'Uppskjuten tillämpning, övergångs- och slutbestämmelser'}
recitals=[]; chapters=[]; articles=[]; annexes=[]; preamble=[]
mode='pre'; ch=None; sec=None; art=None; ann=None; i=0
while i<len(P):
    p=P[i]; t=p['t']
    if mode=='pre':
        if t=='av följande skäl:': mode='rec'
        else: preamble.append(t)
    elif mode=='rec':
        if t.startswith('HÄRIGENOM'): mode='body'
        else:
            m=re.match(r'^\((\d+)\)\s*(.*)$',t)
            if m and int(m.group(1))==len(recitals)+1:
                recitals.append(dict(n=int(m.group(1)),paras=[m.group(2)]))
            else:
                recitals[-1]['paras'].append(t)
    elif mode=='body':
        m=re.match(r'^KAPITEL ([IVX]+)$',t)
        if m:
            ch=dict(id=m.group(1),title=CH_TITLES[m.group(1)],sections=[],articles=[]); chapters.append(ch); sec=None; i+=1; continue
        m=re.match(r'^AVSNITT (\d+)$',t)
        if m:
            sec=dict(n=int(m.group(1)),title=P[i+1]['t'],articles=[]); ch['sections'].append(sec); i+=2; continue
        m=re.match(r'^Artikel (\d+)$',t)
        if m and p['st']=='i':
            art=dict(n=int(m.group(1)),title=P[i+1]['t'],chapter=ch['id'],section=sec['n'] if sec else None,paras=[])
            articles.append(art); ch['articles'].append(art['n'])
            if sec: sec['articles'].append(art['n'])
            i+=2; continue
        if t.startswith('Utfärdad i Strasbourg'): mode='sign'; i+=1; continue
        m=re.match(r'^BILAGA ([IVX]+)$',t)
        if m: mode='ann'; continue
        art['paras'].append(t)
    elif mode=='sign':
        m=re.match(r'^BILAGA ([IVX]+)$',t)
        if m: mode='ann'; continue
    elif mode=='ann':
        m=re.match(r'^BILAGA ([IVX]+)$',t)
        if m:
            ann=dict(id=m.group(1),title=P[i+1]['t'],paras=[]); annexes.append(ann); i+=2; continue
        ann['paras'].append(t)
    i+=1
# Annex I as clean table (two-column layout in the PDF)
a1=annexes[0]
items=[re.sub(r'^\d+\. ','',t) for t in a1['paras'][1:19]]
a1['table']=[
 dict(cat='Patientöversikter',desc='Elektroniska hälsodata som innehåller viktiga kliniska fakta om en identifierad fysisk person och som är nödvändiga för att ge personen säker och effektiv hälso- och sjukvård. Följande information ingår i en patientöversikt:',items=items),
 dict(cat='Elektroniskt recept',desc='Elektroniska hälsodata som utgör ett recept för ett läkemedel enligt definitionen i artikel 3 k i direktiv 2011/24/EU.',items=[]),
 dict(cat='Elektroniska expedieringar',desc='Information om tillhandahållande av ett läkemedel till en fysisk person genom ett apotek baserat på ett elektroniskt recept.',items=[]),
 dict(cat='Bilddiagnostiska undersökningar och relaterade rapporter',desc='Elektroniska hälsodata som rör användningen av eller som har tagits fram genom teknik som används för att se människokroppen i syfte att förebygga, diagnostisera, övervaka eller behandla medicinska tillstånd.',items=[]),
 dict(cat='Resultat av medicinska undersökningar, inklusive laboratorieresultat och andra diagnostiska resultat och relaterade rapporter',desc='Elektroniska hälsodata som utgör resultat från studier som i synnerhet har utförts genom in vitro-diagnostik, såsom klinisk biokemi, hematologi, transfusionsmedicin, mikrobiologi, immunologi med flera, inklusive eventuella rapporter som stöder tolkningen av resultaten.',items=[]),
 dict(cat='Utskrivningsrapporter',desc='Elektroniska hälsodata som rör ett möte med sjukvården eller en vårdepisod och som inbegriper viktig information om inskrivning, behandling och utskrivning av en fysisk person.',items=[])]
a1['paras']=[a1['paras'][0][:0] or 'Kategori av elektroniska hälsodata – Huvudsakliga egenskaper för elektroniska hälsodata som ingår i kategorin']+[ (f"{i+1}. {r['cat']}: {r['desc']}"+((' '+'; '.join(r['items'])+'.') if r['items'] else '')) for i,r in enumerate(a1['table'])]
# cross refs
EXT=re.compile(r'^[\s\d.,a-z()och–-]*\s*i\s+(förordning|direktiv|EUF|fördraget|rådets|kommissionens|bilagan|Europaparlamentets|genomförandebeslut|beslut)',re.I)
def refs(text, self_n=None):
    found=set()
    for m in re.finditer(r'\bartik(?:eln|el|larna)\s+((?:\d+(?:\.\d+[a-z]?)?(?:\s*[a-z]{1,3}\))?(?:\s*(?:,|och|respektive|–|-)\s*)?)+)',text,re.I):
        tail=text[m.end():m.end()+60]
        if EXT.match(tail): continue
        nums=[(int(x.group(1)),x.start()) for x in re.finditer(r'(?<![\.\d])(\d{1,3})(?:\.\d+[a-z]?)?',m.group(1))]
        g=m.group(1)
        for k,(n,pos) in enumerate(nums):
            if 1<=n<=105 and n!=self_n: found.add(n)
            if k+1<len(nums):
                between=g[pos:nums[k+1][1]]
                if re.search(r'\d\s*[-–]\s*$',between) and nums[k+1][0]-n<30:
                    for r in range(n+1,nums[k+1][0]):
                        if r!=self_n: found.add(r)
    for m in re.finditer(r'\bbilaga ([IV]+)\b',text): found.add('B'+m.group(1))
    return sorted(found,key=lambda x:(isinstance(x,str),x if isinstance(x,int) else 0, str(x)))
for a in articles:
    a['refs']=refs(' '.join(a['paras']),a['n'])
    a['text']=' '.join(a['paras'])
cited_by={}
for a in articles:
    for r in a['refs']:
        if isinstance(r,int): cited_by.setdefault(r,[]).append(a['n'])
for a in articles: a['citedBy']=cited_by.get(a['n'],[])
for r in recitals: r['refs']=[]  # recitals reference other acts mostly
data=dict(meta=dict(title='Europaparlamentets och rådets förordning (EU) 2025/327 om det europeiska hälsodataområdet (EHDS)',short='EHDS-förordningen (EU) 2025/327',date='11 februari 2025',oj='EUT L, 2025/327, 5.3.2025',eli='http://data.europa.eu/eli/reg/2025/327/oj',preamble=preamble),
          recitals=recitals,chapters=chapters,articles=[{k:a[k] for k in ('n','title','chapter','section','paras','refs','citedBy')} for a in articles],annexes=annexes)
json.dump(data,open(out,'w'),ensure_ascii=False)
print(len(recitals),len(chapters),len(articles),len(annexes),[len(a['paras']) for a in annexes])
print(len(a1['table'][0]['items']))
print([a['n'] for a in articles]==list(range(1,106)))
