# Rapport de phase 5 — S27 Automne

Date : 28 décembre 2026. Pilote : Prof. Abderrahman EL HISSE.
**Statut global : À COMPLÉTER.**

## Décision et résultat

La phase 4 a été validée par le pilote. La phase 5 a créé le socle Vite distinct de l'édition Automne, avec le logo LN-IA, la charte et les onze rubriques. À la demande complémentaire du pilote, la démonstration réelle P07 a été extraite dans un dossier autonome, doté de son propre dépôt Git et d'un commit local propre.

Le nom retenu est **elhisse-CLPrepas/demonstration-pitch-s27-ln-ia**. Le dépôt public existe déjà ; il n'a pas été recréé. Les contrôles distants préalables n'ont trouvé aucune référence. Aucun push, aucune PR, aucune fusion, aucune modification d'accès et aucune activation de Pages n'ont été effectués.

L'atelier n'est pas encore une présentation complète : le contenu détaillé, le mode présentation et le chronomètre relèvent de la phase 6. Le guide de cette édition relève de la phase 7. Les répétitions et la recette complète restent à effectuer.

## Sources lues et réutilisées

- Instructions AGENTS fournies pour S27, consignes héritées et prompt maître original, notamment phases 5 et 6.
- [Plan éditorial Automne validé](plan-editorial-mini-site-automne-v2.md) et [rapport de phase 4](04-rapport-phase4-automne-2026-12-28.md).
- [Pitch Automne V3](../livrables-s27/pitch-progression-automne-v3.md), conducteur et quatre réponses de phase 3.
- Rapport de phase 3, matrice des sources, analyse du second essai et fiche de répétition.
- Portfolio S26, preuve 26, progression et consigne S27 : consultation et copies adaptées consignées dans le manifeste.
- Secours existant `demonstration-pitch-s27/secours-p07-2026-12-28/`, distribution S25 et cinq pièces P07.
- Logo LN-IA confirmé, licences des polices et fichier de droits de l'atelier.
- État réel Git, package déclaré, verrou, Vite installé ; métadonnées et références du dépôt de démonstration.

Le [manifeste des copies](controle-phase5-automne-2026-12-28/manifest-copies-phase5.json) donne la provenance et les empreintes de chaque copie. Les originaux, les Modules 01 à 06 et les livrables canoniques ne sont pas modifiés.

## Fichiers créés

### Atelier : edition-automne-s27/

- `index.html`, `vite.config.js`, données des onze rubriques et de l'édition, navigation, CSS modulaire.
- Logo officiel exact, polices locales et licences, `.nojekyll`.
- README, AGENTS, instructions de production, prompt de reprise et leurs copies publiques utiles.
- Build isolé dans `edition-automne-s27/dist/`.

Les onze rubriques sont : Accueil ; Livrables ; Prérequis ; Méthode ; Démonstration ; Atelier pratique ; Prompt maître ; Contrôle qualité ; Exemple ; Préparation de S28 ; Ressources.

Le logo, le bleu nuit, l'ivoire, le cyan et l'or sont préservés. La page rappelle le fil S25 → S26 → S27, les acquis attendus, les cibles 3–5 minutes et 2–3 minutes, ainsi que les quatre réponses. Elle signale clairement le statut de socle à compléter.

### Démonstration : demonstration-pitch-s27-autonome/

175 fichiers versionnés, avec une liste blanche exacte :
- accueil et style autonomes, logo, README, droits, fichiers de pilotage ;
- lecteur P07 hors ligne et distribution S25 locale ;
- cinq pièces P07 exactes, dont le diff et les palettes ;
- pitch V3, conducteur, quatre réponses et neuf documents de référence ;
- manifestes de provenance, bilan local et liste blanche.

149 fichiers du parcours ont été repris : 144 copies exactes et cinq fichiers S25 adaptés pour retirer six occurrences du chemin de disque historique. Ces cinq adaptations concernent uniquement les copies de ce nouveau dossier ; le contenu pédagogique et les preuves P07 sont préservés. Les empreintes source et destination sont conservées.

