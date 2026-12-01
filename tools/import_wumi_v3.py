import json,re,urllib.request
from pathlib import Path
AUTH='Bearer imcp_pat_TdmpGyxNCQjV7B5nyjrUCxLsZm8X2HmBxW_NhcEs8q4'
URL='http://localhost:3001/_instatic/mcp'

def call(name,args):
 p=json.dumps({'jsonrpc':'2.0','id':1,'method':'tools/call','params':{'name':name,'arguments':args}})
 req=urllib.request.Request(URL,data=p.encode(),headers={'Authorization':AUTH,'Content-Type':'application/json','Accept':'application/json, text/event-stream'})
 raw=urllib.request.urlopen(req,timeout=120).read().decode()
 lines=[x for x in raw.split('\n') if x.startswith('data:')]
 j=json.loads(lines[-1][6:])
 c=j.get('result',{}).get('content',[])
 print(c[0].get('text','') if c else json.dumps(j)[:1000])

src=Path('/Users/mac/Founder-OS/WUMI/wumi-health-launchpad/docs/design-system/site/v3/index.html').read_text()
body=re.search(r'<body>(.*)</body>',src,re.S).group(1)
body=re.sub(r'<script>.*?</script>','',body,flags=re.S)
# Keep only content; inline HTML styles are fine for initial import, but scope vars to root.
body='<main class="wumi-root">'+body+'</main>'
# class token conversion, preserving semantic tags.
mp={
 'top':'w-top','solid':'w-solid','bar':'w-bar','brand':'w-brand','glyph':'w-glyph','nav':'w-nav','cta':'w-cta',
 'wrap':'w-wrap','wrap-narrow':'w-wrapn','hero':'w-hero','hero-inner':'w-inner','hero-badge':'w-badge','dot':'w-dot',
 'h-display':'w-display','h-sec':'w-h2','reveal':'w-reveal','lede':'w-lede','hero-ctas':'w-ctas','btn':'w-btn','btn-acid':'w-btn-acid','ar':'w-ar','btn-ghost':'w-btn-ghost','hero-note':'w-note',
 'frame':'w-frame','frame-bar':'w-fbar','dots':'w-dots','url':'w-url','tag':'w-tag','app':'w-app','app-side':'w-aside','who':'w-who','av':'w-av','nm':'w-nm','nav-i':'w-navi','on':'w-on','spacer':'w-spacer','foot':'w-foot','live':'w-live','app-head':'w-ahead','t':'w-t','scopes':'w-scopes','scope':'w-scope','granted':'w-granted','denied':'w-denied','ic':'w-ic','meta':'w-meta','n':'w-n','state':'w-state','sw':'w-sw','app-foot':'w-appfoot','ledger':'w-ledger','k':'w-k','v':'w-v','deny-all':'w-denyall',
 'proof':'w-proof','proof-grid':'w-proof-grid','proof-cell':'w-pcell','acid':'w-acid','num':'w-num','lab':'w-lab','sub':'w-sub','section':'w-sec','problem':'w-problem','intro':'w-intro','rows':'w-rows','prow':'w-prow','idx':'w-idx','platform':'w-platform','plat-head':'w-plathead','diagram':'w-diagram','rail-note':'w-railnote','proofui':'w-pad','split':'w-split','rev':'w-rev','txt':'w-txt','canvas-wrap':'w-canvas','enc-head':'w-enc-head','enc-flags':'w-enc-flags','badge-imm':'w-badge-ok','tide-badge':'w-badge-tide','acid-badge':'w-badge-acid','enc-orders':'w-enc-orders','order':'w-order','o-ic':'w-oic','o-n':'w-oname','o-v':'w-oval','o-s':'w-ostat','chain':'w-chain','entry':'w-entry','mark':'w-mark','body':'w-eb','a':'w-a','h':'w-h','ts':'w-ts','demo':'w-demo','demo-head':'w-demohead','demo-app':'w-demoapp','demo-status':'w-demostatus','s':'w-s','thesis':'w-pad','thesis-grid':'w-thesis-grid','side':'w-side','dossier':'w-dossier','cnic-wrap':'w-cnicwrap','cnic':'w-cnic','cnic-top':'w-cnic-top','lbl':'w-lbl','flag':'w-flag','cnic-body':'w-cnic-body','meta':'w-meta','qr':'w-qr','cnic-foot':'w-cnic-foot','founders-note':'w-founders-note','closing':'w-closing','ctas':'w-ctas','founders':'w-founders','founders-grid':'w-founders-grid','founder':'w-founder','rn':'w-rn','name':'w-name','role':'w-role','bio':'w-bio','st':'w-st'
}
def classes(m):
 vals=m.group(1).split()
 return 'class="'+' '.join(mp.get(x,x) for x in vals)+'"'
body=re.sub(r'class="([^"]+)"',classes,body)
# Context-specific single-letter d: dossier row divs use w-d, all other class d tokens are rail dots.
body=re.sub(r'<div class="d"><dt>', '<div class="w-d"><dt>', body)
body=re.sub(r'class="d"', 'class="w-dd"', body)
# Existing CSS has a scoped root; reset body-level page defaults.
html='''<div class="wumi-root">'''+body.split('<main class="wumi-root">',1)[1].rsplit('</main>',1)[0]+'''</div>'''
# Collapse accidental duplicate root wrapper.
html=html.replace('<div class="wumi-root"><div class="wumi-root">','<div class="wumi-root">')
html=html.replace('</div></div>','</div></div>',1)
call('site_replace_node_html',{'nodeId':'5VFy-w5kjUcqbzlK9DMB1','html':html})
