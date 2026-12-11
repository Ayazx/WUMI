import copy, openpyxl
from pptx import Presentation
SRC='/mnt/project-files/investor-deck-full-vision-market/Wumi-Investor-Deck-working-copy.pptx'
wb=openpyxl.load_workbook('rcm/recalcF/final.xlsx',data_only=True)
H={r[0].value:[c.value for c in r[1:5]] for r in wb['Headline'].iter_rows() if r[0].value}
som={}
ws=wb['SOM']; hdr=[c.value for c in ws[1]]; iy5=hdr.index('ARR Y5') if 'ARR Y5' in hdr else None
for r in ws.iter_rows(min_row=2,values_only=True):
    if r[2]=='Base': som[r[0]]=(r[14],r[3],r[iy5])
p=Presentation(SRC)
keep=p.slides[5]
# drop all other slides
ids=p.slides._sldIdLst
for i,sid in reversed(list(enumerate(list(ids)))):
    if i!=5:
        p.part.drop_rel(sid.rId); ids.remove(sid)
s=p.slides[0]
tpl={}
for sh in list(s.shapes):
    if sh.name in('HD0','L5','V51','L0','V01','HL0','CB') and sh.name not in tpl: tpl[sh.name]=copy.deepcopy(sh._element)
    if sh.name not in('TITLE','MARK','PG','SRC','TAKE'): sh._element.getparent().remove(sh._element)
tree=s.shapes._spTree
def add(name,x,y,w,h,text=None):
    e=copy.deepcopy(tpl[name]); tree.append(e); sh=s.shapes[-1]
    sh.left,sh.top,sh.width,sh.height=x,y,w,h
    if text is not None:
        tf=sh.text_frame; ps=tf.paragraphs
        for extra in ps[1:]: extra._p.getparent().remove(extra._p)
        r=ps[0].runs
        for extra in r[1:]: extra._r.getparent().remove(extra._r)
        if r: r[0].text=text
        else: ps[0].text=text
    return sh
def B(v): return f"${v/1e9:.1f}B"
def M(v): return f"${v/1e6:.2f}M" if v<1e9 else B(v)
def set_text(sh,t):
    ps=sh.text_frame.paragraphs
    for extra in ps[1:]: extra._p.getparent().remove(extra._p)
    r=ps[0].runs
    for extra in r[1:]: extra._r.getparent().remove(extra._r)
    r[0].text=t
g=lambda k:H[k]
tam=g('Global TAM - core provider software (N01-N11), top-down')
y5=g('Year-5 SOM (ARR, illustrative pricing)')
for sh in s.shapes:
    if sh.name=='TAKE': set_text(sh,f"A {B(tam[1])} global software market (range {B(tam[0])}–{B(tam[2])}). Wumi's reachable market today is Pakistan's private sector: {M(g('Initial SAM - Pakistan, current product, private sector')[1])} a year.")
    if sh.name=='SRC': set_text(sh,"Sources: Grand View Research, Mordor Intelligence (scopes checked, overlaps removed); WHO GHED 2024 health spending for regional split; vendor list prices. SOM uses illustrative Wumi prices [ASSUMPTION]. [PENDING LEGAL] Pakistan SAM assumes Mumbai PHI hosting passes legal review. Full model: Wumi-Market-Sizing-Reevaluation.xlsx")
    if sh.name=='SRC':
        for r in sh.text_frame.paragraphs[0].runs: r.font.size=__import__('pptx.util',fromlist=['Pt']).Pt(9)
X=[758952,3474720,4800600,6126480,7452360,8778240,10104120]; W=1325880
cols=['Conservative','Base','High','Previous','Change']
y=2057400
for i,c in enumerate(cols): add('HD0',X[i+2],y,W,457200,c)
rows=[('Global TAM (core software)',tam,True),
      ('Initial SAM: Pakistan private',g('Initial SAM - Pakistan, current product, private sector'),False),
      ('Expansion SAM: GCC + Pakistan public',g('Expansion SAM - GCC + Pakistan public sector'),False),
      ('Year-5 SOM (ARR)',y5,True)]
yy=2551176
prev={'Global TAM (core software)':252.10e9,'Year-5 SOM (ARR)':18.69e6}
for lab,v,bold in rows:
    add('HL0',758952,yy,10671048,9144); yy+=54864
    L='L5' if bold else 'L0'; V='V51' if bold else 'V01'
    add(L,758952,yy,4041648,237744,lab)
    vals=[v[0],v[1],v[2]]
    for j,val in enumerate(vals): add(V,X[j+2],yy,W,237744,'—' if val is None else M(val))
    pv=prev.get(lab)
    add(V,X[5],yy,W,237744,M(pv) if pv else 'not comparable')
    add(V,X[6],yy,W,237744,f"{(v[1]/pv-1)*100:+.0f}%" if pv else '—')
    yy+=274320
add('HL0',758952,yy,10671048,9144)
yy+=219456
add('L5',758952,yy,4572000,237744,'Geographic priorities (core TAM, base)')
add('HD0',5669279,yy,1920240,237744,'Core TAM')
add('HD0',7589520,yy,1920240,237744,'Wumi entry')
add('HD0',9509760,yy,1920240,237744,'Year-5 SOM base')
yy+=246888
pk=g('Pakistan core TAM (base, top-down allocation)')[1]; gcc=g('GCC six-country core TAM (base)')[1]; us=g('United States core TAM (base)')[1]
pk_som=sum(v[2] for k,v in som.items() if k.startswith('PK')); gcc_som=sum(v[2] for k,v in som.items() if k.startswith('GCC'))
for lab,a,b,c in [('1. Pakistan (pilot 12 Dec 2026)',M(pk),'Now',M(pk_som)),('2. GCC (Saudi, UAE first)',M(gcc),'Year 3, after licensing',M(gcc_som)),('3. US / UK / EU clinics',M(us)+' (US)','Not in 5-yr plan','—')]:
    add('HL0',758952,yy,10671048,9144); yy+=54864
    add('L0',758952,yy,4910327,237744,lab); add('V01',5669279,yy,1920240,237744,a); add('V01',7589520,yy,1920240,237744,b); add('V01',9509760,yy,1920240,237744,c)
    yy+=228600
add('HL0',758952,yy,10671048,9144)
yy+=150000
add('L0',758952,yy,10671048,500000,'Method: TAM = published 2026 software-market sizes, scope-checked and with overlapping reports removed (16 segments rebuilt from 43 streams; services and ads/payments shown separately, not in TAM). Regions split by WHO health-spending share. SAM = segments Wumi can serve × private share of spending. SOM = customer cohorts × illustrative prices.').text_frame.word_wrap=True
p.save('deliver/Wumi-Market-Opportunity-Slide-Revised.pptx')
print(yy, pk_som, gcc_som, y5)
