import { spawn } from 'node:child_process';
import { mkdtemp, readFile, writeFile, mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
const root=process.cwd(), out=resolve(root,'docs/controle-phase5-automne-2026-12-28/apres-expurgation');
const profile=await mkdtemp(join(tmpdir(),'s27-phase5-chrome-'));
const chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',[
 '--headless=new','--no-first-run','--no-default-browser-check','--disable-background-networking',
 '--remote-debugging-address=127.0.0.1','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'
],{windowsHide:true,stdio:'ignore'});
const pause=ms=>new Promise(r=>setTimeout(r,ms));
let socket;
try{
 let port;
 for(let i=0;i<100;i++){try{port=Number((await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0]);break;}catch{await pause(200);}}
 if(!port)throw new Error('Chrome indisponible');
 const tabs=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();
 socket=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
 await new Promise((ok,fail)=>{socket.addEventListener('open',ok,{once:true});socket.addEventListener('error',fail,{once:true});});
 let id=0;const pending=new Map();let requests=[],errors=[],httpErrors=[];
 socket.addEventListener('message',event=>{
  const d=JSON.parse(event.data);
  if(d.id&&pending.has(d.id)){const p=pending.get(d.id);pending.delete(d.id);clearTimeout(p.timer);d.error?p.fail(new Error(d.error.message)):p.ok(d.result);}
  if(d.method==='Network.requestWillBeSent')requests.push(d.params.request.url);
  if(d.method==='Runtime.exceptionThrown')errors.push(d.params.exceptionDetails.text);
  if(d.method==='Network.responseReceived'&&d.params.response.status>=400)httpErrors.push({url:d.params.response.url,status:d.params.response.status});
 });
 const call=(method,params={})=>new Promise((ok,fail)=>{const n=++id;const timer=setTimeout(()=>{pending.delete(n);fail(new Error('Delai '+method));},15000);pending.set(n,{ok,fail,timer});socket.send(JSON.stringify({id:n,method,params}));});
 const evaluate=async expression=>(await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result.value;
 await call('Page.enable');await call('Runtime.enable');await call('Network.enable');
 const expected=['accueil','livrables','prerequis','methode','demonstration','atelier','prompt-maitre','controle','exemple','preparation-s28','ressources'];
 const results=[];
 const cases=[
  {name:'atelier-1440',url:'http://127.0.0.1:8275/',width:1440,height:900,kind:'atelier'},
  {name:'atelier-1024',url:'http://127.0.0.1:8275/',width:1024,height:768,kind:'atelier'},
  {name:'atelier-768',url:'http://127.0.0.1:8275/',width:768,height:1024,kind:'atelier'},
  {name:'atelier-360',url:'http://127.0.0.1:8275/',width:360,height:800,kind:'atelier'},
  {name:'atelier-projection-16-9',url:'http://127.0.0.1:8275/',width:1600,height:900,kind:'atelier'},
  {name:'demonstration-1440',url:'http://127.0.0.1:8276/',width:1440,height:900,kind:'demo'},
  {name:'demonstration-360',url:'http://127.0.0.1:8276/',width:360,height:800,kind:'demo'},
  {name:'s25-autonome',url:'http://127.0.0.1:8276/secours/production-s25/index.html',width:1440,height:900,kind:'s25'},
  {name:'secours-autonome-hors-ligne',url:pathToFileURL(resolve(root,'demonstration-pitch-s27-autonome/secours/index.html')).href,width:1440,height:900,kind:'secours',offline:true}
 ];
 for(const c of cases){
  requests=[];errors=[];httpErrors=[];
  await call('Network.emulateNetworkConditions',{offline:Boolean(c.offline),latency:0,downloadThroughput:-1,uploadThroughput:-1});
  await call('Emulation.setDeviceMetricsOverride',{width:c.width,height:c.height,deviceScaleFactor:1,mobile:false});
  await call('Page.navigate',{url:c.url});
  let ready=false;
  for(let i=0;i<100;i++){
   const condition=c.kind==='atelier'?"document.querySelectorAll('[data-rubric]').length===11":c.kind==='s25'?"Boolean(document.getElementById('livrables'))":"Boolean(document.querySelector('h1'))";
   if(await evaluate("document.readyState==='complete' && "+condition)){ready=true;break;}await pause(100);
  }
  if(!ready)throw new Error('Page non prete '+c.name);
  await evaluate('document.fonts.ready.then(()=>true)');await pause(250);
  if(c.kind==='s25')await evaluate("document.getElementById('livrables').scrollIntoView({behavior:'instant'})");
  if(c.kind==='secours')await evaluate("document.getElementById('correction').scrollIntoView({behavior:'instant'})");
  const state=await evaluate("({title:document.title,h1:document.querySelectorAll('h1').length,overflow:document.documentElement.scrollWidth>innerWidth+1,width:innerWidth,headings:[...document.querySelectorAll('h1,h2')].map(n=>n.tagName),rubrics:[...document.querySelectorAll('[data-rubric]')].map(n=>({id:n.id,label:n.dataset.label})),logo:[...document.images].filter(n=>n.alt.includes('LN-IA')).every(n=>n.complete&&n.naturalWidth>0),bodyBackground:getComputedStyle(document.body).backgroundColor})");
  if(c.kind==='atelier'){
   state.rubricsCorrect=JSON.stringify(state.rubrics.map(r=>r.id))===JSON.stringify(expected);
   await evaluate("document.querySelector('[data-rubric-link=\"accueil\"]').focus()");
   await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
   await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
   state.keyboard=await evaluate("({href:document.activeElement.getAttribute('href'),focusVisible:document.activeElement.matches(':focus-visible'),outline:getComputedStyle(document.activeElement).outlineStyle})");
   await evaluate("document.querySelector('[data-rubric-link=\"methode\"]').click()");
   await pause(800);
   state.activeAfterNavigation=await evaluate("document.querySelector('[aria-current=\"location\"]')?.getAttribute('href')");
   await evaluate("window.scrollTo({top:0,behavior:'instant'});document.activeElement.blur()");
   await pause(150);
  }
  if(['atelier-1440','atelier-360','demonstration-1440','demonstration-360','s25-autonome','secours-autonome-hors-ligne'].includes(c.name)){
   const shot=await call('Page.captureScreenshot',{format:'png',fromSurface:true,captureBeyondViewport:false});
   await writeFile(join(out,c.name+'.png'),Buffer.from(shot.data,'base64'),{flag:'wx'});
  }
  const external=[...new Set(requests.filter(u=>/^https?:/.test(u)&&!u.startsWith('http://127.0.0.1:8275/')&&!u.startsWith('http://127.0.0.1:8276/')).map(u=>new URL(u).origin))];
  const result={name:c.name,viewport:[c.width,c.height],state,offline:Boolean(c.offline),externalOrigins:external,javascriptErrors:[...errors],httpErrors:[...httpErrors]};
  results.push(result);console.log(JSON.stringify({name:c.name,overflow:state.overflow,h1:state.h1,rubrics:state.rubrics.length,errors:errors.length,httpErrors:httpErrors.length}));
 }
 await call('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});
 await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 await call('Page.navigate',{url:'http://127.0.0.1:8275/'});
 await pause(700);
 const reducedMotion=await evaluate("({requested:matchMedia('(prefers-reduced-motion: reduce)').matches,scrollBehavior:getComputedStyle(document.documentElement).scrollBehavior})");
 const pass=results.every(r=>r.state.h1===1&&!r.state.overflow&&!r.javascriptErrors.length&&!r.httpErrors.length&&!r.externalOrigins.length&&(r.state.rubricsCorrect===undefined||r.state.rubricsCorrect))&&reducedMotion.scrollBehavior==='auto';
 await writeFile(join(out,'recette-socle-et-autonomie.json'),JSON.stringify({date:'2026-12-28',portee:'Socle de phase5 et extraction du secours existant ; pas une recette du contenu complet phase6',pass,results,reducedMotion},null,2)+'\n',{flag:'wx'});
 await call('Browser.close');
 if(!pass)process.exitCode=1;
}finally{if(socket)socket.close();if(chrome.exitCode===null)chrome.kill();}