101 références historiques non embarquées ont été rendues comme texte dans les documents adaptés ; elles ne sont pas présentées comme des liens fonctionnels. Les médias bruts d'essai, transcriptions brutes, caches, journaux et ZIP sont exclus.

### Contrôles et pilotage externes au dépôt de démonstration

- `scripts/preparer-phase5-separation-s27-2026-12-28.py`
- `scripts/controler-phase5-s27-2026-12-28.mjs`
- `scripts/controler-phase5-s27-apres-expurgation-2026-12-28.mjs`
- `docs/controle-phase5-automne-2026-12-28/` : empreintes, manifestes, recettes, captures, qualification des espacements, vérifications Git.
- Le présent rapport et l'inventaire final des nouveaux fichiers.

Le script de copie refuse l'écrasement des destinations existantes. Ne pas le relancer pour reprendre la phase 6 : repartir de l'état réel et des fichiers de pilotage.

## Commandes et opérations exécutées

Contrôles en lecture : `git status`, `git diff`, `git diff --cached`, `git rev-parse`, `git show`, `git ls-remote`, lectures des configurations et métadonnées. Le paramètre safe.directory a été appliqué par commande, sans modification globale.

Versions : Node.js **24.12.0**, npm **11.6.2**, dépendance déclarée **vite:^7.1.0**, version installée et verrouillée **7.3.6**. Aucune installation, nouvelle dépendance ou régénération du verrou.

Depuis la racine de l'atelier :
~~~powershell
npm.cmd run build -- --config edition-automne-s27/vite.config.js
npm.cmd run preview -- --config edition-automne-s27/vite.config.js
python scripts/preparer-phase5-separation-s27-2026-12-28.py
node scripts/controler-phase5-s27-2026-12-28.mjs
node scripts/controler-phase5-s27-apres-expurgation-2026-12-28.mjs
~~~

Le serveur statique de démonstration a été exécuté depuis son propre dossier :
~~~powershell
python -m http.server 8276 --bind 127.0.0.1
~~~

Les vérifications complémentaires Python ont comparé les empreintes, testé les ressources HTTP et les liens, recherché les motifs de secrets, contrôlé la liste blanche et comparé l'index aux fichiers. Les rapports JSON consignent les résultats sans coordonnées privées ni secrets. Les serveurs de cette session ont été arrêtés après les contrôles.

Dans le seul dossier autonome :
~~~powershell
git init --object-format=sha1 --initial-branch=feat/pitch-presentation-seance-27
git config core.autocrlf false
git config core.longpaths true
git remote add origin https://github.com/elhisse-CLPrepas/demonstration-pitch-s27-ln-ia.git
git add --pathspec-from-file=liste-blanche-git.txt
git diff --cached --check
git -c core.whitespace=trailing-space,space-before-tab,cr-at-eol diff --cached --check
git add -- CONTROLES-LOCAUX.md
git commit -m "Isoler la demonstration reelle P07 de S27 Automne"
~~~

Aucun `git add .`, `commit -a`, amendement, reset ou force n'a été utilisé.

## Résultats observés

| Contrôle | Résultat |
| --- | --- |
| Préservation des 415 fichiers préexistants | Aucun fichier modifié ou absent |
| Provenance des 168 copies de phase 5 | Toutes les empreintes destination correspondent |
| Build Vite isolé | Réussi, 11 modules ; dist historique préservé |
| Atelier à 360, 768, 1024 et 1440 px ; projection 1600 × 900 | Onze rubriques, un h1, aucun débordement horizontal |
| Clavier et mouvement réduit | Navigation, focus visible et scroll réduit contrôlés |
| Démonstration à 360 et 1440 px | Aucun débordement ni erreur JavaScript/HTTP |
| Production réelle S25 | Rubrique Livrables accessible depuis le dossier autonome |
| Secours P07 | Lecture par fichier local avec réseau désactivé réussie |
| Recette navigateur après expurgation | Neuf cas réussis, aucune origine externe demandée |
| 173 fichiers testés avant ajout du bilan et de la liste blanche | HTTP 200 et contenu identique aux fichiers locaux |
| 70 liens des documents adaptés | Aucune cible absente ou hors dossier |
| Recherche de secrets, chemins absolus et fichiers exclus | Aucune alerte sur le périmètre contrôlé |
| Index Git autonome | 175 fichiers, liste blanche exacte, octets vérifiés |
| Dépôt autonome après commit | Propre |

