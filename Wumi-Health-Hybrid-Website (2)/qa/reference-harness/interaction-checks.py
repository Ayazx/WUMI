"""Exercise a local production dist in Chromium. No public network is required."""
import argparse
import asyncio
import hashlib
import json
import math
import mimetypes
import shutil
import tempfile
from pathlib import Path
from urllib.parse import urlsplit, unquote
from playwright.async_api import async_playwright, expect

ROOT = Path(__file__).resolve().parents[2]
ORIGIN = "https://wumi-review.test"
PAGES = ["/", "/security", "/about", "/contact", "/request-demo", "/missing-page"]
HEIGHTS = {320:740,390:844,768:900,1440:900}
AXE = ROOT / "qa/axe/node_modules/axe-core/axe.min.js"
FRAMES = "() => new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r))))"
GEOMETRY = """() => {
  const w = document.documentElement.clientWidth, outside = [], clipped = [];
  for (const el of document.querySelectorAll('h1,h2,h3,h4,p,a,button,input,label,textarea,select,summary')) {
    if (!el.checkVisibility({checkOpacity:true,checkVisibilityCSS:true}) ||
        el.closest('[hidden],[inert],[aria-hidden=true]') || el.matches('.wumi-skip,[class*=sr-only],[class*=accessible],[class*=sr]')) continue;
    const b=el.getBoundingClientRect(), css=getComputedStyle(el);
    if (b.width<5||b.height<4) continue;
    if (b.right>w+2||b.left < -2) {
      let p=el.parentElement, scroll=false;
      while(p&&p!==document.body){if(['auto','scroll'].includes(getComputedStyle(p).overflowX)&&p.scrollWidth>p.clientWidth+1){scroll=true;break} p=p.parentElement}
      if (!scroll) outside.push([el.tagName,el.className,el.textContent.trim().slice(0,40)]);
    }
    if (el.matches('button,summary,h1,h2,h3') && ['hidden','clip'].includes(css.overflowX) && el.scrollWidth > el.clientWidth+3) clipped.push([el.tagName,el.textContent.trim().slice(0,45),el.scrollWidth-el.clientWidth]);
  }
  const head=document.querySelector('[data-wumi-header]'), foot=document.querySelector('[data-wumi-footer]');
  return {viewport:w,scroll:document.documentElement.scrollWidth,outside:outside.slice(0,12),clipped:clipped.slice(0,12),
          header:head?.offsetHeight,footer:foot?.offsetHeight,h1:document.querySelector('main h1')?.innerText,
          theme:document.documentElement.dataset.theme,
          brokenImages:[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.getAttribute('src'))};
}"""
VISIBLE_FOCUS = """e=>{const c=getComputedStyle(e);return e.matches(':focus-visible') &&
  ((c.outlineStyle!=='none' && parseFloat(c.outlineWidth)>0)||c.boxShadow!=='none');}"""

def require(condition,message):
    if not condition:raise AssertionError(str(message))

async def route_context(context, dist, theme):
    await context.add_init_script(f"localStorage.setItem('wumi-theme','{theme}')")
    async def serve(route):
        url = urlsplit(route.request.url)
        if url.hostname != 'wumi-review.test' or route.request.method!='GET':
            await route.abort();return
        part=unquote(url.path.lstrip('/')); target=dist/(part or 'index.html')
        if target.is_dir(): target=target/'index.html'
        if not target.is_file() and not Path(part).suffix: target=dist/(part+'.html')
        code=200
        if not target.resolve().is_relative_to(dist.resolve()) or not target.is_file(): target=dist/'404.html';code=404
        await route.fulfill(body=target.read_bytes(),status=code,content_type=mimetypes.guess_type(target.name)[0] or 'application/octet-stream')
    await context.add_init_script("""window.__wumiLayoutShifts=[];try{new PerformanceObserver(list=>{
        for(const e of list.getEntries())if(!e.hadRecentInput)window.__wumiLayoutShifts.push(e.value);
      }).observe({type:'layout-shift',buffered:true})}catch{}""")
    await context.route('https://wumi-review.test/**',serve)
    await context.route('**/*',lambda route:route.fallback() if urlsplit(route.request.url).hostname=='wumi-review.test' else route.abort())

