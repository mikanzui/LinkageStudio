import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium, webkit } from '../../.rebuild.local/tooling/node_modules/playwright/index.mjs';
import { resolveBrowserPaths } from './source-paths.mjs';

const paths=resolveBrowserPaths(),engine=process.argv[2]??'chromium',url=process.argv[3]??'https://mikanzui.github.io/LinkageStudio/';
const seconds=Number(process.argv[4]??180),target=new URL(url),stress=process.argv.includes('--pull-stress'),focusCycle=process.argv.includes('--focus-cycle'),lifecycleCode=process.argv.includes('--lifecycle-code');
assert(['chromium','webkit'].includes(engine));assert(seconds>=30&&seconds<=1200);
assert(target.href==='https://mikanzui.github.io/LinkageStudio/'||target.protocol==='http:'&&['127.0.0.1','localhost'].includes(target.hostname)&&target.pathname==='/LinkageStudio/');
const parent=join(paths.local,'evidence','playground-soak');await mkdir(parent,{recursive:true});const output=await mkdtemp(join(parent,engine+'-'));
const browser=engine==='webkit'?await webkit.launch():await chromium.launch({...(process.argv.includes('--bundled-chromium')?{}:{channel:'chrome'}),headless:!process.argv.includes('--headed')});
const context=await browser.newContext({viewport:{width:1440,height:1000},acceptDownloads:true});
await context.addInitScript(()=>Object.defineProperty(window,'showSaveFilePicker',{value:undefined,configurable:true}));
const page=await context.newPage(),errors=[],samples=[];page.setDefaultTimeout(15000);
const focusClient=focusCycle&&engine==='chromium'?await context.newCDPSession(page):null;
page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
page.on('dialog',dialog=>dialog.accept(dialog.type()==='prompt'?'Playground soak':undefined));
const button=name=>page.getByRole('button',{name,exact:true});let passed=false,version='',failure;
try {
  assert.equal((await page.goto(url)).status(),200);await page.locator('canvas').waitFor();await page.locator('.splash-screen').waitFor({state:'detached'});
  version=await page.title();assert.equal(await page.evaluate(()=>typeof globalThis.__LINKAGE_G0_READ__),'undefined');
  await button('Projects').click();await page.getByRole('tab',{name:'Examples',exact:true}).click();await page.locator('input[name="example-project"][value="playground"]').check();
  await button('Open example').click();await page.getByRole('dialog',{name:'Projects',exact:true}).waitFor({state:'hidden'});
  await button('Fit mechanism').click();
  const download=page.waitForEvent('download');await button('Save').click();const design=JSON.parse(await readFile(await(await download).path(),'utf8'));
  const simulate=button('Simulate mode');await(await simulate.isVisible()?simulate:button('Simulate')).click();await button('Pause').waitFor();
  if(await button('Expand panel').isVisible())await button('Expand panel').click();
  await page.evaluate(()=>{
    const stats=globalThis.__playgroundSoak={frames:0,maxGap:0,longTasks:0,last:performance.now()};
    function frame(now){stats.frames++;stats.maxGap=Math.max(stats.maxGap,now-stats.last);stats.last=now;requestAnimationFrame(frame);}requestAnimationFrame(frame);
    if(globalThis.PerformanceObserver?.supportedEntryTypes.includes('longtask'))new PerformanceObserver(list=>{stats.longTasks+=list.getEntries().length;}).observe({type:'longtask'});
  });
  let focusTransition;
  if(focusCycle){
    await page.evaluate(()=>{globalThis.__soakFocus=[];for(const type of ['blur','focus','visibilitychange'])(type==='visibilitychange'?document:window).addEventListener(type,event=>globalThis.__soakFocus.push({type,trusted:event.isTrusted,visibility:document.visibilityState}));});
    async function cycle(expected){
      const time=()=>page.evaluate(()=>Number([...document.querySelectorAll('.panel-info')].map(el=>el.textContent).find(text=>/^Time:/.test(text??''))?.match(/[\d.]+/)?.[0]));
      await page.evaluate(()=>globalThis.__soakFocus=[]);
      if(focusClient)await focusClient.send('Emulation.setFocusEmulationEnabled',{enabled:false});
      const other=await context.newPage();await other.goto('about:blank');
      if(engine==='chromium')await(await context.newCDPSession(other)).send('Emulation.setFocusEmulationEnabled',{enabled:false});
      await other.bringToFront();await page.waitForTimeout(300);const awayStart=await time();await page.waitForTimeout(300);const awayEnd=await time(),backgroundPlaying=await button('Pause').isVisible();
      await page.bringToFront();await page.waitForTimeout(600);
      const sample={focusEvents:await page.evaluate(()=>globalThis.__soakFocus),backgroundPlaying,playing:await button('Pause').isVisible(),expected,awayStart,awayEnd,returnedTime:await time()};samples.push(sample);
      await other.close();assert(sample.focusEvents.some(event=>event.type==='blur'&&event.trusted),'A real focus-loss event must be delivered; otherwise the focus test is unqualified');
      assert.equal(backgroundPlaying,false,'Background playback must remain suspended');
      assert(Math.abs(awayEnd-awayStart)<.03,'Simulation time stays suspended in the background');
      assert.equal(sample.playing,expected,expected?'Returning from automatic background pause must resume playback':'Manual Pause must survive focus changes');
      if(expected)assert(sample.returnedTime>awayEnd,'Foreground time advances without resetting the design');
      await page.screenshot({path:join(output,`focus-${samples.length}-${expected?'resumed':'manual-paused'}.png`)});
    }
    focusTransition=cycle;
    await cycle(true);await button('Pause').click();await cycle(false);await button('Resume').click();
    if(focusClient)await focusClient.send('Emulation.setFocusEmulationEnabled',{enabled:true});
  }
  if(lifecycleCode){
    async function visibility(hidden,focused,event){
      await page.evaluate(({hidden,focused,event})=>{
        Object.defineProperty(document,'hidden',{configurable:true,value:hidden});
        Object.defineProperty(document,'visibilityState',{configurable:true,value:hidden?'hidden':'visible'});
        Object.defineProperty(document,'hasFocus',{configurable:true,value:()=>focused});
        (event==='visibilitychange'?document:window).dispatchEvent(new Event(event));
      },{hidden,focused,event});
    }
    await visibility(true,false,'visibilitychange');assert(await button('Resume').isVisible());
    await visibility(true,true,'focus');assert(await button('Resume').isVisible(),'Hidden focus must not resume');
    await visibility(false,false,'visibilitychange');assert(await button('Resume').isVisible(),'Visible but unfocused must not resume');
    await visibility(false,true,'focus');assert(await button('Pause').isVisible());
    await button('Pause').click();await visibility(true,false,'visibilitychange');await visibility(false,true,'visibilitychange');assert(await button('Resume').isVisible(),'Manual pause survives visibility changes');
    await page.evaluate(()=>{delete document.hidden;delete document.visibilityState;delete document.hasFocus;});
    await button('Resume').click();samples.push({lifecycleCodePassed:true,qualification:'Synthetic visibility/focus events exercise application routing, not physical device evidence'});
  }
  const start=Date.now();let previousTime=-1;
  while(Date.now()-start<seconds*1000){
    await page.waitForTimeout(5000);
    const sample=await page.evaluate(()=>{
      const time=[...document.querySelectorAll('.panel-info')].map(el=>el.textContent).find(text=>/^Time:/.test(text??''));
      return {wall:Date.now(),time:Number(time?.match(/[\d.]+/)?.[0]),...globalThis.__playgroundSoak,
        alerts:[...document.querySelectorAll('[role="alert"]')].map(el=>el.textContent),memory:performance.memory?.usedJSHeapSize};
    });
    samples.push(sample);await writeFile(join(output,'samples.json'),JSON.stringify(samples,null,2));
    assert.equal(await button('Retry').count(),0,JSON.stringify(sample.alerts));assert(await button('Pause').isVisible(),'Playback unexpectedly paused');
    assert(Number.isFinite(sample.time)&&sample.time>previousTime,'Simulation time must keep advancing');previousTime=sample.time;
  }
  await button('Pause').click();await page.getByLabel('Runtime object',{exact:true}).selectOption('crank-pin');
  const point={x:Number(await page.getByLabel('Joint X',{exact:true}).innerText()),y:Number(await page.getByLabel('Joint Y',{exact:true}).innerText())};
  const canvas=page.locator('canvas[aria-label="Mechanism canvas"]'),rect=await canvas.boundingBox(),camera=design.viewPreferences.camera;
  const screen={x:rect.x+camera.pan.x+point.x*camera.zoom,y:rect.y+camera.pan.y+point.y*camera.zoom};
  await page.evaluate(()=>document.querySelector('canvas').addEventListener('pointerdown',event=>globalThis.__soakPointer=event.pointerId,{once:true}));
  await button('Resume').click();await page.mouse.move(screen.x,screen.y);await page.mouse.down();await page.mouse.move(screen.x+60,screen.y-60,{steps:12});await page.waitForTimeout(700);
  if(focusTransition){
    assert(await canvas.evaluate(canvas=>canvas.hasPointerCapture(globalThis.__soakPointer)),'Late pull owns native capture');
    await focusTransition(true);assert.equal(await canvas.evaluate(canvas=>canvas.hasPointerCapture(globalThis.__soakPointer)),false,'Returning must not resurrect cancelled pointer capture');
    if(focusClient)await focusClient.send('Emulation.setFocusEmulationEnabled',{enabled:true});
  }
  await page.mouse.up();
  assert.equal(await button('Retry').count(),0);await button('Pause').click();
  const after={x:Number(await page.getByLabel('Joint X',{exact:true}).innerText()),y:Number(await page.getByLabel('Joint Y',{exact:true}).innerText())};
  assert(Math.hypot(after.x-point.x,after.y-point.y)>2,'The mechanism must still respond to a real late pull');
  if(stress)for(const id of ['output','cart-a','jaw-left-tip','crank-pin','cart-b'])for(const offset of [{x:-300,y:0},{x:300,y:-200},{x:0,y:250},{x:-160,y:-160}]){
    await page.getByLabel('Runtime object',{exact:true}).selectOption(id);
    const p={x:Number(await page.getByLabel('Joint X',{exact:true}).innerText()),y:Number(await page.getByLabel('Joint Y',{exact:true}).innerText())},r=await canvas.boundingBox();
    const from={x:r.x+camera.pan.x+p.x*camera.zoom,y:r.y+camera.pan.y+p.y*camera.zoom};
    const to={x:Math.max(r.x+10,Math.min(r.x+r.width-10,from.x+offset.x)),y:Math.max(r.y+10,Math.min(r.y+r.height-10,from.y+offset.y))};
    await button('Resume').click();await page.mouse.move(from.x,from.y);await page.mouse.down();await page.mouse.move(to.x,to.y,{steps:6});await page.waitForTimeout(650);await page.mouse.up();await page.waitForTimeout(150);
    const action={id,offset,from,to,retry:await button('Retry').count(),alerts:await page.getByRole('alert').allTextContents()};
    samples.push({action});await writeFile(join(output,'samples.json'),JSON.stringify(samples,null,2));
    assert.equal(action.retry,0,JSON.stringify(action));await button('Pause').click();
  }
  await page.screenshot({path:join(output,'after-soak-pull.png')});
  const create=button('Create mode');await(await create.isVisible()?create:button('Create')).click();
  const saved=page.waitForEvent('download');await button('Save').click();const restored=JSON.parse(await readFile(await(await saved).path(),'utf8'));
  for(const key of ['joints','links','bodies','springs','sliders','colliders','tracers','forceSensors'])assert.deepEqual(restored[key],design[key],'Design restoration '+key);
  assert.deepEqual(errors,[]);passed=true;
}catch(error){failure=error.stack;await page.screenshot({path:join(output,'FAILED.png')}).catch(()=>{});}
finally{await context.close();await browser.close();await writeFile(join(output,'report.json'),JSON.stringify({engine,url,version,seconds,passed,failure,errors,samples,physicalIPadVerified:false},null,2));console.log(JSON.stringify({output,passed,failure,samples:samples.length,last:samples.at(-1)}));if(!passed)process.exitCode=1;}
