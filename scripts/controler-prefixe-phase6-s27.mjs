import { spawn } from 'node:child_process';
import { mkdtemp, readFile, writeFile, mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
const root=process.cwd(), out=resolve(root,'docs/controle-phase6-automne-2026-12-28');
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

 await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
 await call('Page.navigate',{url:'http://127.0.0.1:8278/dist/'});
 for(let i=0;i<200;i++){if(await evaluate("document.readyState==='complete' && Boolean(document.querySelector('#timer-workshop output'))"))break;await pause(100);}
 await evaluate('document.fonts.ready.then(()=>true)');
 await evaluate("Promise.all([...document.images].filter(i=>i.loading!=='lazy').map(i=>i.decode().catch(()=>false)))");
 const state=await evaluate("({rubriques:document.querySelectorAll('main [data-rubric]').length,logo:document.querySelector('.logo').naturalWidth>0,overflow:document.documentElement.scrollWidth>innerWidth+1})");
 await evaluate("document.querySelector('[data-document=\"cas-formateur/secours/preuves/P07.md\"]').click()");
 for(let i=0;i<200;i++){if(await evaluate("!document.querySelector('#reader-content').textContent.includes('Chargement')"))break;await pause(100);}
 state.lecteur=await evaluate("document.querySelector('.reader').open&&document.querySelector('#reader-content').textContent.includes('P07')");
 await evaluate("document.querySelector('#reader-close').click()");
 await evaluate("window.dispatchEvent(new Event('beforeprint'))");
 state.detailsImpression=await evaluate("[...document.querySelectorAll('main details')].every(n=>n.open)");
 await call('Emulation.setEmulatedMedia',{media:'print'});
 state.rubriquesImpression=await evaluate("[...document.querySelectorAll('main [data-rubric]')].filter(n=>getComputedStyle(n).display!=='none').length");
 await call('Emulation.setEmulatedMedia',{media:''});
 await evaluate("window.dispatchEvent(new Event('afterprint'))");
 state.retourDetails=await evaluate("[...document.querySelectorAll('main details')].every(n=>!n.open)");
 state.console=errors;state.http=httpErrors;
 const pass=state.rubriques===11&&state.logo&&!state.overflow&&state.lecteur&&state.detailsImpression&&state.rubriquesImpression===11&&state.retourDetails&&!errors.length&&!httpErrors.length;
 await writeFile(join(out,'controle-prefixe-et-impression.json'),JSON.stringify({date:'2026-12-28',pass,state,limite:'Test local sous /dist/, pas une publication GitHub Pages ni une validation du guide PDF.'},null,2),{flag:'wx'});
 console.log(JSON.stringify({pass,state}));if(!pass)process.exitCode=1;
 await call('Browser.close');
}finally{if(socket)socket.close();if(chrome.exitCode===null)chrome.kill();}