async def make_context(browser, dist, w, theme, motion):
    ctx=await browser.new_context(viewport={'width':w,'height':HEIGHTS[w]},reduced_motion=motion,color_scheme=theme,
        has_touch=w in [320,390],is_mobile=w in [320,390],locale='en-US',timezone_id='Asia/Karachi',device_scale_factor=1)
    ctx.set_default_timeout(5500)
    await route_context(ctx,dist,theme)
    return ctx

async def load(page,path):
    response=await page.goto(ORIGIN+path,wait_until='load')
    require(response.status==(404 if path=='/missing-page' else 200),f'{path}: HTTP {response.status}')
    await page.evaluate('document.fonts.ready')
    await page.evaluate(FRAMES)

async def geometry(page):
    g=await page.evaluate(GEOMETRY)
    require(g['viewport']==g['scroll'] and not g['outside'] and not g['clipped'] and not g['brokenImages'],g)
    require(g['footer'] and g['header'] and g['h1'],g)
    return g

async def rendered_routes(browser,dist,w,theme):
    ctx=await make_context(browser,dist,w,theme,'reduce'); page=await ctx.new_page()
    result={};errors=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    try:
        for path in PAGES:
            try:
                errors.clear();await load(page,path)
                g=await geometry(page);require(g['theme']==theme,g)
                await page.keyboard.press('Tab')
                first=page.locator(':focus')
                require(await first.count()==1 and await first.evaluate(VISIBLE_FOCUS),f'{path} first tab lacks visible focus')
                await page.add_script_tag(content=AXE.read_text())
                issues=await page.evaluate("""async()=> (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>({rule:v.id,targets:v.nodes.map(n=>n.target)}))""")
                require(not issues,issues);require(not errors,errors)
                shift=await page.evaluate('window.__wumiLayoutShifts.reduce((a,b)=>a+b,0)')
                require(shift<=.1,{'initialCumulativeUnexpectedLayoutShift':round(shift,4)})
                result[path]={'ok':True,'viewport':g['viewport'],'footerPx':g['footer'],'initialLayoutShift':round(shift,4),'wcag21AAFindings':0}
            except Exception as e:result[path]={'error':str(e)[:1700]}
    finally:await ctx.close()
    return result

async def scroll_to(page,element,fractions):
    for portion in fractions:
        await element.evaluate("(e,y)=>scrollTo({top:e.getBoundingClientRect().top+scrollY-innerHeight*y,behavior:'instant'})",portion)
        await page.evaluate(FRAMES)
        await page.wait_for_timeout(36)

async def activate(page,element,touch):
    if touch:await element.tap()
    else:
        await element.focus()
        await page.keyboard.press('Enter')

