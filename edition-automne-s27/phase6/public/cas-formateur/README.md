# Démonstration réelle du pitch S27 — LN-IA

Dossier autonome préparé le 28 décembre 2026 à la demande du Prof. Abderrahman EL HISSE. **Statut : À COMPLÉTER — répétition humaine requise.** Le dépôt séparé choisi est `elhisse-CLPrepas/demonstration-pitch-s27-ln-ia`. GitHub Pages est prévu dans sa phase de publication ; aucune URL publique n’est annoncée comme contrôlée ici.

## Usage local

Ouvrir `index.html` pour la porte d’entrée, puis `secours/index.html` pour les pièces sans réseau. Pour la présentation S25 interactive, depuis ce dossier :

```powershell
python -m http.server 8276 --bind 127.0.0.1
```

Ouvrir http://127.0.0.1:8276/. Arrêter avec Ctrl+C. Aucun paquet ni build nécessaire à cette démonstration statique. Le lecteur de secours fonctionne par ouverture directe ; l’application S25 requiert HTTP. Une copie de ce dossier seule suffit à exécuter le parcours.

## Contenu

- `secours/` : lecteur P07, présentation S25 existante et cinq pièces exactes S26, préservés depuis le secours de phase 3.
- `documents/` : pitch V3, conducteur et réponses ; sources originales conservées dans les dossiers de préparation S27/S26. Les copies de consultation adaptent les liens et les chemins locaux pour fonctionner ici. Cinq fichiers du secours S25 remplacent aussi le chemin absolu historique par un repere relatif ; ces adaptations sont tracees dans les manifestes, sans changer la preuve P07.
- `assets/logo-ln-ia.png` : copie exacte du logo LN-IA confirmé.
- Trois fichiers de pilotage : AGENTS.md, INSTRUCTIONS-PRODUCTION-S27.md et PROMPT-MAITRE-PRODUCTION-S27.md.
- `manifest-provenance.json` : provenance et empreintes. Aucun chemin absolu de disque.

La présentation de l’atelier en onze rubriques reste dans son dossier distinct. Ce projet ne dépend pas de son serveur ni de ses fichiers pour montrer P07.

## Vérité des preuves

Une seule production S25 est montrée. Le diff de P07 prouve une correction du code ; il ne mesure pas les apprentissages. Le build S25 copié n’est pas une reconstruction des deux anciens commits. Ses dates et ses statuts historiques ne définissent pas le calendrier S27/S28 actuel. S27 : 28 décembre 2026 ; S28 : à confirmer.

Pitch : six blocs, cible 3–5 minutes. Le second essai a été estimé autour de 3 min 05 s par reconnaissance automatique ; confirmation humaine attendue. Démonstration : cible 2–3 minutes, temps réel non mesuré. Quatre réponses : cibles 20–40 secondes, mesures à renseigner.

## Git et Pages

Le commit demandé doit contenir uniquement ce dossier et sa liste blanche exacte, sans vidéos, WAV, caches, secrets, node_modules ni modifications de l’atelier. Aucun changement du commit racine S27. Ne pas initialiser ni versionner le parent depuis ce dossier par erreur : toujours vérifier `git rev-parse --show-toplevel`.

Pour Pages, le projet est statique et possède `.nojekyll`. Décider et contrôler la branche/source de publication, les droits de toutes les ressources copiées et les liens avant déploiement. Aucun workflow automatique n’est inclus. Le site sera déclaré publié seulement après vérification publique. Les anciennes mentions « local » des sources décrivent leur état historique.
