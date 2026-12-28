# Rapport de phase 7 - guide S27 Automne

Date : 28 décembre 2026, Africa/Casablanca. Pilote : Prof. Abderrahman EL HISSE.

**Statut global : À COMPLÉTER.**  
**Arrêt : GUIDE S27 CONTRÔLÉ — VALIDATION HUMAINE REQUISE.**

## Décision acquise et périmètre

Le pilote a explicitement validé la phase 6 et demandé de produire plus rapidement la phase suivante. La phase 7 a été exécutée en réutilisant les textes validés, les preuves locales et les outils déjà installés. Les phases achevées n'ont pas été recommencées.

Le guide est conservé hors de public/ jusqu'à la validation prévue au prompt. Le site de phase 6, son build, le socle de phase 5, les guides historiques et le dépôt indépendant restent inchangés. Les 1 092 fichiers présents au relevé initial ont été préservés à l'identique.

## Livrables créés

- [PDF Automne : huit pages A4](../output/pdf/guide-s27-automne-2026-12-28.pdf)
- [HTML imprimable avec liens locaux](../edition-automne-s27/phase7/guide-s27-automne-2026-12-28.html)
- [Source Markdown](../edition-automne-s27/phase7/guide-s27-automne-2026-12-28.md)
- [Source structurée des huit pages](../edition-automne-s27/phase7/contenu-guide.json), feuille CSS et copie exacte du logo.
- [README](../edition-automne-s27/phase7/README.md), AGENTS et [prompt de reprise à la phase 8](../edition-automne-s27/phase7/PROMPT-REPRISE-PHASE8.md).
- [Entrée rapide à la racine](../LIRE-S27-PHASE7-AUTOMNE.md).
- Scripts dédiés de génération et de contrôle ; rapports et seize captures dans controle-phase7-automne-2026-12-28.

Le PDF pèse 1 170 041 octets. Son empreinte SHA-256 est :

~~~text
f580ed418f850e009f2c51a71eab2acfe8f1b134e45455cb9198718f8ffc2ba7
~~~

Le [bilan final](controle-phase7-automne-2026-12-28/bilan-final.json) fournit l'inventaire des créations avant ce rapport. Les productions originales n'ont été ni supprimées, ni déplacées, ni réécrites.

## Contenu et pagination

| Page | Rubriques et contenu |
| --- | --- |
| 1 | 01 Accueil, objectif, continuité S25/S26/S27, cibles et sommaire des onze rubriques |
| 2 | 02 Livrables, 03 Prérequis et acquis de préparation, 04 Méthode en six blocs |
| 3 | 05 Démonstration réelle S25/P07, conducteur cible de 2 min 30, avant/après et secours |
| 4 | 06 Atelier pratique, quatre questions, compteurs et journal vierge de trois essais |
| 5 | 07 Prompt maître, 08 Contrôle qualité, rôles et décision humaine |
| 6 | 09 Exemple : les six blocs du pitch V3 |
| 7 | 09 Exemple : les quatre réponses, leurs limites et leurs références |
| 8 | 10 Préparation de S28, 11 Ressources locales |

Les phrases des six blocs et des quatre réponses sont reprises du contenu validé. Les doubles sauts de paragraphe du pitch sont compactés pour la mise en page. Le guide ne crée aucun nouveau résultat, chronométrage, témoignage ni statut de candidat.

Les 2 min 30 de démonstration sont une cible. Les repères 4 min 56 et 3 min 05 restent des estimations automatiques à confirmer à l'écoute. Le journal reste vierge. P07 établit un changement de code ; elle ne mesure pas les apprentissages. S28 reste à confirmer conformément aux instructions Automne validées.

## Sources consultées pour cette phase

- AGENTS racine et AGENTS de l'édition Automne ; règles de phase 6.
- README racine historique, README de l'édition et consigne REPRISE-PHASE7.
- Prompt maître original, phase 7 et suite de phase 8 ; prompt de production Automne.
- Rapport de phase 6, configuration et contenus validés : src/content.json et src/editorial.js.
- Textes V3, conducteur P07 et réponses V2 déjà intégrés en phase 6 ; les documents sont reliés par les références R1 à R8 du guide.
- Script PDF historique, lu uniquement pour connaître l'outillage ; ses anciens contenus et durées n'ont pas été repris.
- Skill PDF : création, rendu et contrôle de chaque page.

Les cinq sources pédagogiques S27, le portfolio S26, l'index et les pièces avant/après ont été lus et rapprochés lors des phases antérieures consignées dans le rapport de phase 6. Cette phase réutilise cette base validée et ne prétend pas conduire une nouvelle analyse vidéo ou une nouvelle mesure orale.

## Méthode, commandes et outils

1. Lecture de git status sans mutation ; relevé des empreintes des fichiers préexistants.
2. Création de la source structurée, du Markdown et du HTML imprimable dans un nouveau dossier.
3. Contrôle du HTML dans Chrome masqué, avec un profil temporaire propre ; inspection visuelle des huit captures.
4. Export avec ReportLab déjà installé, après consignation de l'inspection HTML.
5. Extraction et contrôles avec pypdf et PyMuPDF ; rendu image des huit pages ; inspection visuelle complète.
6. Comparaison finale des empreintes, de l'index et des deux HEAD.

