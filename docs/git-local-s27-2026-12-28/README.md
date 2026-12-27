# S27 — préparation du commit local du 28 décembre 2026

## Mandat reçu

Le pilote demande : « Prépare un commit local du travail S27, sans secrets ni fichiers hors sujet. Le versionnement distant est demandé : rapporte le commit et arrête avant le push. Ne lance pas la phase 4. »

Cette instruction autorise les opérations locales nécessaires à ce commit : initialiser le dossier qui n’est pas encore un dépôt Git, choisir la branche dédiée, associer l’adresse distante, indexer une liste exacte et créer le commit local. L’arrêt avant push reste impératif. Les autorisations anciennes de l’été ne sont pas réutilisées ; le mandat actuel fonde cette opération.

## État observé avant opération

- Racine : `atelier-seance-27-ln-ia` dans le Module 07 Automne.
- `git status --short` : absence de dépôt Git à cette racine et dans ses ancêtres.
- [Dépôt distant vérifié](https://github.com/elhisse-CLPrepas/atelier-seance-27-ln-ia) : public, aucun contenu ni branche à la vérification ; branche par défaut déclarée `main`, GitHub Pages non activé.
- Identité de commit déjà configurée dans Git ; aucun identifiant d’authentification requis ou affiché pour le commit local.
- Aucun index ni changement suivi préexistant à préserver dans Git ; les fichiers du poste sont conservés à l’identique.

## Sélection exacte

La [liste blanche](liste-blanche.txt) est le seul périmètre autorisé pour l’indexation. Le [contrôle de confidentialité](controle-confidentialite-avant-indexation.json) et les [empreintes de la sélection initiale](empreintes-selection-initiale.json) documentent la préparation. L’identité finale entre liste, index et commit sera contrôlée pendant l’exécution ; le présent fichier décrit la préparation, sans annoncer un commit encore absent.

Sont retenus : instructions S27, documents Automne des phases déjà réalisées, pitchs V2/V3, preuves de répétition et résultats chiffrés sélectionnés, méthodes de calcul, conducteur, réponses, secours P07 complet, captures finales utiles, contrôles et scripts associés.

Sont exclus : ancien site Vite et ressources P04–P05, documents historiques d’été, anciens guides, vidéos et sons sources ou dérivés, transcriptions brutes, relevés d’énergie et journaux, CSV, ZIP, caches, `node_modules`, build racine `dist`, `.env*`, fichiers d’authentification et dossiers privés. Les ressources compilées situées dans le secours P07 sont retenues comme copie de démonstration vérifiable ; le build racine du site historique est exclu.

Les empreintes de tous les fichiers préexistants inspectés hors dépendances sont conservées séparément sur le poste dans `empreintes-avant-versionnement.json`. Cet inventaire local complet ne fait pas partie du commit. Les sorties finales du contrôle de l’index et le rapport portant le hash du commit seront aussi conservés localement après la préparation ; un rapport ne peut pas contenir son propre hash de commit final à l’avance.

## Opérations locales prévues et limites

1. Initialiser Git sur `feat/pitch-presentation-seance-27`, sans créer ou modifier `main`.
2. Déclarer `origin` avec l’URL HTTPS exacte du dépôt fourni, sans identifiant incorporé.
3. Conserver les octets des fichiers en désactivant la conversion automatique de fin de ligne pour ce dépôt uniquement.
4. Indexer les chemins exacts du fichier de liste blanche ; ne jamais utiliser `git add .`.
5. Vérifier l’égalité liste/index, les types d’objets, les empreintes et les alertes de secrets dans les objets réellement indexés ; contrôler les espacements sans réécrire les sources.
6. Créer un unique commit local à partir de cet index ; vérifier son arbre, sa branche et l’absence de modification des fichiers existants.
7. Rapporter le hash et s’arrêter avant tout push.

L’analyse de secrets utilise des motifs connus, les textes, les métadonnées et le contenu XML des DOCX, ainsi que le texte des PDF. Aucune valeur détectée n’est imprimée. Ce contrôle ciblé ne constitue pas une preuve mathématique d’absence de tout secret possible, ni une validation des droits de diffusion des médias.

Les trois captures finales de phase 3 servent de preuves de contrôle. Les captures blanches ou partielles et les dumps DOM temporaires sont exclus. Les liens vers les sources S25/S26 voisines et les médias exclus restent des références locales signalées dans [LIRE-S27-AUTOMNE](../../LIRE-S27-AUTOMNE.md) ; ils ne sont pas présentés comme des ressources publiques de ce dépôt.

Aucune installation, aucun nouveau build, aucune architecture de phase 4, aucune publication, aucune PR et aucune modification d’accès ne sont prévus. Le point d’arrêt demandé est **commit local créé et contrôlé — push non exécuté**. Le statut pédagogique reste **À COMPLÉTER**.
