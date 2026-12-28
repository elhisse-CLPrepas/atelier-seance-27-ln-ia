# Rapport de phase 6 — contenu S27 Automne intégré

Date : 28 décembre 2026, Africa/Casablanca. Pilote : Prof. Abderrahman EL HISSE.
**Statut global : À COMPLÉTER.**
**Arrêt : CONTENU S27 INTÉGRÉ — REVUE HUMAINE DU FOND REQUISE.**

## Décision humaine et périmètre

Le pilote a validé la phase 5 et ses productions, puis demandé de passer à la phase 6 et à la suite du flux. La phase 6 a été exécutée. Les étapes suivantes gardent les points d'arrêt du prompt maître : la revue du fond précède la phase 7, puis le guide contrôlé précède la recette complète.

Une modification préexistante du fichier `docs/03-rapport-phase3-automne-2026-12-28.md` a été constatée au premier git status. Elle a été préservée à l'identique, avec les autres fichiers présents au début du travail.

L'édition intégrée se trouve dans [edition-automne-s27/phase6](../edition-automne-s27/phase6/README.md). Ce sous-dossier conserve intact le socle de phase 5 validé. La démonstration reste un dépôt source indépendant ; l'atelier embarque une copie de distribution du commit existant pour son secours local.

## Sources lues

- AGENTS racine et AGENTS de l'édition Automne ; README et prompt de production ; rapport et contrôles de phase 5.
- Prompt maître original, phases 6–8 et règles de contenu.
- Les cinq fichiers obligatoires du pack S27 : support formateur, fiche candidat, checklist, modèle Preuve 27 et README. Leur statut historique « À VALIDER » est conservé.
- Plan éditorial et maquette Automne V2 : onze rubriques, neuf écrans du pitch, acquis, palette, chronométrage et limites.
- Pitch de progression Automne V3 ; conducteur de démonstration Automne V2 ; quatre questions/réponses Automne V2.
- Portfolio S26, index P01–P10 inclus, progression avant/après, P07, palettes, diff, Preuve 26 et validation du contenu S26.
- Matrice des sources, analyse des essais, consigne de préparation S27 et fichiers de pilotage du dépôt autonome.
- Styles, polices et navigation du socle validé ; logo et affiche S27 existants, droits consignés.

Aucune nouvelle analyse audio n'a été effectuée. Les repères ASR antérieurs restent des estimations à confirmer à l'écoute.

## Contenu livré

### Les onze rubriques

1. Accueil : objectif, date Automne, continuité S25 → S26 → S27, cibles et accès aux parcours.
2. Livrables : pitch, démonstration, avant/après, quatre réponses et copies de travail.
3. Prérequis : acquis de préparation et éléments que chaque participant apporte.
4. Méthode : six blocs et relation affirmation → preuve → contrôle → limite.
5. Démonstration : production S25, parcours en six étapes, palettes, diff P07, résultat et limite.
6. Atelier pratique : préparation, répétitions, chronomètre, journal et quatre réponses factuelles.
7. Prompt maître : consigne à copier, pilotage Automne et phase active.
8. Contrôle qualité : checklist personnelle sans score ni validation automatique.
9. Exemple : six blocs V3 exacts, preuves et repères des deux essais.
10. Préparation de S28 : critères communs, retour individuel, disponibilité et décision humaine.
11. Ressources : documents locaux, lecteur, provenance, affiche et état du guide.

S28 reste « date à confirmer » : les sources se contredisent. Aucun participant ni finaliste n'est nommé ou confirmé par le site.

### Deux modes de présentation

- Atelier : onze vues synthétiques, avec action, résultat attendu et retour aux détails de la rubrique.
- Pitch du formateur : neuf écrans — ouverture, six blocs, questions et ressources.
- Navigation par boutons, flèches, Page précédente/suivante, Début/Fin et espace hors commandes interactives.
- Plein écran proposé sur clic. Échap quitte ; le focus revient au bouton d'entrée. Aucune avance automatique.
- Les notes du pitch reprennent le texte source V3, sans transformer ses repères de préparation en nouvelles mesures.

### Chronomètre et journal

Trois compteurs séparés : pitch, démonstration, une réponse. Changer de catégorie met le compteur précédent en pause. Démarrage, pause, reprise, remise à zéro et repérage d'étapes sont explicites.

Alertes textuelles : 4 min 30 et 5 min pour le pitch ; 2 min 30 et 3 min pour la démonstration ; 30 et 40 secondes pour une réponse. Aucune coupure automatique.

