# Atelier S27 Automne — phase 6

Le pilote a validé la phase 5 et ses productions le 28 décembre 2026. Cette édition intègre le contenu des onze rubriques, le pitch du formateur en neuf écrans, les preuves P07, les quatre réponses, un chronomètre local et un journal téléchargeable.

**Statut : À COMPLÉTER — revue humaine du fond requise.** Le guide Automne est prévu en phase 7 ; les répétitions humaines restent à mesurer.

## Lancement

Depuis la racine du dossier S27 :

```powershell
npm run build -- --config edition-automne-s27/phase6/vite.config.js
npm run preview -- --config edition-automne-s27/phase6/vite.config.js
```

Ouvrir http://127.0.0.1:8277/. Ctrl+C arrête le serveur. Aucune installation. Vite est réutilisé depuis le projet racine. Les styles et polices du socle validé sont importés sans modification ; le build produit un dossier dist autonome avec des chemins relatifs.

La phase 5 reste intacte dans le dossier parent. Cette sous-édition évite l'écrasement des productions validées. Le serveur de prévisualisation utilise un port distinct.

## Démonstration séparée et secours

Le dépôt indépendant de la démonstration reste `demonstration-pitch-s27-autonome/`, commit `1138bac3620b38324948091961f40ea2ed45d512`. Aucun changement n'y est apporté.

`public/cas-formateur/` est une copie de distribution de ses 175 fichiers versionnés, pour assurer l'autonomie du secours. Ce n'est pas un second dépôt source. Les fichiers historiques gardent leurs dates et statuts ; ils ne changent pas le statut actuel de cette édition. Le manifeste `public/provenance-phase6.json` relie chaque copie à sa source.

Après build, ouvrir directement `dist/cas-formateur/secours/index.html` pour le lecteur documentaire sans réseau. Le mini-site et l'application S25 interactive se consultent via HTTP local.

## Utilisation

- Consultation : onze rubriques, sommaire et précédent/suivant.
- Présentation de l'atelier : onze vues synthétiques ; « Consulter cette rubrique » revient aux détails.
- Pitch : ouverture, six blocs, questions et ressources ; les notes reprennent exactement les six blocs V3.
- Flèches, Page précédente/suivante, Début/Fin et espace permettent la navigation hors champs et boutons. Échap quitte le mode présentation et rend le focus.
- Plein écran sur clic seulement. Aucun défilement automatique.
- Chronomètre : pitch, démonstration et réponse ont des compteurs distincts. Changer de catégorie met le précédent en pause. Les étapes sont marquées sur action.
- Journal : ajouter la mesure avec une correction, puis télécharger avant rechargement. Aucun stockage persistant ni compte.
- Les cibles et repères ASR ne sont jamais enregistrés comme résultats réels.

## Pilotage et suite

Lire [AGENTS.md](AGENTS.md) et [le prompt de phase 6](public/pilotage/PROMPT-MAITRE-PHASE6-S27.md).

Arrêt : **CONTENU S27 INTÉGRÉ — REVUE HUMAINE DU FOND REQUISE**.
Après cette revue : phase 7, guide Markdown → HTML imprimable → PDF contrôlé. La phase 8 porte ensuite sur la recette complète et les répétitions humaines. Aucun push, PR, fusion ou déploiement n'est effectué par cette intégration.
