import { spawn } from 'node:child_process';
import { mkdtemp, readFile, writeFile, mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';
const root=process.cwd(),out=resolve(root,'docs/controle-phase8-automne-2026-12-28/public-demo-visuel');
await mkdir(out,{recursive:true});
const profile=await mkdtemp(join(tmpdir(),'s27-public-demo-'));
const chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--no-first-run','--no-default-browser-check','--disable-background-networking','--remote-debugging-address=127.0.0.1','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{windowsHide:true,stdio:'ignore'});
const pause=ms=>new Promise(r=>setTimeout(r,ms));
let socket,call,errors=[],httpErrors=[],failedRequests=[],consoleErrors=[],results=[],requests=[];
try{
 let port;
 for(let i=0;i<100;i++){try{port=Number((await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0]);break;}catch{await pause(200);}}
 if(!port)throw new Error('Chrome unavailable');
 const tabs=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();
 socket=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
 await new Promise((ok,fail)=>{socket.addEventListener('open',ok,{once:true});socket.addEventListener('error',fail,{once:true});});
 let id=0;const pending=new Map();
 socket.addEventListener('message',event=>{
  const d=JSON.parse(event.data);
  if(d.id&&pending.has(d.id)){const p=pending.get(d.id);pending.delete(d.id);clearTimeout(p.timer);d.error?p.fail(new Error(d.error.message)):p.ok(d.result);}
  if(d.method==='Network.requestWillBeSent')requests.push(d.params.request.url);
  if(d.method==='Runtime.exceptionThrown')errors.push(d.params.exceptionDetails.text);
  if(d.method==='Runtime.consoleAPICalled'&&d.params.type==='error')consoleErrors.push(d.params.args.map(a=>a.value||a.description||a.type).join(' '));
  if(d.method==='Network.responseReceived'&&d.params.response.status>=400)httpErrors.push({url:d.params.response.url,status:d.params.response.status});
  if(d.method==='Network.loadingFailed')failedRequests.push({error:d.params.errorText,type:d.params.type,canceled:d.params.canceled});
 });
 call=(method,params={})=>new Promise((ok,fail)=>{const n=++id;const timer=setTimeout(()=>{pending.delete(n);fail(new Error('Timeout '+method));},20000);pending.set(n,{ok,fail,timer});socket.send(JSON.stringify({id:n,method,params}));});
 const evaluate=async expression=>(await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result.value;
 await call('Page.enable');await call('Runtime.enable');await call('Network.enable');
 const base='https://elhisse-clprepas.github.io/demonstration-pitch-s27-ln-ia/';
 const pages=[['accueil',''],['secours-p07','secours/index.html#correction'],['production-s25','secours/production-s25/index.html#livrables']];
 for(const width of [1440,360]){
  await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
  for(const [name,path] of pages){
   const url=base+path;
   await call('Page.navigate',{url});
   let loaded=false;
   for(let i=0;i<120;i++){loaded=await evaluate("location.href==="+JSON.stringify(url)+" && document.readyState==='complete' && !!document.querySelector('h1')");if(loaded)break;await pause(250);}
   if(!loaded)throw new Error('Page did not complete: '+name+' '+width);
   await evaluate("document.fonts.ready.then(()=>true)");
   await evaluate("Promise.all([...document.images].filter(i=>i.loading!=='lazy').map(i=>i.decode().catch(()=>false)))");
   if(path.includes('#'))await evaluate("document.getElementById("+JSON.stringify(path.split('#')[1])+").scrollIntoView({behavior:'instant'})");
   await pause(1000);
   const state=await evaluate("({title:document.title,h1:document.querySelectorAll('h1').length,overflow:document.documentElement.scrollWidth>innerWidth+1,brokenEagerImages:[...document.images].filter(i=>i.loading!=='lazy'&&i.complete&&!i.naturalWidth).map(i=>i.getAttribute('src')),h2:[...document.querySelectorAll('h2')].map(e=>e.textContent)})");
   const shot=await call('Page.captureScreenshot',{format:'png',fromSurface:true,captureBeyondViewport:false});
   const capture=name+'-'+width+'.png';
   await writeFile(join(out,capture),Buffer.from(shot.data,'base64'),{flag:'wx'});
   const pass=state.h1===1&&!state.overflow&&state.brokenEagerImages.length===0;
   results.push({url,width,height:900,pass,capture,...state});
   console.log(JSON.stringify({name,width,pass}));
  }
 }
 const pass=results.every(r=>r.pass)&&errors.length===0&&httpErrors.length===0&&failedRequests.length===0&&consoleErrors.length===0;
 await writeFile(join(out,'controle-visuel.json'),JSON.stringify({checked_at_utc:new Date().toISOString(),pass,results,errors,httpErrors,failedRequests,consoleErrors,requests:[...new Set(requests)],limits:['Browser checks and screenshots do not certify human rehearsal or individual learning outcomes.','Historical P03/P08 missing references documented separately.']},null,2),{flag:'wx'});
 console.log(JSON.stringify({pass,cases:results.length,errors:errors.length,httpErrors:httpErrors.length,failedRequests:failedRequests.length,consoleErrors:consoleErrors.length}));
 if(!pass)process.exitCode=1;
}catch(error){
 console.log(JSON.stringify({pass:false,error:error.message}));
 await writeFile(join(out,'controle-visuel-echec.json'),JSON.stringify({pass:false,error:error.message,results,errors,httpErrors,failedRequests,consoleErrors},null,2),{flag:'wx'});
 process.exitCode=1;
}finally{
 if(call){try{await call('Browser.close')}catch{}}
 if(socket)socket.close();
 if(chrome.exitCode===null)chrome.kill();
}