Le journal associe une mesure déclenchée par l'utilisateur à une correction saisie, puis se télécharge en Markdown. Rien n'est persisté au rechargement. Aucun nom, compte, cookie, suivi ou appel à une API distante.

Les temps de recette logicielle ont été explicitement marqués « TEST LOGICIEL » et n'ont pas été enregistrés comme répétitions humaines. L'absence de persistance après rechargement a été contrôlée.

### Preuves, copies et modèles

- 175 fichiers versionnés du dépôt indépendant de démonstration, commit `1138bac3620b38324948091961f40ea2ed45d512`, copiés à l'identique dans `public/cas-formateur/`.
- Logo, affiche et licences locales : quatre copies supplémentaires, soit **179 copies contrôlées par empreinte**.
- Les pièces P07 exactes et le lecteur documentaire restent accessibles sans réseau.
- La copie interactive S25 utilise HTTP local ; elle ne reconstruit pas les deux anciens rendus historiques.
- Modèles candidats préparés dans `livrables-s27/phase6-automne/` puis copiés dans `public/modeles/` pour téléchargement. Aucun livrable canonique existant n'est remplacé.
- Un lecteur de documents affiche les sources comme texte et permet leur téléchargement, sans exécuter leur contenu.

L'affiche est un repère illustratif et non une preuve du projet. L'intégration locale réutilise les autorisations consignées ; les droits de diffusion publique restent à vérifier avant publication.

## Fichiers créés et commandes

Fichiers principaux :
- `edition-automne-s27/phase6/index.html`, `vite.config.js`, `src/main.js`, `src/editorial.js`, `src/content.json`, `src/presentation.js`, `src/timer.js`, `src/styles.css` ;
- README, AGENTS, fichiers de pilotage, modèles, manifeste et copies publiques ;
- `livrables-s27/phase6-automne/` : trois modèles de travail ;
- scripts de recette et `docs/controle-phase6-automne-2026-12-28/` ;
- entrée rapide `LIRE-S27-PHASE6-AUTOMNE.md`, lanceur local et consigne de reprise de phase 7.

Seuls les nouveaux fichiers de cette phase ont été corrigés pendant l'intégration. Le socle validé, les sources et le dépôt autonome n'ont pas été réécrits.

Versions contrôlées : Node.js 24.12.0, npm 11.6.2, Vite 7.3.6 déjà déclaré. Aucune dépendance installée et aucun verrou modifié.

Commandes principales, depuis la racine S27 :
~~~powershell
npm.cmd run build -- --config edition-automne-s27/phase6/vite.config.js
npm.cmd run preview -- --config edition-automne-s27/phase6/vite.config.js
node scripts/test-chronometre-phase6-s27.mjs
node scripts/controler-phase6-s27-2026-12-28.mjs
node scripts/controler-phase6-s27-v2-2026-12-28.mjs
node scripts/controler-phase6-s27-v3-2026-12-28.mjs
python -m http.server 8278 --bind 127.0.0.1 --directory edition-automne-s27/phase6
node scripts/controler-prefixe-phase6-s27.mjs
~~~

Les scripts Python complémentaires ont constitué le relevé initial de 656 fichiers, copié les sources avec empreintes, extrait les blocs et réponses, vérifié les copies, les modèles et les motifs de confidentialité. Les lectures Git ont vérifié HEAD, état, index et dépôt autonome ; aucune mutation Git n'a été effectuée.

Le build sort exclusivement dans `edition-automne-s27/phase6/dist/`, avec chemins relatifs. Les sorties des essais de build ont été conservées sans suppression ; l'index courant référence les ressources du dernier build réussi. Aucun fichier de ce dist n'est automatiquement publié ou indexé dans Git.

## Résultats de contrôle

| Contrôle | Résultat observé |
| --- | --- |
| Build final | Réussi ; 14 modules, aucune dépendance nouvelle |
| Contenu | Onze rubriques, six blocs V3 exacts, quatre réponses |
| Responsive | 360, 768, 1024 et 1440 px, sans débordement horizontal |
| Projection | 1600 × 900, parcours de présentation disponible |
| Navigation | Onze vues atelier et neuf écrans pitch parcourus ; contexte et focus conservés |
| Lecteur | Diff P07 chargé et consultable ; téléchargement proposé |
| Chronomètre | Départ, double départ, pause/reprise, étapes, catégories, seuils et reset contrôlés |
| Journal | Ajout et export contrôlés ; remise à zéro au rechargement |
| Ressources | Liens locaux exposés par l'interface contrôlés |
| Production S25 | Rubrique Livrables ouverte depuis la distribution de phase 6 |
| Secours | Lecteur P07 ouvert par fichier avec réseau désactivé |
| Console et réseau | Aucune erreur JavaScript/HTTP ni requête externe dans le parcours testé |
| Sous-dossier | Application et lecteur fonctionnent sous /dist/ sur un serveur local |
| Impression | Onze rubriques conservées ; détails ouverts pour impression puis état restauré |
| Contrastes | Dix couples principaux dépassent 4,5:1 ; minimum contrôlé 6,62:1 |
| Confidentialité | Aucun motif de secret, chemin absolu de disque ou média brut exclu détecté dans les ressources publiques |
| Préservation | 656 fichiers préexistants contrôlés, aucun modifié ou absent |
| Démonstration indépendante | Commit 1138bac inchangé, dépôt propre |

