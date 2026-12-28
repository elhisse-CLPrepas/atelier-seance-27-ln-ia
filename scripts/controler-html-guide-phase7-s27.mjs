import { spawn } from 'node:child_process';
import { mkdtemp, readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';
import { pathToFileURL,fileURLToPath } from 'node:url';
const root=process.cwd(),out=resolve(root,'docs/controle-phase7-automne-2026-12-28');
const html=resolve(root,'edition-automne-s27/phase7/guide-s27-automne-2026-12-28.html');
const profile=await mkdtemp(join(tmpdir(),'s27-phase7-chrome-'));
const chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',[
 '--headless=new','--no-first-run','--no-default-browser-check','--disable-background-networking',
 '--remote-debugging-address=127.0.0.1','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'
],{windowsHide:true,stdio:'ignore'});
const pause=ms=>new Promise(r=>setTimeout(r,ms));
let socket,call;
try{
 let port;
 for(let i=0;i<100;i++){try{port=Number((await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0]);break;}catch{await pause(200);}}
 if(!port)throw new Error('Chrome indisponible');
 const tabs=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();
 socket=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
 await new Promise((ok,fail)=>{socket.addEventListener('open',ok,{once:true});socket.addEventListener('error',fail,{once:true});});
 let id=0;const pending=new Map(),errors=[],requests=[];
 socket.addEventListener('message',event=>{
  const d=JSON.parse(event.data);
  if(d.id&&pending.has(d.id)){const p=pending.get(d.id);pending.delete(d.id);clearTimeout(p.timer);d.error?p.fail(new Error(d.error.message)):p.ok(d.result);}
  if(d.method==='Runtime.exceptionThrown')errors.push(d.params.exceptionDetails.text);
  if(d.method==='Network.requestWillBeSent')requests.push(d.params.request.url);
 });
 call=(method,params={})=>new Promise((ok,fail)=>{const n=++id;const timer=setTimeout(()=>{pending.delete(n);fail(new Error('Delai '+method));},15000);pending.set(n,{ok,fail,timer});socket.send(JSON.stringify({id:n,method,params}));});
 const evaluate=async expression=>(await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result.value;
 await call('Page.enable');await call('Runtime.enable');await call('Network.enable');
 await call('Emulation.setDeviceMetricsOverride',{width:850,height:1180,deviceScaleFactor:1,mobile:false});
 await call('Page.navigate',{url:pathToFileURL(html).href});
 for(let i=0;i<200;i++){if(await evaluate("document.readyState==='complete'&&document.querySelectorAll('.sheet').length===8"))break;await pause(100);}
 await evaluate('document.fonts.ready.then(()=>true)');
 await evaluate('Promise.all([...document.images].map(i=>i.decode().catch(()=>false)))');
 const state=await evaluate("({pages:[...document.querySelectorAll('.sheet')].map((s,i)=>{const r=s.getBoundingClientRect(),c=s.querySelector('.content').getBoundingClientRect(),f=s.querySelector('footer').getBoundingClientRect();return {page:i+1,x:r.x+scrollX,y:r.y+scrollY,width:r.width,height:r.height,contentBottom:c.bottom+scrollY,footerTop:f.top+scrollY,overflow:c.bottom>f.top-8}}),images:[...document.images].every(i=>i.complete&&i.naturalWidth>0),links:[...document.querySelectorAll('a[href]')].map(a=>({href:a.getAttribute('href'),url:a.href,anchorOK:!a.getAttribute('href').startsWith('#')||Boolean(document.getElementById(a.getAttribute('href').slice(1)))}))})");
 const screenshots=join(out,'html');await mkdir(screenshots,{recursive:true});
 for(const page of state.pages){
 const shot=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:page.x,y:page.y,width:page.width,height:page.height,scale:1}});
 await writeFile(join(screenshots,'page-'+page.page+'.png'),Buffer.from(shot.data,'base64'),{flag:'wx'});
 }
 for(const link of state.links){if(!link.href.startsWith('#')){try{link.exists=(await stat(fileURLToPath(link.url))).isFile();}catch{link.exists=false;}}}
 state.externalRequests=requests.filter(u=>/^https?:/i.test(u));state.errors=errors;
 state.pass=state.pages.length===8&&!state.pages.some(p=>p.overflow)&&state.images&&state.links.every(l=>l.anchorOK&&l.exists!==false)&&!errors.length&&!state.externalRequests.length;
 await writeFile(join(out,'controle-html.json'),JSON.stringify(state,null,2),{flag:'wx'});
 console.log(JSON.stringify({pass:state.pass,pages:state.pages.map(p=>({page:p.page,spaceBeforeFooter:Math.round(p.footerTop-p.contentBottom),overflow:p.overflow})),images:state.images,links:state.links.length,brokenLinks:state.links.filter(l=>!l.anchorOK||l.exists===false),errors,externalRequests:state.externalRequests}));
 if(!state.pass)process.exitCode=1;
 await call('Browser.close');
}finally{if(socket)socket.close();if(chrome.exitCode===null)chrome.kill();}
