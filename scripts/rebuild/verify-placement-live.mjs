import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium, webkit } from '../../.rebuild.local/tooling/node_modules/playwright/index.mjs';
import { resolveBrowserPaths } from './source-paths.mjs';

const paths=resolveBrowserPaths(),engine=process.argv[2]??'chromium',url=process.argv[3]??'https://mikanzui.github.io/LinkageStudio/';
assert(['chromium','webkit'].includes(engine));
const target=new URL(url);assert(target.href==='https://mikanzui.github.io/LinkageStudio/'||target.protocol==='http:'&&['localhost','127.0.0.1'].includes(target.hostname)&&target.pathname==='/LinkageStudio/');
const pkg=JSON.parse(await readFile(join(paths.candidate,'package.json'),'utf8'));
const parent=join(paths.local,'evidence','v'+pkg.version);await mkdir(parent,{recursive:true});const output=await mkdtemp(join(parent,engine+'-placement-'));
const browser=engine==='webkit'?await webkit.launch():await chromium.launch(process.argv.includes('--bundled-chromium')?{}:{channel:'chrome'});
const results=[],qualifications=[];
const key='slinker:tool-help:v1';
const fixture={version:'0.12.3',projectName:'Placement QA',joints:Object.fromEntries([
 ['a',100,200],['b',300,200],['p',500,250],['c',650,250],['d',500,400]
].map(([id,x,y])=>[id,{id,type:'revolute',position:{x,y},connectedLinkIds:[]} ])),
 links:{ab:{id:'ab',jointIds:['a','b'],restLength:200,mass:1},pc:{id:'pc',jointIds:['p','c'],restLength:150,mass:1},pd:{id:'pd',jointIds:['p','d'],restLength:150,mass:1}},
 bodies:{base:{id:'base',name:'Base',color:'#e53935',jointIds:[]},arm:{id:'arm',name:'Arm',color:'#4caf50',jointIds:['a','b']},first:{id:'first',name:'First leg',color:'#ff9800',jointIds:['p','c']},second:{id:'second',name:'Second leg',color:'#03a9f4',jointIds:['p','d']}},baseBodyId:'base',outlines:{},springs:{},forceSensors:{},viewPreferences:{camera:{zoom:1,pan:{x:0,y:0}},gridLevel:'off'}};
