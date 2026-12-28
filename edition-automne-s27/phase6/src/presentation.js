import { slides,questionsHTML,escape,paragraphs } from './editorial';
import { mountTimer,selectTimer } from './timer';
export function initPresentation(rubriques){
 const dialog=document.createElement('dialog');dialog.className='presentation';dialog.setAttribute('aria-label','Mode présentation');
 dialog.innerHTML='<div class="present-toolbar"><p class="present-counter" aria-live="polite"></p><div class="actions"><button class="button subtle" data-screen="full">Plein écran</button><button class="button subtle" data-screen="timer" aria-expanded="false">Chronomètre</button><button class="button subtle" data-screen="close">Quitter · Échap</button></div></div><div class="present-slide" tabindex="-1"></div><div class="present-timer" hidden></div><footer class="present-footer"><button class="button subtle" data-screen="prev">← Précédent</button><p>LN-IA · L’humain pilote, contrôle et décide.</p><button class="button primary" data-screen="next">Suivant →</button></footer>';
 document.body.append(dialog);
 const surface=dialog.querySelector('.present-slide'),counter=dialog.querySelector('.present-counter'),timer=dialog.querySelector('.present-timer');
 mountTimer(timer,'presentation-clock');timer.classList.add('present-timer');
 let mode='atelier',index=0,trigger=null;
 const count=()=>mode==='pitch'?slides.length:rubriques.length;
 function paint(){
  counter.textContent=mode==='pitch'?'Écran '+(index+1)+'/9 du pitch':'Rubrique '+(index+1)+'/11 de l’atelier';
  if(mode==='pitch'){
   const s=slides[index];
   surface.innerHTML='<p class="eyebrow">'+escape(s.kicker)+'</p><h2>'+escape(s.title)+'</h2><p class="slide-lead">'+escape(s.text)+'</p>'+(s.questions?questionsHTML():'<ul class="slide-points">'+s.bullets.map(b=>'<li>'+escape(b)+'</li>').join('')+'<p class="slide-note">'+escape(s.note)+'</p>')+(s.oral?'<details class="speaker-notes"><summary>Notes du formateur · texte V3</summary>'+paragraphs(s.oral)+'</details>':'');
  }else{
   const r=rubriques[index];
   surface.innerHTML='<p class="eyebrow">Atelier S27 · '+r.number+'</p><h2>'+escape(r.label)+'</h2><p class="slide-lead">'+escape(r.action)+'</p><div class="slide-result"><span>Résultat attendu</span><p>'+escape(r.outcome)+'</p></div><button type="button" class="button primary" data-screen="details">Consulter cette rubrique</button>';
  }
  dialog.querySelector('[data-screen="prev"]').disabled=index===0;dialog.querySelector('[data-screen="next"]').disabled=index===count()-1;
  surface.scrollTop=0;surface.focus({preventScroll:true});
 }
 function close(toRubric=false){
  dialog.close();
  if(document.fullscreenElement===dialog)document.exitFullscreen().catch(()=>{});
  if(toRubric){location.hash='#'+rubriques[index].id;document.getElementById(rubriques[index].id).focus({preventScroll:true});}
  else trigger?.focus({preventScroll:true});
 }
 document.addEventListener('click',e=>{
  const button=e.target.closest('[data-present]');if(!button)return;
  trigger=button;mode=button.dataset.present;index=0;
  if(mode==='atelier'){const active=document.querySelector('[data-rubric-link][aria-current="location"]')?.dataset.rubricLink;index=Math.max(0,rubriques.findIndex(r=>r.id===active));}
  if(mode==='pitch')selectTimer('pitch');
  dialog.showModal();paint();
 });
 dialog.addEventListener('click',e=>{
  const action=e.target.closest('[data-screen]')?.dataset.screen;
  if(action==='prev'&&index>0){index--;paint();}
  if(action==='next'&&index<count()-1){index++;paint();}
  if(action==='close')close();
  if(action==='details')close(true);
  if(action==='timer'){timer.hidden=!timer.hidden;e.target.setAttribute('aria-expanded',String(!timer.hidden));}
  if(action==='full'){if(!document.fullscreenElement)dialog.requestFullscreen?.().catch(()=>{counter.textContent+=' · Plein écran indisponible';});else document.exitFullscreen().catch(()=>{});}
 });
 dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
 dialog.addEventListener('keydown',e=>{
  if(e.target.closest('input,textarea,select,button,a,summary'))return;
  let next=index;
  if(['ArrowRight','PageDown',' '].includes(e.key))next=Math.min(count()-1,index+1);
  else if(['ArrowLeft','PageUp'].includes(e.key))next=Math.max(0,index-1);
  else if(e.key==='Home')next=0;
  else if(e.key==='End')next=count()-1;
  else return;
  e.preventDefault();index=next;paint();
 });
}