async def flows(browser,dist,w,theme,motion):
    ctx=await make_context(browser,dist,w,theme,motion);p=await ctx.new_page()
    results={};errors=[];p.on('pageerror',lambda err:errors.append(str(err)))
    touch=w<700
    try:
        await load(p,'/')
        if not touch:
            await p.keyboard.press('Tab'); await expect(p.locator(':focus')).to_have_text('Skip to content')
            await p.keyboard.press('Enter')
            require(await p.locator('main').evaluate('e=>e===document.activeElement'),'skip link did not focus main')
        else:
            menu=p.locator('.wumi-menu-toggle')
            await menu.tap();await expect(menu).to_have_attribute('aria-expanded','true')
            await p.keyboard.press('Escape');await expect(menu).to_have_attribute('aria-expanded','false')
        hero=p.locator('#hero'); demo=hero.locator('[data-consent-demo]').first
        allow=demo.locator('[data-wc-allow]')
        await allow.scroll_into_view_if_needed()
        if not touch:await allow.hover()
        await allow.focus()
        await p.evaluate(FRAMES)
        r0=await allow.bounding_box()
        if not touch:
            await p.mouse.move(r0['x']+5,r0['y']+9);await p.mouse.move(r0['x']+r0['width']-5,r0['y']+9)
        await p.wait_for_timeout(150);r1=await allow.bounding_box()
        drift=max(abs(r0[k]-r1[k]) for k in r0)
        require(drift<1.1,{'heroButtonDrift':drift})
        await activate(p,allow,touch)
        await expect(demo.locator('[data-wc-latest]')).to_contain_text('Allowed')
        await activate(p,demo.locator('[data-wc-read]'),touch)
        await expect(demo.locator('[data-wc-latest]')).to_contain_text('Granted')
        await activate(p,demo.locator('[data-wc-deny]'),touch)
        await activate(p,demo.locator('[data-wc-read]'),touch)
        await expect(demo.locator('[data-wc-latest]')).to_contain_text('Blocked')
        if not touch:
            await allow.focus()
            await p.keyboard.press('Tab')
            focused=p.locator(':focus')
            require(await focused.evaluate(VISIBLE_FOCUS),'hero focused controls lack a visible indicator')
        results['hero']={'targetDriftPx':round(drift,3),'distinctDecisionAndRead':True}
        if touch:
            await p.evaluate("scrollTo({top:0,behavior:'instant'})");await p.evaluate(FRAMES)
            # Dispatch a real touch gesture on the hero instead of setting scrollTop.
            cdp=await ctx.new_cdp_session(p)
            y1=int(HEIGHTS[w]*.73);x=int(w*.65);y2=y1-215
            await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y1}]})
            for n in range(1,10):
                await cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x,'y':round(y1+(y2-y1)*n/9)}]})
                await p.wait_for_timeout(12)
            await cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
            await p.wait_for_timeout(100);scroll=await p.evaluate('scrollY')
            require(scroll>24,{'nativeTouchScroll':scroll});results['touchScrollPx']=round(scroll)
        if motion=='reduce':
            visual=await hero.evaluate("e=>e.getAnimations({subtree:true}).filter(a=>a.playState==='running'&&Number(a.effect?.getTiming().duration)>75).map(a=>a.animationName||'transition')")
            require(not visual,{'runningLongArtworkAnimations':visual})
        rails=p.locator('[data-rails-demo]')
        for outcome in ['denied','granted']:
            await activate(p,rails.locator('[data-wrd-run="'+outcome+'"]'),touch)
            await expect(rails).to_have_attribute('data-wrd-stage',outcome,timeout=6000)
        results['rails']={'check':await rails.locator('[data-wrd-check]').inner_text(),'read':await rails.locator('[data-wrd-read]').inner_text()}
        product=p.locator('[data-product-demo]').first
        await activate(p,product.locator('[data-wd-view="pharmacy"]'),touch)
        await activate(p,product.locator('[data-wd-action="claim"]'),touch)
        await expect(product.locator('.wd-screen')).to_contain_text('Dispensing blocked')
        await activate(p,product.locator('[data-wd-action="hold"]'),touch)
        await expect(product.locator('.wd-screen')).to_contain_text('Prescription placed on hold')
        await activate(p,product.locator('[data-wd-view="encounter"]'),touch)
        await expect(product.locator('.wd-screen')).to_contain_text('Vitals telemetry',ignore_case=True)
        await activate(p,product.locator('[data-wd-view="consent"]'),touch)
        await expect(product.locator('.wd-screen')).to_contain_text('Private by default')
        results['workspaces']='doctor, patient, pharmacy claim and hold'
        phone=p.locator('[data-patient-phone]').first
        counts={}
        for label,n in [('Views',2),('Changes',2),('Emergency',0),('All',4)]:
            await activate(p,phone.locator('[data-pp-filter="'+label+'"]'),touch)
            count=await phone.locator('.pp-feed li').count();require(count==n,(label,n,count));counts[label]=count
            await expect(phone.locator('[data-pp-filter="'+label+'"]')).to_have_attribute('aria-pressed','true')
        results['mobileAccessHistory']=counts
        await load(p,'/security#playground')
        consent=p.locator('[data-consent-demo]');chain=p.locator('[data-chain]')
        status=chain.locator('[data-chain-status]');state=consent.locator('[data-wc-state]')
        baselineCount=await consent.locator('[data-wc-count]').inner_text()
        frame=p.locator('[data-align-on-entry]')
        if await frame.count():
            progress={}
            for cls,element in [('frame',frame),('chain',p.locator('[data-chain-entries]'))]:
                values=[]
                for f in [.92,.24,.92]:
                    await scroll_to(p,element,[f])
                    values.append(await element.evaluate("e=>e.style.getPropertyValue('--view-progress')"))
                if motion=='reduce':require(not any(values),{'reducedScrollWroteProgress':values})
                else:require(float(values[1])-float(values[0])>.2 and abs(float(values[0])-float(values[2]))<.13,{cls:values})
                progress[cls]=values
            results['securityReversibleVisual']=progress
        for section in ('#audit-chain','#posture','#playground'):
            await scroll_to(p,p.locator(section),[.8,.15,.8])
        require(await consent.locator('[data-wc-count]').inner_text()==baselineCount,'scroll created an audit event')
        await expect(state).to_have_attribute('data-decision','pending')
        await expect(status).to_have_text('Ready to verify.')
        select=consent.get_by_role('combobox')
        await activate(p,consent.locator('[data-wc-allow]'),touch)
        await expect(consent.locator('[data-wc-latest]')).to_contain_text('Allowed')
        await select.select_option(index=1);await expect(state).to_have_attribute('data-decision','pending')
        await activate(p,consent.locator('[data-wc-read]'),touch);await expect(consent.locator('[data-wc-latest]')).to_contain_text('Blocked')
        await select.select_option(index=0);await expect(state).to_have_attribute('data-decision','allow')
        await activate(p,consent.locator('[data-wc-read]'),touch);await expect(consent.locator('[data-wc-latest]')).to_contain_text('Granted')
        await expect(status).to_have_text('Ready to verify.')
        await activate(p,chain.locator('[data-chain-verify]'),touch);await expect(status).to_have_attribute('data-result','ok')
        await chain.locator('[value="altered"]').check()
        await activate(p,chain.locator('[data-chain-verify]'),touch);await expect(status).to_have_attribute('data-result','failed')
        results['security']='scroll neutral; separate scopes, decision and read; deliberate verification of original and edited samples'
        await load(p,'/about')
        folder=p.locator('.sec-folder-details'); control=folder.locator('summary')
        require(not await folder.evaluate('e=>e.open'),'folder initially open')
        await scroll_to(p,folder,[.85,.18,.85]);require(not await folder.evaluate('e=>e.open'),'scroll implicitly opened folder')
        await activate(p,control,touch);await expect(folder).to_have_attribute('open','')
        await scroll_to(p,folder,[.85,.18,-.55,.85]);require(await folder.evaluate('e=>e.open'),'scroll closed manual folder')
        await activate(p,control,touch);await scroll_to(p,folder,[.8,.15,.8]);require(not await folder.evaluate('e=>e.open'),'scroll reopened manual folder')
        if await p.locator('[data-folder-scroll]').count():
            require(await folder.evaluate("e=>e.hasAttribute('data-folder-manual')"),'manual state was not registered')
            require(not await p.locator('[data-folder-scroll]').evaluate("e=>e.hasAttribute('data-scroll-ready')"),'manual folder still moving with scroll')
        results['about']='manual open and closed state preserved through entry, exit and reversals'
        await load(p,'/security#playground')
        # Follow an actual internal navigation link and return to the original hash.
        await p.locator('[data-wumi-footer] a[href="/about"]').first.click();await p.wait_for_url('**/about')
        await p.go_back(wait_until='load');await p.wait_for_url('**/security#playground')
        section=p.locator('#playground');require(await section.count()==1,'missing deep-link destination on Back')
        results['deepLinkBack']=p.url.removeprefix(ORIGIN)
        require(not errors,errors)
    finally:await ctx.close()
    return results