Commandes principales exécutées depuis la racine :

~~~powershell
git -c safe.directory=D:/ATELIERS-Challenge-100-AUTOMNE/ATELIERS-MODULE-07/atelier-seance-27-ln-ia status --short
python scripts/initialiser-controle-phase7-s27.py
python scripts/generer-guide-phase7-s27.py prepare
node scripts/controler-html-guide-phase7-s27.mjs
python scripts/generer-guide-phase7-s27.py export
python scripts/controler-pdf-guide-phase7-s27.py
python scripts/verifier-preservation-phase7-s27.py
~~~

Outils présents : Python 3.14, ReportLab 5.0.1, pypdf 6.14.2 et PyMuPDF 1.28.0. Poppler n'étant pas accessible dans le PATH, le rendu a utilisé PyMuPDF déjà disponible. Aucune installation, aucun changement de dépendances ni de verrou. Les scripts refusent d'écraser une sortie déjà présente.

Les fichiers de contrôle du guide sont distincts de la recette applicative de phase 6. Le build Vite n'a pas été relancé : aucune source de l'application ni ressource de son public/ n'a été modifiée pendant la phase 7. La recette du support intégrant le guide appartiendra à la phase 8.

## Résultats observés

| Contrôle | Résultat |
| --- | --- |
| HTML | Huit pages, aucun débordement vers le pied de page, aucune erreur JavaScript |
| Liens HTML | 32 liens contrôlés, ancres valides et fichiers locaux présents |
| Autonomie HTML | Logo chargé ; aucune requête HTTP distante dans le parcours de contrôle |
| PDF | Huit pages A4, aucune page vide, pagination cohérente |
| Contenu PDF | Onze rubriques, six blocs et quatre réponses conformes aux textes sources |
| Liens PDF | 19 renvois internes valides vers les références de la page 8 |
| Identité | Logo exact sur chaque page ; ivoire, bleu nuit, cyan et or conservés |
| Mise en page | Huit pages HTML puis huit pages PDF inspectées ; pas de texte coupé ni chevauchement constaté |
| Confidentialité | Aucun motif de secret ni chemin absolu privé détecté dans le texte du PDF ; pas de JavaScript embarqué détecté |
| Préservation | 1 092 fichiers préexistants vérifiés : zéro modifié, zéro absent |
| Git atelier | HEAD 467a515 inchangé, index inchangé ; modification préexistante du rapport de phase 3 conservée |
| Git démonstration | HEAD 1138bac inchangé ; dépôt propre |

Les **18 contrôles automatiques du PDF sont réussis**. Les contrôles et inspections sont consultables :

- [Contrôle HTML](controle-phase7-automne-2026-12-28/controle-html.json)
- [Inspection HTML](controle-phase7-automne-2026-12-28/html-inspection.json)
- [Contrôle PDF](controle-phase7-automne-2026-12-28/controle-pdf.json)
- [Inspection PDF](controle-phase7-automne-2026-12-28/pdf-inspection.json)
- [Préservation et Git](controle-phase7-automne-2026-12-28/bilan-final.json)

Le navigateur de contrôle a été fermé. Aucun serveur local supplémentaire n'a été laissé actif. Aucun commit, push, PR, changement d'accès, publication ou déploiement n'a été réalisé.

## Limites et décisions restantes

- La validation humaine porte désormais sur ce guide concret. La validation de la phase 6 n'est pas redemandée.
- Les répétitions de démonstration et des réponses restent à mesurer ; les tests logiciels ne prouvent pas la maîtrise orale.
- Le PDF comporte des renvois internes. Les accès aux pièces sources utilisent le HTML compagnon et supposent que le dossier S27 soit conservé.
- La lecture et la bascule de secours sur le poste de projection réel restent à confirmer pendant les répétitions.
- La date de S28 et les disponibilités individuelles restent à confirmer par le pilote.
- Les droits et consentements de diffusion publique demeurent à contrôler au moment de publier. Le logo est la copie locale autorisée déjà utilisée en phase 6.
- Le contrôle de motifs de secrets et la revue visuelle ne constituent pas un audit exhaustif de confidentialité ou d'accessibilité.

## Point d'arrêt

Le [prompt maître original, phase 7](../../MODULE-07-Challenge-Automne/Atelier-presentation-seance-27/PROMPT-MAITRE-STANDARD-PITCH-PRESENTATION-PORTFOLIO-SEANCE-27-MODULE-07-CODEX-GITHUB-PAGES-LN-IA-V1.md) prévoit :

> Copier le PDF dans public/ seulement après validation.  
> GUIDE S27 CONTRÔLÉ — VALIDATION HUMAINE REQUISE

Le guide reste donc hors de public/. La phase 8 n'a pas été lancée.

Après validation du guide, reprendre au prompt de phase 8 préparé : intégrer la copie validée en préservant les livrables, contrôler le support complet et recueillir trois répétitions humaines documentées. Respecter ensuite le point d'arrêt de phase 8 ; ne pas assimiler cette revue à une autorisation de publication.
