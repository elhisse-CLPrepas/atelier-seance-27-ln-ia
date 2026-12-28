import { spawn } from 'node:child_process';
import { mkdtemp, readFile, writeFile, mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
const root=process.cwd(), out=resolve(root,'docs/controle-phase6-automne-2026-12-28/recette-v3');
const profile=await mkdtemp(join(tmpdir(),'s27-phase6-chrome-'));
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

 const checks=[];
 const check=(name,ok,detail={})=>{checks.push({name,pass:Boolean(ok),...detail});if(!name.startsWith('ressource-'))console.log(JSON.stringify({name,pass:Boolean(ok)}));if(!ok)throw new Error(name);};
 const shot=async name=>{const s=await call('Page.captureScreenshot',{format:'png',fromSurface:true,captureBeyondViewport:false});await writeFile(join(out,name+'.png'),Buffer.from(s.data,'base64'),{flag:'wx'});};
 const key=async(key,code=key,windowsVirtualKeyCode=0)=>{await call('Input.dispatchKeyEvent',{type:'keyDown',key,code,windowsVirtualKeyCode});await call('Input.dispatchKeyEvent',{type:'keyUp',key,code,windowsVirtualKeyCode});};
 const navigate=async url=>{await call('Page.navigate',{url});for(let i=0;i<200;i++){if(await evaluate("document.readyState==='complete' && Boolean(document.querySelector('h1'))"))break;await pause(100);}await evaluate('document.fonts.ready.then(()=>true)');await evaluate("Promise.all([...document.images].filter(i=>i.loading!=='lazy').map(i=>i.decode().catch(()=>false)))");};
 try {
  for(const [width,height] of [[1440,900],[1024,768],[768,1024],[360,800],[1600,900]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
   await navigate('http://127.0.0.1:8277/');
   const state=await evaluate("({h1:document.querySelectorAll('h1').length,rubrics:document.querySelectorAll('main [data-rubric]').length,blocks:document.querySelectorAll('[data-pitch-block]').length,questions:document.querySelectorAll('main .question').length,overflow:document.documentElement.scrollWidth>innerWidth+1,timer:!!document.querySelector('#timer-workshop output'),logo:document.querySelector('.logo').naturalWidth>0})");
   check('contenu-'+width,state.h1===1&&state.rubrics===11&&state.blocks===6&&state.questions===4&&!state.overflow&&state.timer&&state.logo,state);
   if([1440,360].includes(width))await shot('atelier-'+width);
   await evaluate("document.querySelector('[data-present=\"pitch\"]').click()");
   check('pitch-mobile-et-projection-'+width,await evaluate("document.querySelector('.presentation').open && document.querySelector('.presentation').scrollWidth<=document.querySelector('.presentation').clientWidth+1"));
   if(width===360)await shot('pitch-360');
   await key('Escape','Escape',27);
  }
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  await navigate('http://127.0.0.1:8277/');
  await evaluate("document.querySelector('[data-rubric-link=\"accueil\"]').focus()");
  await key('Tab','Tab',9);
  const focus=await evaluate("({href:document.activeElement.getAttribute('href'),visible:document.activeElement.matches(':focus-visible'),outline:getComputedStyle(document.activeElement).outlineStyle})");
  check('navigation-clavier-focus',focus.href==='#livrables'&&focus.visible&&focus.outline!=='none',focus);
  await evaluate("document.querySelector('[data-rubric-link=\"methode\"]').click()");
  await pause(900);
  check('navigation-active',await evaluate("document.querySelector('[aria-current=\"location\"]').getAttribute('href')==='#methode'"));
  await evaluate("document.querySelector('[data-present=\"atelier\"]').click()");
  check('presentation-conserve-contexte',await evaluate("document.querySelector('.present-counter').textContent.includes('4/11')"));
  await key('Home','Home',36);
  for(let i=0;i<11;i++){
   check('atelier-ecran-'+(i+1),await evaluate("document.querySelector('.present-counter').textContent.includes('"+(i+1)+"/11')"));
   if(i===0)await shot('atelier-presentation');
   if(i<10)await key('ArrowRight','ArrowRight',39);
  }
  await key('Escape','Escape',27);
  check('sortie-focus',await evaluate("!document.querySelector('.presentation').open && document.activeElement.dataset.present==='atelier'"));
  await evaluate("document.querySelector('[data-present=\"pitch\"]').click()");
  for(let i=0;i<9;i++){
   check('pitch-ecran-'+(i+1),await evaluate("document.querySelector('.present-counter').textContent.includes('"+(i+1)+"/9')"));
   if([0,4,7].includes(i))await shot('pitch-ecran-'+(i+1));
   if(i<8)await key('ArrowRight','ArrowRight',39);
  }
  await key('Escape','Escape',27);
  await evaluate("document.getElementById('demonstration').scrollIntoView({behavior:'instant'})");await pause(200);await shot('preuve-p07');
  await evaluate("document.querySelector('[data-document=\"cas-formateur/secours/preuves/correction-palette.diff\"]').click()");
  for(let i=0;i<200;i++){if(await evaluate("!document.querySelector('#reader-content').textContent.includes('Chargement')"))break;await pause(100);}
  const readerState=await evaluate("({open:document.querySelector('.reader').open,text:document.querySelector('#reader-content').textContent.slice(0,300),hasAfter:document.querySelector('#reader-content').textContent.includes('#f7f5ef')})");check('lecteur-preuve',readerState.open&&readerState.hasAfter,readerState);
  await shot('lecteur-diff');await key('Escape','Escape',27);
  await evaluate("document.getElementById('atelier').scrollIntoView({behavior:'instant'});document.querySelector('#timer-workshop [data-clock=\"toggle\"]').click()");
  await pause(1200);
  await evaluate("document.querySelector('#timer-workshop [data-clock=\"lap\"]').click();document.querySelector('#timer-workshop [data-clock=\"toggle\"]').click()");
  const paused=await evaluate("document.querySelector('#timer-workshop output').textContent");
  await pause(1100);
  check('chrono-pause-reelle',paused!=='00:00'&&paused===await evaluate("document.querySelector('#timer-workshop output').textContent"),{temps_logiciel_test:paused,est_repetition_humaine:false});
  await evaluate("document.querySelector('#atelier-clock-type').value='demo';document.querySelector('#atelier-clock-type').dispatchEvent(new Event('change'))");
  check('chrono-compteurs-separes',await evaluate("document.querySelector('#timer-workshop output').textContent==='00:00'"));
  await evaluate("document.querySelector('#atelier-clock-type').value='pitch';document.querySelector('#atelier-clock-type').dispatchEvent(new Event('change'))");
  check('chrono-retour-mesure',paused===await evaluate("document.querySelector('#timer-workshop output').textContent"));
  await evaluate("document.querySelector('#correction').value='TEST LOGICIEL — mesure fictive de recette, pas une repetition humaine';document.querySelector('#journal-form').requestSubmit()");
  check('journal-ajout',await evaluate("document.querySelectorAll('#journal-entries li').length===1 && !document.querySelector('#export-journal').disabled"));
  await evaluate("window.__exportTest=null;const click=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.download==='journal-repetitions-s27.md'){fetch(this.href).then(r=>r.text()).then(t=>window.__exportTest=t);}else click.call(this)};document.querySelector('#export-journal').click()");
  for(let i=0;i<100;i++){if(await evaluate("Boolean(window.__exportTest)"))break;await pause(100);}
  check('journal-export',await evaluate("window.__exportTest?.includes('TEST LOGICIEL') && window.__exportTest?.includes('Étapes')"));
  await evaluate("document.querySelector('#timer-workshop [data-clock=\"reset\"]').click()");
  check('chrono-remise-zero',await evaluate("document.querySelector('#timer-workshop output').textContent==='00:00'"));
  await navigate('http://127.0.0.1:8277/');
  check('absence-persistance',await evaluate("document.querySelectorAll('#journal-entries li').length===0 && document.querySelector('#timer-workshop output').textContent==='00:00' && localStorage.length===0 && sessionStorage.length===0"));
  await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  check('mouvement-reduit',await evaluate("getComputedStyle(document.documentElement).scrollBehavior==='auto'"));
  const urls=await evaluate("[...new Set([...document.querySelectorAll('main a[href],main [data-document]')].map(n=>n.dataset.document||n.getAttribute('href')).filter(u=>u&&!u.startsWith('#')&&!/^[a-z]+:/i.test(u)))]");
  for(const path of urls){const response=await fetch('http://127.0.0.1:8277/'+path);check('ressource-'+path,response.ok,{status:response.status});}
  await navigate('http://127.0.0.1:8277/cas-formateur/secours/production-s25/index.html#livrables');
  check('production-reelle-s25',await evaluate("Boolean(document.getElementById('livrables'))"));await shot('production-s25');
  await call('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:-1,uploadThroughput:-1});
  await navigate(pathToFileURL(resolve(root,'edition-automne-s27/phase6/dist/cas-formateur/secours/index.html')).href);
  check('secours-fichier-hors-ligne',await evaluate("document.body.innerText.includes('#f7f5ef') && document.body.innerText.includes('#06111f')"));await shot('secours-hors-ligne');
  await call('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});
  check('console-sans-erreur',errors.length===0,{errors});check('http-sans-erreur',httpErrors.length===0,{httpErrors});
  const external=[...new Set(requests.filter(u=>/^https?:/.test(u)&&!u.startsWith('http://127.0.0.1:8277/')).map(u=>new URL(u).origin))];
  check('aucun-appel-externe',external.length===0,{external});
  await writeFile(join(out,'recette-integration.json'),JSON.stringify({date:'2026-12-28',pass:true,checks,limite:'Recette logicielle, ne remplace ni la revue humaine du fond ni les repetitions.'},null,2),{flag:'wx'});
  console.log(JSON.stringify({pass:true,checks:checks.length}));
 }catch(error){
  await writeFile(join(out,'recette-integration-echec.json'),JSON.stringify({pass:false,error:error.message,checks,errors,httpErrors},null,2),{flag:'wx'});
  console.log(JSON.stringify({pass:false,error:error.message}));process.exitCode=1;
 }
 await call('Browser.close');
}finally{if(socket)socket.close();if(chrome.exitCode===null)chrome.kill();}