const graph=d=>Object.fromEntries(['joints','links','bodies','baseBodyId','outlines','springs','forceSensors','images','sliders','colliders','tracers'].map(k=>[k,d[k]??{}]));
try {
 for(const profile of [{id:'desktop',width:1440,height:1000,touch:false},{id:'tablet',width:1024,height:1366,touch:true},{id:'ipad-portrait',width:834,height:1194,touch:true},{id:'split',width:512,height:440,touch:true}]) {
  const dir=join(output,profile.id);await mkdir(dir);
  const context=await browser.newContext({viewport:{width:profile.width,height:profile.height},hasTouch:profile.touch,isMobile:profile.touch,acceptDownloads:true,serviceWorkers:'allow'});
  await context.addInitScript(()=>Object.defineProperty(window,'showSaveFilePicker',{value:undefined,configurable:true}));
  const page=await context.newPage(),errors=[],checks=[];page.setDefaultTimeout(12000);
  page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  page.on('dialog',d=>d.accept(d.type()==='prompt'?'Placement QA':undefined));
  const button=name=>page.getByRole('button',{name,exact:true}),activate=locator=>profile.touch?locator.tap():locator.click();
  const surface=page.locator('canvas[aria-label="Mechanism canvas"]');let sequence=0;
  const zoom=profile.id==='split'?.3:1;
  async function collapse(){
   if(profile.touch){await page.locator('.toolbar-collapsed').waitFor();await page.locator('.panel-collapsed').waitFor();}
   else for(const name of ['Collapse toolbar','Collapse panel'])if(await button(name).count())await activate(button(name));
  }
  async function open(){
   const name='placement-'+profile.id+'-'+(++sequence)+'.slinker',choosing=page.waitForEvent('filechooser');await activate(button('Open'));
   const dirty=page.getByRole('dialog',{name:'Unsaved Changes',exact:true});if(await dirty.isVisible())await activate(dirty.getByRole('button',{name:'Discard and open',exact:true}));
   await(await choosing).setFiles({name,mimeType:'application/json',buffer:Buffer.from(JSON.stringify({...fixture,viewPreferences:{...fixture.viewPreferences,camera:{zoom,pan:{x:0,y:0}}}}))});
   await page.getByText('Opened '+name+'.',{exact:true}).waitFor();
  }
  async function point(x,y){await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));const r=await surface.boundingBox();return {x:r.x+x*zoom,y:r.y+y*zoom};}
  async function tap(x,y){const p=await point(x,y);assert.equal(await page.evaluate(p=>document.elementFromPoint(p.x,p.y)?.tagName,p),'CANVAS','Placement target is not obscured');if(profile.touch)await page.touchscreen.tap(p.x,p.y);else await page.mouse.click(p.x,p.y);}
  async function save(name){const waiting=page.waitForEvent('download');await activate(button('Save'));const download=await waiting,bytes=await readFile(await download.path());await writeFile(join(dir,name+'.slinker'),bytes);return JSON.parse(bytes.toString());}
  async function stage(text){const match=text.match(/^(\d)(.+)$/),current=page.locator('.placement-steps [aria-current="step"]');assert.equal(await current.locator('span').first().innerText(),match[1]);assert.equal(await current.locator('span').last().innerText(),match[2]);}
  async function dark(name){await activate(button(name));const colors=await page.locator('.geometry-options').evaluate(el=>({background:getComputedStyle(el).backgroundColor,color:getComputedStyle(el).color}));assert.equal(colors.background,'rgb(37, 37, 37)');assert.equal(colors.color,'rgb(221, 221, 221)');}
  let passed=false;
  try {
   assert.equal((await page.goto(url)).status(),200);await surface.waitFor();await page.locator('.splash-screen').waitFor({state:'detached'});await collapse();
   assert.equal(await page.title(),'Slinker v'+pkg.version);assert.equal(await page.evaluate(()=>typeof globalThis.__LINKAGE_G0_READ__),'undefined');
   await open();const before=await save('baseline');
   for(const name of ['Linear spring','Damper','Torsion spring','Force sensor'])await dark(name);
   checks.push('All four placement strips and native fields share the dark editor theme');
   await dark('Linear spring');await stage('1Attachment A');await tap(100,200);await stage('2Attachment B');
   const p=await point(370,320);await page.mouse.move(p.x,p.y);await page.screenshot({path:join(dir,'spring-preview.png')});
   await activate(button('Tool help'));const guide=page.getByRole('complementary',{name:'Tool guidance'});await guide.waitFor();
   assert.equal(await guide.getAttribute('data-topic'),'spring');
   const bounds=await guide.boundingBox(),area=await surface.boundingBox();assert(bounds.x>=area.x&&bounds.y>=area.y&&bounds.x+bounds.width<=area.x+area.width+1&&bounds.y+bounds.height<=area.y+area.height+1,'Help remains inside the canvas');
   if(profile.touch){const targets=await guide.getByRole('button').evaluateAll(buttons=>buttons.map(el=>({width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height})));assert(targets.every(t=>t.width>=44&&t.height>=44));}
   await page.screenshot({path:join(dir,'tool-guidance-open.png')});
   await page.keyboard.press('Escape');await stage('2Attachment B');assert.equal(await page.evaluate(key=>localStorage.getItem(key),key),null,'Temporary keyboard dismissal does not persist');
   await activate(button('Tool help'));await guide.waitFor();
   await activate(guide.getByRole('checkbox',{name:'Do not show this tool tip again',exact:true}));await activate(guide.getByRole('button',{name:'Dismiss tool tip',exact:true}));
   await stage('2Attachment B');await tap(300,200);
   const placed=await save('spring-after-guidance');const springs=Object.values(placed.springs);assert.equal(springs.length,1);assert.deepEqual(springs[0].anchorA,{type:'joint',jointId:'a'});assert.deepEqual(springs[0].anchorB,{type:'joint',jointId:'b'});
   for(const [key,value] of Object.entries({stiffness:1200,damping:10,restLength:50,prestressDelta:0}))assert.equal(springs[0][key],value,'New linear Playground preset '+key);
   assert.deepEqual(placed.forceSensors,before.forceSensors);assert.equal(placed.writerVersion,pkg.version);
   await activate(button('Undo'));assert.deepEqual(graph(await save('spring-undo')),graph(before));await activate(button('Redo'));assert.deepEqual(graph(await save('spring-redo')),graph(placed));
   checks.push('Help dismissal preserves the partial attachment; one native spring placement, exact undo/redo and unchanged mechanics');
   // Flush a real draft before reload so recovery is deterministic, not a race
   // against its debounce. Close it natively without deleting persisted data.
   const recovery=page.getByRole('dialog',{name:'Recovery Drafts',exact:true});
   await activate(button('Recovery'));await recovery.waitFor();
   await page.waitForFunction(()=>document.querySelector('dialog[aria-labelledby="recovery-title"][open]')?.getAttribute('aria-busy')==='false');
   const draftIds=await recovery.locator('[data-recovery-id]').evaluateAll(rows=>rows.map(row=>row.getAttribute('data-recovery-id')));assert(draftIds.length>0);
   await activate(recovery.getByRole('button',{name:'Later',exact:true}));
   await page.reload();await surface.waitFor();await page.locator('.splash-screen').waitFor({state:'detached'});await recovery.waitFor();
   const reloadedIds=await recovery.locator('[data-recovery-id]').evaluateAll(rows=>rows.map(row=>row.getAttribute('data-recovery-id')));assert(draftIds.every(id=>reloadedIds.includes(id)),'Help reload preserves every recovery draft');
   await activate(recovery.getByRole('button',{name:'Later',exact:true}));await collapse();await activate(button('Linear spring'));
   assert.equal(await page.getByRole('complementary',{name:'Tool guidance'}).count(),0,'Permanent topic dismissal survives reload');
   await activate(button('Damper'));if(profile.id!=='split')assert.equal(await page.getByRole('complementary',{name:'Tool guidance'}).getAttribute('data-topic'),'damper');
   await activate(button('Tool help'));await activate(page.getByRole('button',{name:'Restore all tool tips',exact:true}));assert.equal(await page.evaluate(key=>localStorage.getItem(key),key),null);
   await activate(button('Dismiss tool tip'));checks.push('Per-topic permanent dismissal, fresh reload, another topic and restore work without project writes');
   await open();const sensorBefore=await save('sensor-baseline');await dark('Force sensor');await tap(350,350);
   assert.deepEqual(graph(await save('invalid-sensor-target')),graph(sensorBefore));
   const midpoint=await point(200,200);await page.mouse.move(midpoint.x,midpoint.y);await page.screenshot({path:join(dir,'sensor-preview.png')});
   await tap(200,200);const sensor=await save('sensor-placed');assert.equal(Object.keys(sensor.forceSensors).length,1);assert.equal(Object.values(sensor.forceSensors)[0].linkId,'ab');
   await tap(200,200);assert.deepEqual(graph(await save('sensor-no-duplicate')),graph(sensor));
   await activate(button('Sensor properties'));await page.getByLabel('Sensor name',{exact:true}).waitFor();await activate(button('Collapse panel'));
   await activate(button('Finish sensor placement'));assert.equal(await button('Select').getAttribute('aria-pressed'),'true');
   await activate(button('Undo'));assert.deepEqual(graph(await save('sensor-undo')),graph(sensorBefore));
   checks.push('Force gauge highlights and instruments a link; empty space is a no-op; repeat selection does not duplicate; one undo restores');
   await dark('Torsion spring');await tap(100,200);await stage('1Shared pivot');await tap(500,250);await stage('2First link');await tap(575,250);await stage('3Second link');
   await activate(button('Previous placement step'));await stage('2First link');await tap(575,250);await stage('3Second link');
   await tap(575,250);await stage('3Second link');await activate(button('Cancel spring placement'));assert.deepEqual(graph(await save('cancelled-torsion')),graph(sensorBefore));
   await tap(500,250);await tap(575,250);await tap(500,325);const torsion=await save('torsion-placed');assert.equal(Object.values(torsion.springs)[0].kind,'torsional');
   for(const [key,value] of Object.entries({stiffness:8000,damping:3000,restLength:0.5,prestressDelta:0}))assert.equal(Object.values(torsion.springs)[0][key],value,'New torsion Playground preset '+key);
   await activate(button('Spring properties'));await page.getByLabel('Spring name',{exact:true}).waitFor();await activate(button('Collapse panel'));
   await activate(button('Finish placement'));assert.equal(await button('Select').getAttribute('aria-pressed'),'true');assert.deepEqual(graph(await save('finished-placement')),graph(torsion));
   checks.push('Torsion shared-pivot validation, visible three-step order, Back, repeated-leg rejection and cancellation preserve history');
   await page.screenshot({path:join(dir,'placement-complete.png')});assert.deepEqual(errors,[]);passed=true;
  } finally {results.push({profile,passed,checks,errors});await writeFile(join(dir,'report.json'),JSON.stringify(results.at(-1),null,2));await context.close();}
 }
 for(const blocked of [false,true]) {
  const context=await browser.newContext({viewport:{width:1440,height:1000},acceptDownloads:true});
  await context.addInitScript(({key,blocked})=>{
   Object.defineProperty(window,'showSaveFilePicker',{value:undefined,configurable:true});
   localStorage.setItem('slinker:qa-unrelated','keep');
   if(!blocked)localStorage.setItem(key,'{broken');
   else for(const name of ['getItem','setItem','removeItem']){const original=Storage.prototype[name];Storage.prototype[name]=function(...args){if(args[0]===key)throw new DOMException('Blocked test preference','SecurityError');return Reflect.apply(original,this,args);};}
  },{key,blocked});
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept(d.type()==='prompt'?'Preference QA':undefined));
  try {
   await page.goto(url);await page.locator('.splash-screen').waitFor({state:'detached'});
   await page.getByRole('button',{name:'Linear spring',exact:true}).click();
   const guide=page.getByRole('complementary',{name:'Tool guidance'});await guide.waitFor();
   await guide.getByRole('checkbox',{name:'Do not show this tool tip again',exact:true}).check();await guide.getByRole('button',{name:'Dismiss tool tip',exact:true}).click();
   if(blocked)await page.getByText('Tip hidden for this session. Browser storage is unavailable.',{exact:true}).waitFor();
   const surface=await page.locator('canvas[aria-label="Mechanism canvas"]').boundingBox();
   await page.mouse.click(surface.x+200,surface.y+250);await page.mouse.click(surface.x+350,surface.y+250);
   const downloading=page.waitForEvent('download');await page.getByRole('button',{name:'Save',exact:true}).click();
   const bytes=await readFile(await(await downloading).path()),design=JSON.parse(bytes.toString());assert.equal(Object.keys(design.springs).length,1);
   assert.equal(await page.evaluate(()=>localStorage.getItem('slinker:qa-unrelated')),'keep');assert.deepEqual(errors,[]);
   qualifications.push({name:blocked?'Blocked preference storage retains editing and reports session-only dismissal':'Malformed preference storage mounts safely',passed:true});
  } finally {await context.close();}
 }
} finally {await browser.close();const passed=results.length===4&&results.every(r=>r.passed)&&qualifications.length===2&&qualifications.every(r=>r.passed);await writeFile(join(output,'report.json'),JSON.stringify({url,engine,browser:browser.version(),passed,results,qualifications,physicalIPadVerified:false,input:'Native UI taps/mouse, not physical iPad evidence'},null,2));console.log(JSON.stringify({output,passed,results,qualifications}));}