async def zoom_profiles(pw,dist,theme):
    """Exercise native default page zoom in a disposable Chrome profile."""
    with tempfile.TemporaryDirectory() as path:
        root=Path(path)
        results={}; factor_by_width={}
        # Chromium stores a factor of 1.2**level in the profile partition.
        for factor in (1,2):
            profile=root/str(factor); pref=profile/'Default'/'Preferences'
            pref.parent.mkdir(parents=True)
            pref.write_text(json.dumps({'partition':{'default_zoom_level':{'x':math.log(factor)/math.log(1.2)}}}))
            ctx=await pw.chromium.launch_persistent_context(str(profile),executable_path=shutil.which('chromium'),
                headless=True,args=['--no-sandbox'],no_viewport=True,color_scheme=theme,reduced_motion='reduce')
            ctx.set_default_timeout(5500)
            await route_context(ctx,dist,theme)
            page=ctx.pages[0] if ctx.pages else await ctx.new_page()
            try:
                await load(page,'/')
                cdp=await ctx.new_cdp_session(page)
                browser_window=(await cdp.send('Browser.getWindowForTarget'))['windowId']
                for screen in [640,768,1440]:
                    await cdp.send('Browser.setWindowBounds',{'windowId':browser_window,'bounds':{'width':screen,'height':900}})
                    # Headless Chromium acknowledges window bounds before the renderer
                    # receives its resize. Especially under CPU load, three frames
                    # can elapse while innerWidth still refers to the prior window.
                    await page.wait_for_function(
                        '(w) => Math.abs(innerWidth - w) <= 1',
                        arg=screen/factor, timeout=4000)
                    await page.evaluate(FRAMES)
                    width=await page.evaluate('innerWidth');dpr=await page.evaluate('devicePixelRatio')
                    if factor==1:
                        factor_by_width[screen]=(width,dpr)
                        continue
                    width1,dpr1=factor_by_width[screen]
                    require(abs(width1/width-2)<.03 and dpr/dpr1>1.95,{'100%':(width1,dpr1),'200%':(width,dpr)})
                    for route in PAGES:
                        try:
                            await load(page,route);g=await geometry(page)
                            results[f'{screen}-{route}']={'ok':True,'actualZoom':2,'cssWidth':g['viewport'],'dpr':dpr}
                        except Exception as e:results[f'{screen}-{route}']={'error':str(e)[:1200]}
            finally:await ctx.close()
        return results