La recette finale V3 compte **71 contrôles réussis**. La vérification supplémentaire sous un sous-dossier et de l'impression est également réussie.

Rapports :
- [Recette finale V3](controle-phase6-automne-2026-12-28/recette-v3/recette-integration.json)
- [Sous-dossier et impression](controle-phase6-automne-2026-12-28/controle-prefixe-et-impression.json)
- [Sources, confidentialité et contrastes](controle-phase6-automne-2026-12-28/controle-sources-et-confidentialite.json)
- [Chronomètre](controle-phase6-automne-2026-12-28/test-chronometre.json)

Les captures ordinateur/mobile, progression, questions, lecteur de diff et S25 ont été inspectées visuellement. La revue a conduit à corriger l'en-tête mobile et l'encodage de certains titres. L'appel du module de navigation réutilisé a été corrigé avant la recette finale. Deux attentes trop courtes des tests ont été remplacées par l'attente effective des images et du document chargé. Les rapports des essais en échec restent conservés ; ils sont dépassés par la recette V3 réussie.

Ces contrôles ne constituent pas un audit exhaustif d'accessibilité, une validation du guide PDF ni une répétition humaine.

## État Git et absence de publication

- Atelier : HEAD `467a51563c73c2f08b8922fd998cd3884341711e` inchangé.
- Modification suivie préexistante du rapport de phase 3 conservée à l'identique ; index racine inchangé.
- Démonstration : HEAD `1138bac3620b38324948091961f40ea2ed45d512` inchangé, état propre.
- Aucun nouveau commit, push, PR, fusion, changement d'accès, workflow ou déploiement Pages effectué pendant cette phase.

La copie du cas formateur dans le site est une distribution de secours, pas un nouveau dépôt source ni une nouvelle publication.

## Éléments restant non vérifiables et risques

- Les repères audio 4 min 56 s et 3 min 05 s restent des estimations ASR, pas des mesures humaines nouvelles.
- Les répétitions de démonstration et des réponses, ainsi que la maîtrise du secours sur le poste de projection, restent à constater.
- P07 établit un changement de code, sans mesure des apprentissages.
- La date de S28 demeure à confirmer par le pilote.
- Le guide PDF Automne reste à produire en phase 7 ; l'ancien guide d'été n'est pas proposé comme guide actuel.
- Les tentatives de consultation Web des trois liens publics S25/S26 ont échoué dans l'outil ; leur disponibilité n'est pas certifiée par cette phase. Les fonctions essentielles utilisent les copies locales.
- Les droits, consentements et liens externes de la distribution historique S25 devront être revus avant diffusion publique.
- « Skydive » ne peut pas être rattaché à une production faute de chemin ou lien vérifiable ; aucun résultat ne lui est attribué.
- Le contrôle de motifs de secrets ne garantit pas une détection exhaustive de données privées.

## Point d'arrêt et reprise

Le [prompt maître original, phase 6](../../MODULE-07-Challenge-Automne/Atelier-presentation-seance-27/PROMPT-MAITRE-STANDARD-PITCH-PRESENTATION-PORTFOLIO-SEANCE-27-MODULE-07-CODEX-GITHUB-PAGES-LN-IA-V1.md) impose :

> CONTENU S27 INTÉGRÉ — REVUE HUMAINE DU FOND REQUISE

La revue porte sur les onze rubriques, les formulations du pitch et des réponses, l'interprétation de P07 et la distinction cas formateur / travail du participant.

Après cette revue, reprendre à la phase 7 : guide Automne avec source Markdown, HTML imprimable, export PDF et contrôle visuel. Ne pas recommencer les phases 0 à 6, ne pas déduire une validation future de la validation acquise de phase 5. La suite précise est consignée dans [REPRISE-PHASE7.md](../edition-automne-s27/phase6/REPRISE-PHASE7.md).
