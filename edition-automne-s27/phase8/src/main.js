import '../../src/styles/tokens.css';
import '../../src/styles/base.css';
import '../../src/styles/components.css';
import '../../src/styles/responsive.css';
import './styles.css';
import { rubriques } from '../../src/data/rubriques';
import { initNavigation } from '../../src/modules/navigation';
import { bodies,escape,copyPrompt } from './editorial';
import { initPresentation } from './presentation';
import { mountTimer,initJournal } from './timer';
const app=document.querySelector('#app');
app.innerHTML='<header class="site-header"><a href="#accueil" class="brand"><img class="logo" src="assets/images/logo-ln-ia.png" width="1774" height="887" alt="LAB-NUMÉRIQUE-IA — LN-IA"></a><div class="header-title"><span class="eyebrow">LAB-NUMÉRIQUE-IA</span><strong>Module 07 · Séance 27</strong></div><div class="header-actions"><button class="button subtle" data-present="atelier">Présenter l’atelier</button><button class="button subtle" data-present="pitch">Pitch · 9 écrans</button><button class="button subtle" id="print">Imprimer</button></div></header><p class="stage-note">Édition Automne · Contenu et guide validés par le pilote</p><div class="layout"><aside class="sidebar"><p class="nav-title">Le fil de l’atelier</p><nav aria-label="Les onze rubriques">'+rubriques.map(r=>'<a class="rubric-link" data-rubric-link="'+r.id+'" href="#'+r.id+'"><span class="nav-number">'+r.number+'</span><span>'+r.label+'</span></a>').join('')+'</nav><p class="side-note">L’IA assiste. L’humain pilote, contrôle et décide.</p></aside><main id="contenu" tabindex="-1">'+rubriques.map((r,i)=>'<section id="'+r.id+'" class="rubric '+(i===0?'hero':'')+'" data-rubric="'+r.id+'" data-label="'+r.label+'" tabindex="-1"><div class="rubric-heading"><p class="section-number">'+r.number+'</p><'+(i===0?'p class="rubric-label"':'h2')+'>'+r.label+'</'+(i===0?'p':'h2')+'></div>'+bodies[r.id]+(i===0?'':'<div class="contract"><p><strong>Action</strong><br>'+r.action+'</p><p><strong>Résultat attendu</strong><br>'+r.outcome+'</p></div>')+'<nav class="section-pagination" aria-label="Parcours après '+r.label+'">'+(i?'<a href="#'+rubriques[i-1].id+'">← '+rubriques[i-1].label+'</a>':'<span>01 / 11</span>')+(i<10?'<a href="#'+rubriques[i+1].id+'">'+rubriques[i+1].label+' →</a>':'<a href="#accueil">Retour à l’accueil ↑</a>')+'</nav></section>').join('')+'</main></div><footer class="site-footer"><strong>Prof. Abderrahman EL HISSE · LAB-NUMÉRIQUE-IA</strong><p>L’IA assiste. L’humain pilote, contrôle et décide.</p><p>Statut : À COMPLÉTER · Répétitions personnelles à consigner.</p></footer>';
document.querySelector('#print').addEventListener('click',()=>window.print());
initNavigation(rubriques.map(r=>r.id));mountTimer(document.querySelector('#timer-workshop'),'atelier-clock');initJournal();initPresentation(rubriques);
const reader=document.createElement('dialog');reader.className='reader';reader.setAttribute('aria-labelledby','reader-title');
reader.innerHTML='<div class="reader-heading"><h2 id="reader-title">Document source</h2><button class="button" id="reader-close">Fermer · Échap</button></div><p class="small">Copie locale de consultation. Les dates et statuts des sources restent historiques.</p><a id="reader-download" download>Télécharger ce document</a><pre id="reader-content" tabindex="0"></pre>';
document.body.append(reader);let sourceTrigger=null,requestId=0;
reader.querySelector('#reader-close').addEventListener('click',()=>reader.close());
reader.addEventListener('close',()=>{requestId++;sourceTrigger?.focus({preventScroll:true});});
document.addEventListener('click',async e=>{
 const button=e.target.closest('[data-document]');if(!button)return;
 const path=button.dataset.document;
 if(!/^(cas-formateur|pilotage)\//.test(path)||path.includes('..'))return;
 const id=++requestId;sourceTrigger=button;
 reader.querySelector('#reader-title').textContent=button.textContent;
 reader.querySelector('#reader-download').href=path;
 reader.querySelector('#reader-content').textContent='Chargement du document…';
 reader.showModal();
 try{const response=await fetch(new URL(path,document.baseURI));if(!response.ok)throw new Error('HTTP '+response.status);const text=await response.text();if(requestId===id)reader.querySelector('#reader-content').textContent=text;}
 catch{if(requestId===id)reader.querySelector('#reader-content').textContent='Lecture indisponible. Ouvrez le fichier local dans le dossier de secours.';}
});
document.querySelector('#copy-prompt').addEventListener('click',async()=>{
 const status=document.querySelector('#copy-status');
 try{await navigator.clipboard.writeText(copyPrompt);status.textContent='Prompt copié.';}
 catch{const range=document.createRange();range.selectNodeContents(document.querySelector('#prompt-text'));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);status.textContent='Copie automatique indisponible. Le texte est sélectionné : utilisez Copier.';}
});

let printDetails=[];
window.addEventListener('beforeprint',()=>{printDetails=[...document.querySelectorAll('main details')].map(node=>({node,open:node.open}));printDetails.forEach(({node})=>node.open=true);});
window.addEventListener('afterprint',()=>{printDetails.forEach(({node,open})=>node.open=open);printDetails=[];});