async def text_scale_probe(browser,dist,w,theme):
    """Independent text-only enlargement stress test with all box widths preserved."""
    ctx=await make_context(browser,dist,w,theme,'reduce');p=await ctx.new_page()
    results={}
    try:
        for path in PAGES:
            try:
                await load(p,path)
                before=await p.locator('h1').evaluate('e=>parseFloat(getComputedStyle(e).fontSize)')
                await p.evaluate("""()=>{
                 const text=[...document.body.querySelectorAll('*')].filter(e=>e instanceof HTMLElement&&
                   !['SCRIPT','STYLE','NOSCRIPT'].includes(e.tagName)&&!e.closest('[aria-hidden=true]'));
                 const measurements=text.map(e=>parseFloat(getComputedStyle(e).fontSize));
                 text.forEach((e,i)=>e.style.setProperty('font-size',2*measurements[i]+'px','important'));
                }""")
                await p.evaluate(FRAMES)
                after=await p.locator('h1').evaluate('e=>parseFloat(getComputedStyle(e).fontSize)')
                require(after>=1.98*before,{'before':before,'after':after})
                metrics=await p.evaluate(GEOMETRY)
                specimen=await p.evaluate("""()=>{const issues=[];
                  for(const el of document.querySelectorAll('.wd-tablist>button,.wd-vital .wd-label')){
                    if(!el.checkVisibility())continue;
                    const bounds=(el.matches('button')?el:el.closest('.wd-vital')).getBoundingClientRect();
                    const range=document.createRange();range.selectNodeContents(el);
                    for(const r of range.getClientRects()){
                      if(!r.width||!r.height)continue;
                      if(r.left<bounds.left-1||r.right>bounds.right+1){
                        issues.push(el.textContent.trim());break;
                      }
                    }
                  }
                  return issues;
                }""")
                ok=metrics['viewport']==metrics['scroll'] and not metrics['outside'] and not metrics['clipped'] and not specimen
                results[path]={'ok':ok,'actualScale':round(after/before,3),'viewport':metrics['viewport'],'scrollWidth':metrics['scroll'],
                    'outside':metrics['outside'],'clipped':metrics['clipped'],'specimenOverflow':specimen}
            except Exception as e:results[path]={'error':str(e)[:1200]}
    finally:await ctx.close()
    return results

