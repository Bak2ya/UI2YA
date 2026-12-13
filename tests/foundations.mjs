import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { mkdir, readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.UI2YA_PLAYWRIGHT || 'playwright');
const root = fileURLToPath(new URL('../', import.meta.url));
const capture = process.env.UI2YA_SCREENSHOTS;
const types = {'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.jpg':'image/jpeg'};
const failures = [];
const server = createServer(async (request, response) => {
  const path = new URL(request.url, 'http://127.0.0.1').pathname;
  if (!/^\/(?:[a-z0-9-]+\.(?:html|js|css)|UI2YA\.html|assets\/[a-z0-9-]+\.jpg)$/.test(path)) {
    response.writeHead(404).end();
    return;
  }
  try {
    response.writeHead(200, {'Content-Type':types[extname(path)]}).end(await readFile(join(root,path)));
  } catch (error) {
    response.destroy(error);
  }
});
let browser;
try {
  await new Promise((resolve,reject) => {
    server.once('error',reject);
    server.listen(0,'127.0.0.1',resolve);
  });
  const url = 'http://127.0.0.1:'+server.address().port;
  if (capture) await mkdir(capture,{recursive:true});
  browser = await chromium.launch({executablePath:process.env.UI2YA_CHROMIUM || undefined});
  const context = await browser.newContext({
    viewport:{width:1440,height:1000},
    colorScheme:'light',
    permissions:['clipboard-read','clipboard-write'],
  });
  const page = await context.newPage();
  page.setDefaultTimeout(4500);
  page.on('pageerror',error=>failures.push(String(error)));
  page.on('console',message=>{
    if(message.type()==='error') failures.push(message.text());
  });
  const $=s=>page.locator(s).first(),click=s=>$(s).click(),press=k=>page.keyboard.press(k);
  const open=async (key,sel)=>{
    await page.goto(url+'/UI2YA.html#'+key);
    await $(sel).waitFor();
  };
  const lesson=key=>open('foundations/'+key,'.df-view');
  const input=async (name,value)=>$('[name="'+name+'"]').fill(String(value));
  const select=(name,v)=>$('[name="'+name+'"]').selectOption(v);
  const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('UI2YA.settings.v02')));
  await open('layout','.layout-intro');
  await page.evaluate(()=>{
    const key='UI2YA.settings.v02',d=JSON.parse(localStorage.getItem(key));
    d.studio['CMP-0001']={values:{},test:35};d.favorites=['CMP-0029'];d.colors.flat2='#332277';localStorage.setItem(key,JSON.stringify(d));
  });
  await page.reload();await click('[data-section=foundations]');await $('.cs-board').waitFor();
  const ratios=await page.evaluate(()=>{
    const {ratio,map,lch}=Atlas.foundations.color;
    for(const x of ['#000000','#FFFFFF','#FF0000','#235047','#92E2C4','#BB05FE'])if(map(lch(x)).value!==x)throw Error('roundtrip '+x);
    return [['000000','FFFFFF'],['FFFFFF','FFFFFF'],['4F5954','FFFFFF'],['235047','FFFFFF'],['BCC7C0','222B27'],['92E2C4','103026'],['797C73','FFFFFF'],['797C73','F4F1EA'],['76897D','222B27'],['76897D','151A18']].map(([a,b])=>+ratio('#'+a,'#'+b).toFixed(2));
  });
  assert.deepEqual(ratios,[21,1,7.27,9.09,8.36,9.44,4.25,3.77,3.91,4.73]);
  for(const [idx,len] of Object.entries({mono:3,near:3,opposite:2,split:3,tri:3,square:4,rectangle:4})){
    await select('harmony',idx);assert.equal(await page.locator('.cs-harmony button').count(),len);
  }
  await $('.cs-wheel').click({position:{x:55,y:5}});
  assert.ok(Number(await $('[name=H]').inputValue())<60||Number(await $('[name=H]').inputValue())>300);
  await input('C',.4);assert.match(await $('.cs-gamut').innerText(),/제한/);
  const buttonColor=i=>$('.cs-board[data-side="'+i+'"] .cs-primary').evaluate(el=>getComputedStyle(el).backgroundColor);
  await input('code','hsv(210 50% 80%)');await press('Tab');
  assert.equal(await buttonColor(1),'rgb(102, 153, 204)');
  await click('[data-swap]');assert.equal(await buttonColor(0),'rgb(35, 80, 71)');assert.equal(await buttonColor(1),'rgb(179, 53, 104)');
  await input('code','#777777');await press('Enter');await press('Tab');
  assert.equal(await buttonColor(1),'rgb(119, 119, 119)');
  await click('[data-queue]');await click('[data-code]');
  const clipboard=()=>page.evaluate(()=>navigator.clipboard.readText());
  assert.match(await clipboard(),/--p5: #777777/);
  await click('[data-spec]');assert.match(await clipboard(),/주 버튼/);
  await click('[data-step=check]');assert.match(await $('.cs-checks').innerText(),/미달/);
  await click('[data-theme-index="1"]');assert.notEqual(await buttonColor(1),'rgb(119, 119, 119)');
  for(const style of ['flat2','glass','material-you','neo-brutal','metro','neumorphic']){
    await click('[data-select-style="'+style+'"]');
    for(const mode of ['dark','light']){
      await click('.topbar [data-mode="'+mode+'"]');
      const sample=await $('.cs-board select').evaluate(el=>{
        const s=getComputedStyle(el);return [s.color,s.backgroundColor,s.borderTopColor];
      });
      assert.deepEqual(sample,['rgb(243, 244, 239)','rgb(34, 43, 39)','rgb(118, 137, 125)'],style+' '+mode);
    }
  }
  await click('[data-select-style="flat2"]');
  await click('[data-theme-index="0"]');await click('[data-step=area]');await input('major',85);
  const share=(await read()).colorStudio.share;
  assert.equal(share.reduce((a,b)=>a+b),100);
  assert.ok(await $('.cs-cover').evaluate(el=>Math.abs(el.children[0].offsetWidth/el.clientWidth-.85)<.01));
  await click('[data-step=eye]');await select('variable','C');
  const center=await page.locator('.cs-eye i').evaluateAll(els=>els.map(el=>getComputedStyle(el).backgroundColor));
  assert.equal(center[0],center[1]);
  await page.reload();await $('.cs-board').waitFor();
  const restored=await read();
  assert.equal(restored.studio['CMP-0001'].test,35);assert.equal(restored.colors.flat2,'#332277');assert.ok(restored.favorites.includes('CMP-0029'));
  assert.equal(restored.prompt.examples['FND-0001'].palettes[1].roles.primary,'#777777');
  assert.deepEqual(restored.colorStudio.share,share);
  await click('#dock-toggle');await click('#prompt-clear');await click('#dock-toggle');await click('[data-reset-colors]');
  assert.equal((await read()).prompt.components.length,0);
  assert.equal(await buttonColor(1),'rgb(81, 65, 197)');
  console.log('PASS colour space, independent role and theme edits, ratios, CSS, prompt, persistence, distribution and perception');
  await lesson('type');await input('size',42);
  assert.equal(await $('.df-panel:last-child .df-proof strong').evaluate(e=>getComputedStyle(e).fontSize),'42px');
  await click('[data-next]');assert.equal(await $('.df-num').textContent(),'8,888');
  await lesson('space');await input('offset',9);
  assert.match(await $('.df-opt:last-child svg').evaluate(el=>el.style.transform),/9px/);
  await lesson('choice');await click('[name=disclose]');
  assert.equal(await $('.df-grid>div:last-child details').evaluate(d=>d.open),true);
  await lesson('style');assert.equal(await page.locator('[name=look0] option').count(),12);
  assert.equal(await page.locator('.df-tag').count(),10);
  for(let i=0;i<12;i++){await select('look0',String(i));assert.equal(await $('.df-edition').getAttribute('data-look'),String(i))}
  await open('skills','.studio-skill-library');
  assert.equal((await page.locator('.studio-skill-library h3').allTextContents()).filter(n=>n==='Taste Skill').length,1);
  await $('.studio-skill-library select').selectOption('동작');assert.equal(await page.locator('.studio-skill-library article:visible').count(),1);
  for(const [query,key] of [['왜 같은 색이 다르게 보이나요','color'],['광학 정렬','space'],['Expanding Label','tabs'],['드롭다운','menus'],['Cyberpunk','style']]){
    await open('search/'+encodeURIComponent(query),'.df-result a[href^="#foundations/'+key+'"]');
  }
  await click('.df-result a');await $('.df-match').waitFor();assert.match(await $('.df-match').innerText(),/Cyberpunk/);
  await open('search/Hallmark','a[href="#skills/5"]');await click('a[href="#skills/5"]');
  await $('.skill-line.df-match').waitFor();assert.equal(await $('.skill-line.df-match h3').textContent(),'Hallmark');
  await lesson('menus');await select('native','완료');
  const combo=$('.df-menu-grid input');await combo.fill('검토');await press('ArrowDown');await press('Enter');
  assert.equal(await $('[name=native]').inputValue(),'검토 중');
  await combo.fill('진행');await press('Escape');assert.equal(await combo.inputValue(),'검토 중');
  await click('[data-trigger]');await press('ArrowDown');await press('ArrowRight');await $('#df-sub').waitFor();
  await press('Escape');assert.ok(await $('[data-cmd=sub]').evaluate(el=>document.activeElement===el));
  await press('Escape');assert.ok(await $('[data-trigger]').evaluate(el=>document.activeElement===el));
  await click('[data-trigger]');await press('c');assert.match(await $('.df-current').innerText(),/1개/);
  await select('part','divider');await $('#df-menu').waitFor();
  assert.equal(await $('#df-menu').evaluate(m=>m.offsetWidth),240);
  await press('Escape');
  console.log('PASS learning controls, terminology, skills and keyboard menus');
  await input('offset',18);await click('[data-add-menu]');
  assert.equal((await read()).prompt.examples['FND-0006'].offsetPx,18);
  await lesson('tabs');
  await click('[data-import-time]');await input('duration',500);
  const tab=i=>$('#df-tab-'+i);
  for(const v of ['Sliding Pill','Liquid Bulge','Floating Notch','Icon Fill','Expanding Label','Bubble Float']){
    await select('variant',v);await tab(0).focus();await press('End');
    assert.equal(await tab(2).getAttribute('aria-selected'),'true');
    await page.waitForTimeout(85);
    const center=()=>$('.df-motion-scene [role=tablist]').evaluate(el=>parseFloat(el.style.getPropertyValue('--x')));
    const x=await center();await press('Home');const y=await center();assert.ok(Math.abs(x-y)<72);
    assert.equal(await tab(0).getAttribute('aria-selected'),'true');
    if(['Liquid Bulge','Floating Notch'].includes(v)){
      const curve=await $('.df-motion-scene path').getAttribute('d');await input('height',22);
      assert.notEqual(await $('.df-motion-scene path').getAttribute('d'),curve);
    }
  }
  for(const key of ['drawer','widget']){
    const s='[data-toggle='+key+']';await click(s);await click(s);assert.equal(await $(s).getAttribute('aria-expanded'),'false');
  }
  await click('[data-add-tab]');assert.equal((await read()).prompt.examples['FND-0007'].variant,'Bubble Float');
  await page.emulateMedia({reducedMotion:'reduce',forcedColors:'active'});
  await tab(2).click();assert.equal(await page.locator('.df-bubble').count(),0);
  assert.ok(await tab(2).evaluate(el=>Math.abs(parseFloat(el.parentNode.style.getPropertyValue('--x'))-el.offsetLeft-el.offsetWidth/2)<2));
  await page.emulateMedia({reducedMotion:'no-preference',forcedColors:'none'});
  await lesson('micro');const rows=()=>page.locator('tbody th').allTextContents();
  const before=await rows();await click('[data-sort]');assert.equal((await rows())[0],'문장 검토');
  await click('[data-op="2"]');assert.equal((await rows()).length,2);await click('[data-undo]');
  assert.equal((await rows()).length,3);await click('[data-undo]');assert.deepEqual(await rows(),before);
  await click('[data-op="1"]');assert.notDeepEqual(await rows(),before);await click('[data-undo]');await page.waitForTimeout(320);
  await $('tbody tr').dragTo(page.locator('tbody tr').last());assert.equal((await rows()).at(-1),before[0]);
  await click('.df-morph');assert.ok(await $('#df-tools').isVisible());
  console.log('PASS retargeting, six indicators, reduced motion, sorting, drag, click alternative and restoration');
  for(const width of [320,390,620,900,1440]){
    await page.setViewportSize({width,height:844});
    for(const key of ['color','type','space','choice','style','menus','tabs','micro']){
      await lesson(key);
      if(width===320)await page.addStyleTag({content:'.df :is(p,small,span,label){line-height:1.6;letter-spacing:.12em;word-spacing:.16em}.df p{margin-bottom:2em}'});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),key+' '+width);
    }
  }
  const phone=await browser.newPage({viewport:{width:390,height:750},hasTouch:true,isMobile:true});
  await phone.goto(url+'/index.html#foundations/menus');await phone.locator('[data-trigger]').tap();
  await phone.locator('[data-cmd=sub]').tap();await phone.locator('#df-sub button').last().tap();
  assert.equal(await phone.locator('[name=native]').inputValue(),'완료');
  await phone.goto(url+'/index.html#foundations/tabs');await phone.locator('#df-tab-1').tap();
  assert.equal(await phone.locator('#df-tab-1').getAttribute('aria-selected'),'true');
  await page.setViewportSize({width:1440,height:630});
  await lesson('menus');
  await click('[data-trigger]');
  const rect=await $('#df-menu').boundingBox();assert.ok(rect.y>=0&&rect.y+rect.height<=630);
  await press('Escape');
  await page.setViewportSize({width:390,height:844});
  await open('studio/CMP-0035','.an-tabs');await page.waitForTimeout(250);
  const tag=await $('.studio-caption').boundingBox(),panel=await $('.an-tab-panel:not([hidden])').boundingBox();
  assert.ok(tag.y+tag.height<=panel.y||tag.y>=panel.y+panel.height);
  assert.deepEqual(failures,[]);console.log('PASS 40 viewport checks, spacing override and touch emulation');
}finally{await browser?.close();server.close()}
