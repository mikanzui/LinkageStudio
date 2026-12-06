import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium, webkit } from '../../.rebuild.local/tooling/node_modules/playwright/index.mjs';
import { resolveBrowserPaths } from './source-paths.mjs';

const paths = resolveBrowserPaths(), engine = process.argv[2] ?? 'chromium';
const url = process.argv[3] ?? 'https://mikanzui.github.io/LinkageStudio/';
const target = new URL(url), baseline = process.argv.includes('--baseline');
assert(['chromium','webkit'].includes(engine));
assert(target.href === 'https://mikanzui.github.io/LinkageStudio/' || target.protocol === 'http:' && ['localhost','127.0.0.1'].includes(target.hostname) && target.pathname === '/LinkageStudio/');
const pkg = JSON.parse(await readFile(join(paths.candidate,'package.json'),'utf8'));
const parent = join(paths.local,'evidence','v'+pkg.version); await mkdir(parent,{recursive:true});
const output = await mkdtemp(join(parent,engine+(baseline?'-force-baseline-':'-force-live-')));
const browser = engine === 'webkit' ? await webkit.launch() : await chromium.launch(process.argv.includes('--bundled-chromium') ? {} : {channel:'chrome'});
const results = [];
function fixture(zoom, { gravity = true, gravityStrength = 250, disabled = false, zeroRest = false, reverse = false } = {}) {
  const joint = (id,y,type,label) => ({id,type,position:{x:260,y},label,connectedLinkIds:[]});
  const link = (id,end) => ({id,jointIds:['a',end],restLength:zeroRest?0:200,mass:1});
  const body = (id,ids,color) => ({id,name:id,jointIds:ids,color,useOutlineCOM:false,showLinks:true});
  return {version:'0.12.3',projectName:'Force workflow QA',joints:{a:joint('a',100,'fixed','Support'),b:joint('b',zeroRest?100:300,'revolute','Left tip'),d:joint('d',zeroRest?100:300,'revolute','Right tip')},
    links:reverse?{second:link('second','d'),first:link('first','b')}:{first:link('first','b'),second:link('second','d')},
    bodies:{base:body('base',['a'],'#e53935'),Left:body('Left',['a','b'],'#4caf50'),Right:body('Right',['a','d'],'#ff9800')},baseBodyId:'base',outlines:{},images:{},sliders:{},colliders:{},tracers:{},springs:{},
    forceSensors:disabled||zeroRest?{preset:{id:'preset',linkId:'first',name:'Preset gauge',enabled:!disabled}}:{},
    viewPreferences:{camera:{zoom,pan:{x:0,y:0}},gridLevel:'off',showRulers:false},
    simulationSettings:{gravityEnabled:zeroRest?false:gravity,gravityStrength,damping:.5,dragMultiplier:25,dragDamping:.25}};
}
const graph = data => Object.fromEntries(['joints','links','bodies','baseBodyId','outlines','images','sliders','colliders','tracers','springs','forceSensors'].map(key=>[key,data[key]??{}]));
try {
  for (const profile of baseline ? [{id:'desktop',width:1440,height:1000,touch:false}] : [
    {id:'desktop',width:1440,height:1000,touch:false},{id:'tablet',width:1024,height:1366,touch:true},
    {id:'ipad-portrait',width:834,height:1194,touch:true},{id:'split',width:512,height:440,touch:true},
  ]) {
    const dir=join(output,profile.id);await mkdir(dir);
    const context=await browser.newContext({viewport:{width:profile.width,height:profile.height},hasTouch:profile.touch,isMobile:profile.touch,acceptDownloads:true,serviceWorkers:'allow'});
    await context.addInitScript(()=>Object.defineProperty(window,'showSaveFilePicker',{value:undefined,configurable:true}));
    const page=await context.newPage(),errors=[],checks=[];page.setDefaultTimeout(12000);
    page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
    page.on('dialog',dialog=>dialog.accept(dialog.type()==='prompt'?'Force workflow QA':undefined));
    const button=name=>page.getByRole('button',{name,exact:true}),activate=locator=>profile.touch?locator.tap():locator.click();
    const surface=page.locator('canvas[aria-label="Mechanism canvas"]'),zoom=profile.id==='split'?.4:1;
    const reading=page.getByLabel('Sensor force reading (model units)',{exact:true});
    const status=page.getByLabel('Force sensor status',{exact:true});
    let sequence=0,passed=false;
    async function collapse() {
      if(profile.touch){await page.locator('.toolbar-collapsed').waitFor();await page.locator('.panel-collapsed').waitFor();}
      else for(const title of ['Collapse toolbar','Collapse panel'])if(await button(title).count())await activate(button(title));
    }
    async function load(data,name) {
      const chooser=page.waitForEvent('filechooser');await activate(button('Open'));
      const dirty=page.getByRole('dialog',{name:'Unsaved Changes',exact:true});if(await dirty.isVisible())await activate(dirty.getByRole('button',{name:'Discard and open',exact:true}));
      await(await chooser).setFiles({name,mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))});
      await page.getByText('Opened '+name+'.',{exact:true}).waitFor();
    }
    async function open(options={}) { await load(fixture(zoom,{...options,reverse:profile.touch}),'force-'+(++sequence)+'.slinker'); }
    async function point(x,y) {
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
      const rect=await surface.boundingBox();return {x:rect.x+x*zoom,y:rect.y+y*zoom};
    }
    async function tap(x,y,screenOffset=0) {
      const p=await point(x,y);p.x+=screenOffset;
      assert.equal(await page.evaluate(p=>document.elementFromPoint(p.x,p.y)?.tagName,p),'CANVAS','Sensor target remains unobscured');
      if(profile.touch)await page.touchscreen.tap(p.x,p.y);else await page.mouse.click(p.x,p.y);
    }
    async function save(name) {
      const pending=page.waitForEvent('download');await activate(button('Save'));const download=await pending;
      const bytes=await readFile(await download.path());await writeFile(join(dir,name+'.slinker'),bytes);return JSON.parse(bytes.toString());
    }
    async function attach(id) {
      await page.getByLabel('Sensor target link',{exact:true}).selectOption(id);await activate(button('Attach force sensor'));
    }
    async function waitValue(expected) {
      await reading.waitFor();await page.waitForFunction(expected=>{
        const output=document.querySelector('output[aria-label="Sensor force reading (model units)"]');
        return output&&Math.abs(parseFloat(output.title)-expected)<2.5;
      },expected);assert(Math.abs(parseFloat(await reading.getAttribute('title'))-expected)<2.5);
    }
    async function highlighted() {
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
      return surface.evaluate((canvas,zoom)=>{
        const scale=canvas.width/canvas.getBoundingClientRect().width,radius=Math.max(2,Math.round(5*scale));
        const data=canvas.getContext('2d').getImageData(Math.round(260*zoom*scale)-radius,Math.round(150*zoom*scale)-radius,radius*2,radius*2).data;
        let blue=0;for(let i=0;i<data.length;i+=4)if(data[i+2]>data[i]+30&&data[i+2]>data[i+1]+15&&data[i+2]>120)blue++;
        return blue;
      },zoom);
    }
    try {
      assert.equal((await page.goto(url)).status(),200);await surface.waitFor();await page.locator('.splash-screen').waitFor({state:'detached'});await collapse();
      assert.equal(await page.evaluate(()=>typeof globalThis.__LINKAGE_G0_READ__),'undefined');
      if(!baseline)assert.equal(await page.title(),'Slinker v'+pkg.version);
      await open();const original=await save('original');await activate(button('Force sensor'));await tap(260,200);
      if(baseline) {
        const placed=await save('baseline-ambiguous-commit');assert.equal(Object.keys(placed.forceSensors).length,1);
        assert.equal(await page.getByLabel('Sensor target link',{exact:true}).count(),0);
        await activate(button('Simulate mode'));await activate(button('Pause'));await tap(260,200);
        assert.equal(await page.getByRole('group',{name:'Force sensor reading',exact:true}).count(),0);
        await page.screenshot({path:join(dir,'baseline-no-direct-reading.png')});
        checks.push('Baseline reproduced: overlapping target commits without disambiguation; gauge tap in Simulate has no direct readout');
        passed=true;continue;
      }
      const targetControl=page.getByLabel('Sensor target link',{exact:true});
      assert.equal(await targetControl.inputValue(),'');assert.equal(await button('Attach force sensor').isDisabled(),true);
      assert.deepEqual(graph(await save('ambiguous-no-commit')),graph(original));
      const labels=await targetControl.locator('option').allTextContents();assert(labels.some(text=>text.includes('Left:')&&text.includes('(first)')));assert(labels.some(text=>text.includes('Right:')&&text.includes('(second)')));
      await targetControl.selectOption('second');await page.screenshot({path:join(dir,'chosen-link-preview.png')});
      assert(await highlighted()>2,'Chosen target has visible blue link-preview pixels, away from its marker');
      await page.keyboard.press('Escape');assert.equal(await targetControl.inputValue(),'');assert.deepEqual(graph(await save('target-cancelled')),graph(original));
      await attach('second');const placed=await save('second-link-attached');const sensor=Object.values(placed.forceSensors)[0];assert.equal(sensor.linkId,'second');
      await activate(button('Undo'));assert.deepEqual(graph(await save('attach-undo')),graph(original));await activate(button('Redo'));
      await attach('second');assert.deepEqual(graph(await save('no-duplicate')),graph(placed));
      checks.push('Coincident links require an explicit body/endpoint target; preview, cancel, undo/redo and duplicate protection retain the intended link');
      await activate(button('Measure force'));await waitValue(250);assert.equal(await status.innerText(),'Live');assert.equal(await reading.innerText(),'250');
      const liveBand=page.getByRole('group',{name:'Force sensor reading',exact:true}),liveHeight=(await liveBand.boundingBox()).height;
      assert(!(await liveBand.innerText()).includes('model units'),'Model-unit detail belongs on hover, not repeated in the compact bar');
      await page.evaluate(()=>window.dispatchEvent(new Event('blur')));assert.equal(await status.innerText(),'Paused');
      await page.evaluate(()=>window.dispatchEvent(new Event('focus')));await waitValue(250);assert.equal(await status.innerText(),'Live');
      assert(Math.abs((await liveBand.boundingBox()).height-liveHeight)<1,'Background/foreground status changes retain bar height');
      await activate(button('Pause'));const held=await reading.innerText();assert.equal(await status.innerText(),'Paused');
      await activate(button('Close force readout'));assert.equal(await reading.count(),0);
      await tap(260,200,profile.touch?14:0);await waitValue(250);assert.equal(await status.innerText(),'Paused');assert.equal(await reading.innerText(),held);
      await page.screenshot({path:join(dir,'direct-force-reading.png')});
      assert(await highlighted()>2,'Inspected sensor highlights its actual link');
      const band=page.getByRole('group',{name:'Force sensor reading',exact:true}),bounds=await band.boundingBox();assert(bounds.x>=0&&bounds.x+bounds.width<=profile.width+1&&bounds.y+bounds.height<=profile.height);
      assert.equal(await band.evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(37, 37, 37)');
      if(profile.touch)assert((await band.getByRole('button').evaluateAll(items=>items.map(el=>({w:el.getBoundingClientRect().width,h:el.getBoundingClientRect().height})))).every(size=>size.w>=44&&size.h>=44));
      await activate(button('Force history and properties'));await page.getByLabel('Runtime object',{exact:true}).selectOption('a');assert.equal(await reading.count(),0);
      await page.getByLabel('Runtime object',{exact:true}).selectOption(sensor.id);await waitValue(250);await activate(button('Collapse panel'));
      await activate(button('Create mode'));assert.deepEqual(graph(await save('returned-design')),graph(placed));
      checks.push('Measure immediately exposes the independently known 250-model-unit load; paused canvas gauge taps and Inspect select the sensor without moving the design');
      await activate(button('Force sensor'));await attach('first');const pair=await save('two-sensors');assert.equal(Object.keys(pair.forceSensors).length,2);
      await activate(button('Sensor properties'));await page.getByLabel('Sensor link',{exact:true}).selectOption('second');
      assert((await page.getByRole('alert').allTextContents()).some(text=>text.includes('already has')));
      assert.deepEqual(graph(await save('duplicate-reassignment-refused')),graph(pair));await activate(button('Collapse panel'));
      await load(pair,'force-saved-reopen.slinker');assert.deepEqual(graph(await save('reopened-sensors')),graph(pair));
      await activate(button('Force sensor'));await attach('first');await activate(button('Measure force'));await waitValue(250);
      const activeSensor=page.getByLabel('Active force sensor',{exact:true});
      for(const gauge of Object.values(pair.forceSensors)) {
        await activeSensor.selectOption(gauge.id);assert.equal(await activeSensor.inputValue(),gauge.id);await waitValue(250);
        assert.equal(await activeSensor.locator('option:checked').innerText(),gauge.name);
      }
      const multiBounds=await band.boundingBox();assert(multiBounds.x>=0&&multiBounds.x+multiBounds.width<=profile.width+1&&multiBounds.y+multiBounds.height<=profile.height);
      await page.screenshot({path:join(dir,'multiple-sensors.png')});await activate(button('Create mode'));
      checks.push('Multiple saved gauges can be selected by their native active-sensor control with matching identity and bounded readout');
      await open({gravityStrength:1234.567});await activate(button('Force sensor'));await attach('first');await activate(button('Measure force'));await waitValue(1234.567);
      assert.equal(await reading.innerText(),'1.2K');assert((await reading.getAttribute('title')).includes('model units'));await activate(button('Pause'));
      await page.screenshot({path:join(dir,'compact-value.png')});await activate(button('Force history and properties'));
      const history=page.locator('.object-history');await history.waitFor();assert.equal(await page.getByLabel('Current axial force (model units)',{exact:true}).innerText(),'1.2K');
      assert(!(await history.innerText()).includes('model units'));assert.equal(await history.locator('.sensor-history-values label').count(),3);
      await page.screenshot({path:join(dir,'compact-history.png')});await activate(button('Collapse panel'));await activate(button('Create mode'));
      checks.push('Compact main/history values show 1.2K while exact model estimates remain on hover; synthetic focus routing does not resize the bar');
      await open({gravityStrength:.00000123456});await activate(button('Force sensor'));await attach('second');await activate(button('Measure force'));
      await page.waitForFunction(()=>{const v=parseFloat(document.querySelector('output[aria-label="Sensor force reading (model units)"]')?.title);return v>0&&v<.001;});assert.equal(await reading.innerText(),'~0');
      await page.evaluate(()=>{
        const band=document.querySelector('.sensor-readout');globalThis.__forceLayout=[];
        const sample=()=>globalThis.__forceLayout.push({height:band.getBoundingClientRect().height,partial:!!band.querySelector('[aria-label="Partial analysis"]')});
        sample();globalThis.__forceLayoutObserver=new MutationObserver(sample);globalThis.__forceLayoutObserver.observe(band,{subtree:true,childList:true,characterData:true});
      });
      const pull=await point(260,300);await page.mouse.move(pull.x,pull.y);await page.mouse.down();await page.waitForTimeout(400);
      const layout=await page.evaluate(()=>{globalThis.__forceLayoutObserver.disconnect();return globalThis.__forceLayout;});
      await page.mouse.up();await writeFile(join(dir,'held-pull-layout.json'),JSON.stringify(layout,null,2));
      assert(layout.some(sample=>sample.partial),'Native held pull exposes partial-analysis status');
      assert.equal(layout[0].partial,false,'The unloaded fixture begins with complete analysis');
      assert.equal(layout.at(-1).partial,true,'The native pull remains active until the pointer is released');
      assert(layout.every(sample=>Math.abs(sample.height-layout[0].height)<1),'Changing sensor value/status must not resize the canvas during a pull');
      checks.push('Tiny nonzero values and partial-analysis changes retain readout height during a native held pull');
      await activate(button('Create mode'));await open({gravity:false});await activate(button('Force sensor'));await attach('first');await activate(button('Measure force'));await waitValue(0);assert.equal(await reading.innerText(),'0');
      await activate(button('Create mode'));await open({disabled:true});await activate(button('Force sensor'));await attach('first');
      const disabled=await save('disabled-not-enabled');assert.equal(Object.keys(disabled.forceSensors).length,1);assert.equal(disabled.forceSensors.preset.enabled,false);
      await activate(button('Measure force'));await status.waitFor();assert.equal(await status.innerText(),'Off');assert.equal(await reading.innerText(),'--');
      await activate(button('Create mode'));await open({zeroRest:true});await activate(button('Force sensor'));await attach('first');await activate(button('Measure force'));
      await page.waitForFunction(()=>document.querySelector('output[aria-label="Force sensor status"]')?.textContent==='No reading');assert.equal(await reading.innerText(),'--');
      checks.push('Native save/reopen preserves sensor/link identity; actual zero, disabled and zero-rest unavailable stay distinct; duplicate reassignment rejects atomically');
      assert.deepEqual(errors,[]);passed=true;
    } finally {
      results.push({profile,passed,checks,errors});await writeFile(join(dir,'report.json'),JSON.stringify(results.at(-1),null,2));
      if(!passed)await page.screenshot({path:join(dir,'FAILED.png')}).catch(()=>{});await context.close();
    }
  }
} finally {
  await browser.close();const passed=!baseline&&results.length===4&&results.every(result=>result.passed);
  await writeFile(join(output,'report.json'),JSON.stringify({url,engine,baselineOnly:baseline,baselineDefectReproduced:baseline&&results.every(result=>result.passed),passed,results,physicalIPadVerified:false},null,2));
  console.log(JSON.stringify({output,baselineOnly:baseline,passed,results}));
  if(!baseline&&!passed)process.exitCode=1;
}