async def main(args):
    require((args.dist/'index.html').is_file(),'Expected a compiled site containing index.html')
    digests={p.relative_to(args.dist).as_posix():hashlib.sha256(p.read_bytes()).hexdigest()
        for p in sorted(args.dist.rglob('*')) if p.is_file()}
    site_hash=hashlib.sha256(json.dumps(digests,sort_keys=True).encode()).hexdigest()
    results={'dist':str(args.dist),'fingerprint':digests['index.html'],'productionFingerprint':site_hash,
             'profiles':{},'method':'Chromium, emulated viewports and touch. Native Chromium 200% default page zoom plus a separate simulated text-only stress probe.'}
    dest=args.out;dest.parent.mkdir(parents=True,exist_ok=True)
    def save():dest.write_text(json.dumps(results,indent=2)+'\n')
    async with async_playwright() as pw:
        b=await pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
        results['chromium']=b.version
        for stage in args.stages.split(','):
            if stage=='routes':
                for w in args.widths:
                    for theme in args.themes:
                        key=f'routes-{w}-{theme}'
                        results['profiles'][key]=await rendered_routes(b,args.dist,w,theme);save()
                        print(key,json.dumps({k:v for k,v in results['profiles'][key].items() if 'error' in v}),flush=True)
            elif stage=='flows':
                for w in [width for width in args.widths if width in [390,1440]]:
                    for theme in args.themes:
                        for motion in ['no-preference','reduce']:
                            key=f'flows-{w}-{theme}-{motion}'
                            try:out=await flows(b,args.dist,w,theme,motion)
                            except Exception as e:out={'error':str(e)[:1200]}
                            results['profiles'][key]=out;save();print(key,out.get('error','passed'),flush=True)
            elif stage=='zoom':
                for theme in args.themes:
                    key='zoom-'+theme
                    try:out=await zoom_profiles(pw,args.dist,theme)
                    except Exception as e:out={'error':str(e)[:1200]}
                    results['profiles'][key]=out;save();print(key,json.dumps({k:v for k,v in out.items() if k=='error' or isinstance(v,dict) and 'error' in v})[:1250],flush=True)
            elif stage=='text':
                for w in args.widths:
                    for theme in args.themes:
                        key=f'text-{w}-{theme}';out=await text_scale_probe(b,args.dist,w,theme)
                        results['profiles'][key]=out;save()
                        findings={r:v for r,v in out.items() if 'error' in v or not v.get('ok',False)}
                        print(key,json.dumps(findings)[:550],flush=True)
            else:raise ValueError(stage)
        await b.close()
    save()
    def error(x):
        if isinstance(x,dict):return 'error' in x or x.get('ok') is False or any(error(v) for v in x.values())
        if isinstance(x,list):return any(error(v) for v in x)
        return False
    return int(error(results))

if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--dist',type=Path,default=ROOT/'site/dist')
    ap.add_argument('--out',type=Path,default=ROOT/'qa/checks/results.json')
    ap.add_argument('--stages',default='routes,flows,zoom,text')
    ap.add_argument('--widths',nargs='+',type=int,default=list(HEIGHTS))
    ap.add_argument('--themes',nargs='+',default=['light','dark'])
    raise SystemExit(asyncio.run(main(ap.parse_args())))
