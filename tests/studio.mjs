import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.UI2YA_PLAYWRIGHT||'playwright');
const failures=[];
const evidence=process.env.UI2YA_SCREENSHOTS;
let url=process.env.UI2YA_TEST_URL;
let browser;
let server;
try {
  if(!url){
    const html=await readFile(new URL('../UI2YA.html',import.meta.url));
    server=createServer((request,response)=>{
      if(request.url!=='/UI2YA.html'){
        response.writeHead(404).end();
        return;
      }
      response.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(html);
    });
    await new Promise((resolve,reject)=>{
      server.once('error',reject);
      server.listen(0,'127.0.0.1',resolve);
    });
    url='http://127.0.0.1:'+server.address().port+'/UI2YA.html';
  }
  browser=await chromium.launch({executablePath:process.env.UI2YA_CHROMIUM||undefined});
  const context=await browser.newContext({viewport:{width:1440,height:1000},permissions:['clipboard-read','clipboard-write']});
  const page=await context.newPage();
  page.setDefaultTimeout(6000);
  page.on('pageerror',error=>failures.push(String(error)));
  const open=async(hash,selector='.studio-demo')=>{
    await page.goto(url+hash);
    await page.locator(selector).first().waitFor();
  };
  const snapshot=async(name)=>{
    if(!evidence)return;
    await mkdir(evidence,{recursive:true});
    await page.screenshot({path:join(evidence,name+'.png'),animations:'disabled'});
  };
  const term=key=>page.locator(`[data-studio-part="${key}"]`);
  const choose=async key=>{await term(key).click();};
  const prop=key=>page.locator(`input[type=number][data-studio-prop="${key}"]`);
  const set=async(key,value)=>{
    await prop(key).fill(String(value));
    await prop(key).press('Tab');
  };
  const canvas=page.locator('.studio-canvas');
  const shape=selector=>canvas.locator(selector).first();
  const css=(selector,property)=>shape(selector).evaluate((node,key)=>getComputedStyle(node)[key],property);
  const measured=(selector,dimension)=>shape(selector).evaluate((node,key)=>node.getBoundingClientRect()[key],dimension);
  const px=(actual,expected,label)=>{
    assert.ok(Math.abs(actual-expected)<1,`${label}: expected ${expected}, got ${actual}`);
  };
  const clipboard=()=>page.evaluate(()=>navigator.clipboard.readText());
  await open('#search/'+encodeURIComponent('체크박스랑 글자 사이 간격'),'.studio-search-results');
  await page.locator('.studio-search-results a[href="#studio/CMP-0001/labelGap"]').click();
  await page.locator('[data-highlight-part=labelGap]').waitFor();
  const checkbox=canvas.getByRole('checkbox',{name:'검토 완료'});
  const labelGap=async()=>canvas.locator('.an-label').evaluate(label=>label.getBoundingClientRect().left-label.previousElementSibling.getBoundingClientRect().right);
  const targetHeight=await measured('[data-hit]','height');
  const originalBox=await measured('.an-box','width');
  px(await labelGap(),10,'initial checkbox gap');
  await set('labelGap',4);
  await page.waitForFunction(()=>document.querySelector('.studio-caption b')?.textContent==='4.0 px');
  px(await labelGap(),4,'edited gap');
  px(await measured('[data-hit]','height'),targetHeight,'target height preserved');
  px(await measured('.an-box','width'),originalBox,'retains checkbox box width');
  await checkbox.focus();await page.keyboard.press('Space');
  assert.equal(await checkbox.isChecked(),false);
  await page.keyboard.press('Space');
  assert.equal(await checkbox.isChecked(),true);
  await page.locator('[data-studio-copy=term]').click();
  assert.equal(await clipboard(),'Control–Label Spacing');
  await page.locator('[data-studio-copy=spec]').first().click();
  let spec=JSON.parse(await clipboard());
  assert.deepEqual(spec.overrides,{labelGap:'4px'});
  assert.equal(spec.implementation.preserveHitArea,true);
  await page.locator('[data-studio-copy=combine]').click();
  await page.locator('#dock-toggle').click();
  assert.match(await page.locator('#prompt-output').inputValue(),/"labelGap":"4px"/);
  await set('labelGap',6);
  assert.match(await page.locator('#prompt-output').inputValue(),/"labelGap":"6px"/);
  await page.locator('#prompt-detailed').check();
  assert.match(await page.locator('#prompt-output').inputValue(),/Examples:/);
  await page.locator('#dock-toggle').click();
  await page.locator('[data-studio-view=measure]').click();
  await snapshot('checkbox-anatomy');
  const mark=shape('.an-checkmark');
  await choose('mark');
  await page.locator('[data-studio-inspect=motion]').click();
  await page.locator('[data-studio-motion]').selectOption('check-draw');
  await checkbox.press('Space');await checkbox.press('Space');
  await page.waitForFunction(()=>document.querySelector('.an-checkmark path').getAnimations().length>0);
  assert.equal(await mark.locator('..').evaluate(el=>el.getAnimations().length),0);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForFunction(()=>document.querySelector('[data-studio-play]').disabled);
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.reload();
  await choose('labelGap');
  assert.equal(await prop('labelGap').inputValue(),'6');
  await page.locator('[data-studio-reset=labelGap]').click();
  assert.equal(await prop('labelGap').inputValue(),'10');
  await page.locator('[data-studio-pick]').check();
  const a=await shape('.an-box').boundingBox(), b=await shape('.an-label').boundingBox();
  await page.mouse.click((a.x+a.width+b.x)/2,a.y+a.height/2);
  await page.waitForFunction(()=>document.querySelector('[data-studio-part=labelGap]').getAttribute('aria-pressed')==='true');
  await page.locator('[data-studio-pick]').uncheck();
  assert.equal(await checkbox.isChecked(),true);

  await open('#studio/CMP-0006/containerInset');
  await set('containerInset',9);
  assert.equal(await css('.an-segmented','paddingTop'),'9px');
  await choose('indicatorRadius');
  await set('indicatorRadius',18);
  assert.equal(await css('.an-indicator','borderRadius'),'18px');
  assert.equal(await css('.an-segmented','paddingTop'),'9px');
  await choose('indicator');
  await page.locator('[data-studio-inspect=motion]').click();
  await page.locator('[data-studio-motion]').selectOption('indicator-slide');
  await canvas.getByRole('radio',{name:'넓은 격자'}).check();
  await page.waitForFunction(()=>document.querySelector('.an-indicator').getAnimations().length>0);
  await page.locator('[data-studio-inspect=geometry]').click();
  await choose('sizing');
  await page.locator('select[data-studio-prop=segmentSizing]').selectOption('content-fit');
  assert.equal(await canvas.getAttribute('data-segment-sizing'),'content-fit');
  await page.locator('[data-studio-view=measure]').click();
  await snapshot('segmented-anatomy');

  await open('#studio/CMP-0007/track');
  await set('trackHeight',24);
  px(await measured('.an-track','height'),24,'rendered track height');
  await choose('thumb');await set('thumbSize',18);
  px(await measured('.an-thumb','width'),18,'rendered thumb');
  await choose('inset');await set('thumbInset',5);
  const trackBox=await shape('.an-track').boundingBox();
  const travel=await shape('.an-travel').boundingBox();
  px(travel.x-trackBox.x,14,'native thumb inset and half thumb');
  await choose('active');
  await page.locator('[data-studio-prop=activeFill]').selectOption('false');
  assert.equal(await css('.an-fill','display'),'none');
  const slider=canvas.getByRole('slider',{name:'밝기'});
  await slider.press('Home');await slider.press('ArrowRight');
  assert.equal(await slider.inputValue(),'1');
  await page.mouse.click(travel.x+travel.width*.75,trackBox.y+trackBox.height/2);
  assert.ok(Math.abs(Number(await slider.inputValue())-75)<=2);
  await choose('track');
  await page.locator('#studio-variant').selectOption('pill');
  assert.equal(await canvas.getAttribute('data-active-fill'),'false');
  await snapshot('slider-anatomy');

  await open('#studio/CMP-0029/padding');
  const button=shape('.an-button');
  const width=await measured('.an-button','width');
  await set('paddingX',28);
  px(await measured('.an-button','width')-width,24,'button grows from padding with no assigned fixed width');
  await choose('iconGap');await set('iconGap',3);
  assert.equal(await css('.an-button','columnGap'),'3px');
  await page.locator('[data-studio-inspect=appearance]').click();
  await page.locator('[data-studio-style]').selectOption('glass');
  assert.match(await css('.an-button','backdropFilter'),/blur/);
  assert.equal(await css('.an-button','paddingLeft'),'28px');
  await page.locator('[data-studio-style]').selectOption('neo-brutal');
  assert.equal(await css('.an-button','borderWidth'),'2px');
  await page.locator('[data-studio-style]').selectOption('flat2');
  await choose('border');await page.locator('[data-studio-inspect=motion]').click();
  await page.locator('[data-studio-motion]').selectOption('comet');
  await page.locator('[data-studio-motion-param=duration]').fill('420');
  await page.locator('[data-studio-motion-param=duration]').press('Tab');
  await button.click();
  await page.waitForFunction(()=>document.querySelector('.an-light rect')?.getAnimations().length>0);
  await page.locator('[data-studio-copy=spec]').first().click();
  spec=JSON.parse(await clipboard());
  assert.equal(spec.motion[0].duration,'420ms');
  assert.equal(spec.motion[0].effect,'Comet Border');
  await snapshot('button-appearance');

  await open('#studio/CMP-1201/content');
  const trigger=canvas.locator('[data-an-float]');
  assert.equal(await trigger.getAttribute('aria-expanded'),'true');
  await trigger.click();
  assert.equal(await trigger.getAttribute('aria-expanded'),'false');
  await trigger.click();
  await page.waitForFunction(()=>!document.querySelector('.an-float-body').hidden);
  assert.equal(await trigger.getAttribute('aria-expanded'),'true');

  await open('#desktop/drag','.desktop-scene');
  await page.locator('[data-desktop-launch]').click();
  const location=page.locator('.desktop-window');
  const old=(await location.boundingBox()).x;
  await page.keyboard.press('ArrowRight');
  assert.ok((await location.boundingBox()).x>old);
  const grip=await page.locator('.desktop-grip').boundingBox();
  const scene=await page.locator('.desktop-scene').boundingBox();
  await page.mouse.move(grip.x+grip.width/2,grip.y+grip.height/2);
  await page.mouse.down();
  await page.mouse.move(scene.x+scene.width-4,grip.y+grip.height/2,{steps:7});
  await page.mouse.up();
  const pinned=(await location.boundingBox());
  assert.ok(Math.abs(scene.x+scene.width-pinned.x-pinned.width)<9);
  await page.locator('[data-desktop-pin]').check();
  await page.reload();
  assert.equal(await location.isVisible(),true);
  const visible=await location.boundingBox();
  assert.ok(visible.x>old);
  await snapshot('desktop-ux');
  await open('#skills','.studio-skill-library');
  assert.equal(await page.locator('.studio-skill-library article').count(),10);
  await snapshot('skills-library');
  await open('#motion/MOT-0080','.studio-motion-stage');
  await page.locator('.studio-motion-sample').click();
  await page.waitForFunction(()=>document.querySelector('.studio-motion-sample rect')?.getAnimations().length>0);
  await open('#motion/MOT-0086','.studio-motion-stage');
  await page.locator('.studio-motion-sample').click();
  assert.match(await page.locator('.studio-motion-sample').textContent(),/2단계/);

  await open('#studio/CMP-0001');
  const ids=await page.evaluate(()=>Atlas.components.map(item=>item.id));
  for(const id of ids){
    await page.locator('#studio-picker').selectOption(id);
    await page.waitForFunction(candidate=>document.querySelector('.studio-demo')?.dataset.demoId===candidate,id);
    assert.ok(await page.locator('[data-studio-part]').count()>=2,id);
    assert.ok(await page.locator('.studio-demo').evaluate(node=>node.childElementCount>0),id);
    const count=await page.evaluate(candidate=>Atlas.anatomy.anatomy(Atlas.byId.get(candidate)).filter(p=>p.controls.some(key=>!(key in Atlas.anatomy.properties))).length,id);
    assert.equal(count,0,id);
  }
  console.log('Coverage',ids.length,'component entries');
  for(const width of [320,390,620,900,1440]){
    await page.setViewportSize({width,height:844});
    for(const id of ['CMP-0001','CMP-0006','CMP-0007','CMP-0029','CMP-0047','CMP-1201','CMP-0022']){
      await open('#studio/'+id);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${id} at ${width}`);
    }
  }
  await page.setViewportSize({width:390,height:844});
  await open('#studio/CMP-0001/labelGap');
  await page.locator('.studio-center').evaluate(el=>window.scrollBy({top:el.getBoundingClientRect().top-115,behavior:'instant'}));
  assert.ok(await page.evaluate(()=>document.querySelector('.studio-center').getBoundingClientRect().bottom<=document.querySelector('.studio-nav').getBoundingClientRect().top));
  await snapshot('studio-mobile');
  assert.deepEqual(failures,[]);
  console.log('PASS geometry, hit testing, mouse and keyboard, spec and dock, targeted motion, styling, desktop and skills');
} catch(error) {
  if(failures.length)console.error(failures);
  throw error;
} finally {
  await browser?.close();
  server?.close();
}
