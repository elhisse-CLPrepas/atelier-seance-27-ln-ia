export function createClock(now = () => performance.now()) {
 let elapsed=0,started=null,laps=[];
 return {
  time(){return elapsed+(started===null?0:Math.max(0,now()-started));},
  get running(){return started!==null;},
  get laps(){return laps.map(x=>({...x}));},
  start(){if(started===null)started=now();},
  pause(){if(started!==null){elapsed+=Math.max(0,now()-started);started=null;}},
  reset(){elapsed=0;started=null;laps=[];},
  lap(){const total=this.time(),previous=laps.at(-1)?.total??0;if(total>previous)laps.push({total,duration:total-previous});return this.laps;}
 };
}
export const formatTime = ms => {const s=Math.floor(ms/1000);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');};
export function timingLabel(kind,ms){
 const seconds=ms/1000;
 const marks=kind==='pitch'?[270,300]:kind==='demo'?[150,180]:[30,40];
 return seconds>=marks[1]?'Cible haute atteinte — conclure sans coupure automatique.':seconds>=marks[0]?'Approche de la cible haute — préparer la conclusion.':'Mesure en cours · aucune durée préremplie.';
}
const names={pitch:'Pitch · cible 3–5 min',demo:'Démonstration · cible 2–3 min',question:'Une réponse · cible 20–40 s'};
const clocks={pitch:createClock(),demo:createClock(),question:createClock()};
let current='pitch';const mounts=[];const journal=[];
export function selectTimer(kind){if(kind!==current){clocks[current].pause();current=kind;}refresh();}
export function currentMeasure(){const clock=clocks[current];clock.pause();refresh();return {kind:current,label:names[current],milliseconds:Math.round(clock.time()),segments:clock.laps};}
function refresh(){
 const clock=clocks[current];
 for(const node of mounts){
  node.querySelector('select').value=current;
  node.querySelector('output').textContent=formatTime(clock.time());
  node.querySelector('[data-clock="toggle"]').textContent=clock.running?'Pause':clock.time()>0?'Reprendre':'Démarrer';
  node.querySelector('[data-clock="lap"]').disabled=!clock.running;
  const message=clock.time()===0?'Prêt · démarrage manuel.':timingLabel(current,clock.time());
  const status=node.querySelector('.clock-status');if(status.textContent!==message)status.textContent=message;
  node.querySelector('.lap-result').textContent=clock.laps.map((l,i)=>(i+1)+'. '+formatTime(l.duration)).join(' · ') || 'Étapes : aucune mesure.';
 }
}
export function mountTimer(node,id){
 node.className='timer';
 node.innerHTML='<div class="timer-top"><label for="'+id+'-type">Chronomètre local</label><select id="'+id+'-type">'+Object.entries(names).map(([v,label])=>'<option value="'+v+'">'+label+'</option>').join('')+'</select><output aria-label="Temps écoulé">00:00</output></div><div class="actions"><button type="button" class="button primary" data-clock="toggle">Démarrer</button><button type="button" class="button" data-clock="lap" disabled>Marquer une étape</button><button type="button" class="button" data-clock="reset">Remettre à zéro</button></div><p class="clock-status" role="status">Prêt · démarrage manuel.</p><p class="lap-result small">Étapes : aucune mesure.</p>';
 node.querySelector('select').addEventListener('change',e=>selectTimer(e.target.value));
 node.addEventListener('click',e=>{
  const action=e.target.closest('[data-clock]')?.dataset.clock;if(!action)return;
  const clock=clocks[current];
  if(action==='toggle')clock.running?clock.pause():clock.start();
  if(action==='reset')clock.reset();
  if(action==='lap')clock.lap();
  refresh();
 });
 mounts.push(node);refresh();
}
setInterval(refresh,200);
export function downloadText(name,text,type='text/plain;charset=utf-8'){
 const url=URL.createObjectURL(new Blob([text],{type}));const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export function initJournal(){
 const form=document.querySelector('#journal-form'),message=document.querySelector('#journal-message'),list=document.querySelector('#journal-entries'),exportButton=document.querySelector('#export-journal');
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const correction=form.querySelector('textarea').value.trim();
  if(!correction){message.textContent='Indiquez une correction avant de conserver la mesure.';return;}
  const measure=currentMeasure();if(measure.milliseconds<1000){message.textContent='Effectuez un essai avant de conserver sa durée.';return;}
  journal.push({...measure,correction,source:'Chronomètre local déclenché par l’utilisateur'});
  const li=document.createElement('li');li.textContent=measure.label+' — '+formatTime(measure.milliseconds)+' — '+correction;list.append(li);
  exportButton.disabled=false;message.textContent='Mesure ajoutée. Téléchargez le journal avant de fermer ou recharger.';form.querySelector('textarea').value='';
 });
 exportButton.addEventListener('click',()=>{
  const text='# Journal de répétitions S27\n\nMesures saisies pendant cette consultation. Aucun statut pédagogique déduit.\n\n'+journal.map((m,i)=>'## Essai '+(i+1)+' · '+m.label+'\n\nDurée : '+formatTime(m.milliseconds)+' ('+m.milliseconds+' ms).\n\nCorrection : '+m.correction+'\n\nÉtapes : '+(m.segments.map((s,j)=>(j+1)+': '+formatTime(s.duration)).join(' ; ')||'non repérées')+'\n').join('\n');
  downloadText('journal-repetitions-s27.md',text,'text/markdown;charset=utf-8');
 });
}