Les captures atelier ordinateur/mobile et démonstration ordinateur/mobile ont été inspectées visuellement. Ces contrôles de socle ne constituent pas un audit d'accessibilité exhaustif, une validation pédagogique ou la recette complète de phase 8.

Le contrôle brut des espacements signale 4 612 occurrences, majoritairement liées à CRLF. Avec les fins de ligne Windows reconnues, 180 avertissements sont qualifiés : 145 retours Markdown de source, un retour Markdown préservé sur une ligne adaptée et 34 espacements exacts des sources. Ils sont conservés ; le contrôle Git n'est pas déclaré sans avertissement.

## Commit et état distant

- Dépôt local : `demonstration-pitch-s27-autonome/`.
- Branche : `feat/pitch-presentation-seance-27`.
- Commit : **1138bac3620b38324948091961f40ea2ed45d512**.
- Origine : https://github.com/elhisse-CLPrepas/demonstration-pitch-s27-ln-ia.git
- Format SHA-1, conforme à celui annoncé par cette origine.
- Identité auteur/committer conforme aux coordonnées dont le pilote a confirmé le caractère public, sans reproduction dans ce rapport.
- Aucun push ; aucune page publique déclarée.
- Commit parent de l'atelier préservé : **467a51563c73c2f08b8922fd998cd3884341711e**. Aucun fichier suivi ni index racine modifié.

Le blocage antérieur de l'origine de l'atelier, qui annonçait un autre format d'objets, n'a pas été contourné ni résolu par une réécriture. Il est distinct du dépôt de démonstration, dont la compatibilité a été vérifiée.

Le descriptif distant de la démonstration mentionne encore P04–P05 et 4:19 / 2:37. Ces informations historiques n'ont pas été reprises comme mesures actuelles ; leur mise à jour appartient au travail de publication.

## Limites, risques et décisions attendues

- Le socle de l'atelier attend l'intégration complète de phase 6. Aucun statut « prêt pour présentation » n'est prononcé.
- Le test 2 de pitch est estimé autour de 3 min 05 s par ASR ; il reste à confirmer à l'écoute. La démonstration 2–3 minutes est une cible, sans répétition humaine mesurée.
- P07 prouve une correction du code ; il ne prouve pas un effet mesuré sur les apprentissages.
- Les contenus historiques S25/S26 restent datés comme sources. S27 : 28 décembre 2026 ; date de S28 à confirmer.
- Le contrôle de motifs n'est pas une garantie exhaustive de confidentialité. Les droits et consentements de l'ensemble de la distribution seront revus avant diffusion.
- L'objectif GitHub Pages et le nom sont confirmés. Le déploiement attend son étape, la source de publication et les contrôles publics ; aucun workflow automatique n'est ajouté.
- « Skydive » a été identifié comme nom voulu par le pilote, mais aucun chemin ou lien de production vérifiable n'a été fourni ou retrouvé. Aucun résultat ne lui est attribué.

## Point d'arrêt exact

Le [prompt maître original, phase 5](../../MODULE-07-Challenge-Automne/Atelier-presentation-seance-27/PROMPT-MAITRE-STANDARD-PITCH-PRESENTATION-PORTFOLIO-SEANCE-27-MODULE-07-CODEX-GITHUB-PAGES-LN-IA-V1.md) impose :

> SOCLE VITE S27 CRÉÉ — CONTRÔLE HUMAIN DE L’ARCHITECTURE REQUIS

Décision attendue : revue de la séparation entre l'atelier et la démonstration, de la charte LN-IA et de l'architecture à onze rubriques. Après cette décision, reprendre à la phase 6 sans recommencer les phases achevées. Son arrêt sera : **CONTENU S27 INTÉGRÉ — REVUE HUMAINE DU FOND REQUISE**.
