# Secours local P07 — phase 3 de S27 Automne

Préparé le 28 décembre 2026. Usage local ; aucune publication autorisée ou effectuée par cette livraison.

## Ouvrir le parcours

Pour consulter les preuves sans serveur, ouvrir directement **index.html** dans le navigateur. Les valeurs avant/après, le diff et la provenance sont intégrés dans cette page ; JavaScript et Internet ne sont pas nécessaires à cette lecture.

Pour ouvrir aussi la présentation interactive S25, depuis ce dossier lancer le serveur Python déjà disponible :

```powershell
python -m http.server 8273 --bind 127.0.0.1
```

Ouvrir ensuite `http://127.0.0.1:8273/`. Le serveur est limité à la boucle locale du poste. Aucune installation n’est nécessaire. Si le port est déjà occupé, choisir un autre port libre et adapter l’adresse. Arrêter le serveur avec Ctrl+C après usage.

1. Lire le besoin sur la page de secours.
2. Ouvrir la copie S25, rubrique Livrables, pour montrer le fond ivoire, les cartes blanches et le texte bleu nuit.
3. Fermer l’onglet S25 pour revenir au lecteur de preuves.
4. Montrer le tableau avant/après et la ligne de diff sur le fond.
5. Annoncer le résultat documentaire et la limite sur les apprentissages.

Si l’ouverture interactive échoue, conserver le lecteur de preuves et annoncer : « J’utilise le secours documentaire local ; je montre les pièces de la correction. » Ne pas annoncer une interaction qui n’a pas été exécutée.

## Contenu et provenance

- `production-s25/` : copie identique des 143 fichiers du build S25 trouvé sur le poste ; aucun nouveau build de S25 n’est revendiqué.
- `preuves/` : cinq copies exactes issues de S26 : P07, palette avant, palette après, diff et validation du contenu S26.
- `index.html` : lecteur de secours préparé pour S27, sans script ; ses deux cartes sont des illustrations des variables, pas des captures des anciennes applications.
- `manifest-copies.json` : liste exacte des 148 copies, provenance, taille et empreinte.

Les deux commits de P07 identifient les états du CSS. La copie interactive S25 représente le build actuel disponible, dont l’équivalence complète avec un de ces commits n’est pas établie. La comparaison historique porte sur les pièces CSS et le diff.

La copie conserve les documents, licences de polices, images et liens du build d’origine. Ses calendriers, affiches et statuts sont historiques ; ils ne remplacent pas les décisions actuelles de S27. Le parcours de démonstration se limite à Livrables et aux pièces P07. Les liens externes ne sont pas nécessaires à ce parcours et n’ont pas été contrôlés publiquement.

Le contrôle automatique de secrets a porté sur les fichiers textuels ; il ne constitue pas une revue exhaustive du contenu des PDF, DOCX et images. Les ressources restent locales, et les autorisations de diffusion de l’ensemble ne sont pas prononcées ici.

Consulter le [rapport de phase 3](../../docs/03-rapport-phase3-automne-2026-12-28.md) pour les contrôles réellement effectués et le point d’arrêt. **Statut global : À COMPLÉTER — répétition humaine requise.**
