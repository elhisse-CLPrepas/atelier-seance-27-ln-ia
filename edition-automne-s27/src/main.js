import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/responsive.css';
import './styles/print.css';
import { rubriques } from './data/rubriques.js';
import { edition } from './data/edition.js';
import { initNavigation } from './modules/navigation.js';

const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};
const link = (label, href, className) => {
  const node = el('a', className, label); node.href = href; return node;
};
const logo = () => {
  const img = el('img', 'logo');
  img.src = import.meta.env.BASE_URL + 'assets/images/logo-ln-ia.png';
  img.alt = 'LAB-NUMÉRIQUE-IA — LN-IA'; img.width = 1774; img.height = 887;
  return img;
};
const app = document.querySelector('#app');
const header = el('header', 'site-header');
const brand = link('', '#accueil', 'brand'); brand.append(logo());
const heading = el('div', 'header-title');
heading.append(el('span', 'eyebrow', 'LAB-NUMÉRIQUE-IA'), el('strong', '', 'Module 07 · Séance 27'));
const print = el('button', 'button subtle', 'Imprimer'); print.type = 'button';
print.addEventListener('click', () => window.print());
header.append(brand, heading, print);
app.append(header);
const stageNote = el('p', 'stage-note', edition.phase + ' · ' + edition.statut);
app.append(stageNote);
const layout = el('div', 'layout');
const aside = el('aside', 'sidebar');
aside.append(el('p', 'nav-title', 'Le fil de l’atelier'));
const nav = el('nav'); nav.setAttribute('aria-label', 'Les onze rubriques');
for (const r of rubriques) {
  const a = link('', '#' + r.id, 'rubric-link');
  a.dataset.rubricLink = r.id;
  a.append(el('span', 'nav-number', r.number), el('span', '', r.label)); nav.append(a);
}
aside.append(nav, el('p', 'side-note', 'L’IA assiste. L’humain pilote, contrôle et décide.'));
const main = el('main'); main.id = 'contenu'; main.tabIndex = -1;
for (const [index, r] of rubriques.entries()) {
  const section = el('section', 'rubric' + (index === 0 ? ' hero' : ''));
  section.id = r.id; section.dataset.rubric = r.id; section.dataset.label = r.label;
  const top = el('div', 'rubric-heading');
  top.append(el('p', 'section-number', r.number), el(index === 0 ? 'p' : 'h2', index === 0 ? 'rubric-label' : '', r.label));
  section.append(top);
  if (index === 0) {
    section.append(el('p', 'eyebrow', edition.cadre), el('h1', '', edition.titre),
      el('p', 'hero-lead', 'Présenter une production. Montrer sa progression. Expliquer ses choix.'),
      el('p', 'session', edition.session));
    const flow = el('div', 'flow');
    for (const [label, text] of [['S25','Sélectionner les preuves'],['S26','Organiser le portfolio'],['S27','Présenter et démontrer']]) {
      const item = el('div', 'flow-item'); item.append(el('strong','',label),el('span','',text)); flow.append(item);
    }
    section.append(flow);
    const metrics = el('div','metrics');
    for (const [value,label] of [['3–5 min','Pitch'],['2–3 min','Démonstration'],['4','Réponses préparées']]) {
      const m=el('div','metric');m.append(el('strong','',value),el('span','',label));metrics.append(m);
    }
    section.append(metrics, link('Commencer par les livrables →','#livrables','button primary'));
  }
  const contract=el('div','contract');
  for (const [label,text] of [['Votre action',r.action],['Résultat attendu',r.outcome]]) {
    const card=el('div');card.append(el('h3','',label),el('p','',text));contract.append(card);
  }
  section.append(contract);
  if (r.id === 'prerequis') section.append(el('p','note','La préparation S25–S26 est une entrée de travail. Les acquis de chaque participant restent à examiner avec ses propres preuves.'));
  if (r.id === 'demonstration') section.append(el('p','note','Cas réel : le support S25 et sa correction de palette P07. La démonstration dispose d’un dossier autonome. Son lien public sera ajouté après contrôle.'));
  if (r.id === 'preparation-s28') section.append(el('p','note','FINALISTE PROPOSÉ ≠ FINALISTE CONFIRMÉ. Date de S28 à confirmer ; décision réservée au pilote.'));
  if (r.id === 'ressources') {
    const resources=el('div','resource-links');
    resources.append(link('Instructions de production','./pilotage/INSTRUCTIONS-PRODUCTION-S27.md','button'),
      link('Prompt maître Automne','./pilotage/PROMPT-MAITRE-PRODUCTION-S27.md','button'));
    section.append(resources,el('p','note','Le guide Automne et les documents candidats seront ajoutés dans leurs phases de production. Aucun ancien PDF n’est présenté comme guide actualisé.'));
  }
  const bottom=el('nav','section-pagination');bottom.setAttribute('aria-label','Parcours de la rubrique '+r.label);
  if(index>0)bottom.append(link('← '+rubriques[index-1].label,'#'+rubriques[index-1].id));
  if(index<rubriques.length-1)bottom.append(link(rubriques[index+1].label+' →','#'+rubriques[index+1].id));
  section.append(bottom);main.append(section);
}
layout.append(aside,main);app.append(layout);
const footer=el('footer','site-footer');
footer.append(el('strong','','L’IA assiste. L’humain pilote, contrôle et décide.'),
el('p','','Prof. Abderrahman EL HISSE · LAB-NUMÉRIQUE-IA · LN-IA'));
app.append(footer);
initNavigation(rubriques.map(r=>r.id));
