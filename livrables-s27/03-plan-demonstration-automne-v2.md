# S27 Automne — conducteur de démonstration P07

**Pilote :** Prof. Abderrahman EL HISSE.  
**Phase :** 3 — démonstration et questions.  
**Date :** 28 décembre 2026.  
**Statut : À COMPLÉTER — répétition humaine requise.**  
**Durée cible :** 2 à 3 minutes ; parcours proposé de **2 min 30 s**.  
**Durée observée de cette démonstration :** non mesurée.

La validation humaine de l’atelier est confirmée dans le message de reprise du 28 décembre. Le présent conducteur met en œuvre la suite du pitch V3 ; il reste à répéter. Les durées des deux essais de pitch ne sont pas des durées de démonstration.

## Une seule production, une seule correction

Production : **la présentation S25**, dont la correction de palette est documentée par **P07**. Le portfolio S26 fournit le récit et la provenance ; il n’est pas une seconde production à parcourir pendant la démonstration.

Message à montrer : « Je peux retrouver une correction, comparer les deux états et expliquer exactement ce que cette preuve établit. »

Ouvrir le [secours P07](../demonstration-pitch-s27/secours-p07-2026-12-28/index.html) et suivre son [README de lancement](../demonstration-pitch-s27/secours-p07-2026-12-28/README.md). Le lecteur de preuves fonctionne directement depuis le disque ; la présentation interactive S25 utilise le serveur HTTP local indiqué dans le README.

## Parcours de 2 min 30 s — temps cibles

| Étape | Repère cible | Action visible | Formulation proposée |
|---|---|---|---|
| 1. Besoin — 15 s | 0:00 → 0:15 | Montrer « Besoin et ouverture » sur le lecteur. | « Je veux montrer comment une correction du support S25 peut être retrouvée et expliquée. Le besoin documenté était de retrouver la palette claire LN-IA. » |
| 2. Ouverture — 25 s | 0:15 → 0:40 | Ouvrir la copie locale S25, rubrique Livrables. | « Voici la présentation S25 disponible sur ce poste. Je montre cette seule production. Ses dates restent celles du document source. » |
| 3. Élément essentiel — 25 s | 0:40 → 1:05 | Désigner le fond, une carte et le texte dans la copie S25. Fermer cet onglet pour revenir au lecteur. | « Je regarde un détail précis : la palette. Le fond ivoire, les cartes blanches et le texte bleu nuit sont visibles dans cette copie actuelle. Je reviens aux pièces qui documentent la correction. » |
| 4. Correction — 40 s | 1:05 → 1:45 | Aller à « Avant / après », montrer le tableau puis les lignes de diff sur `--background`. | « L’extrait avant déclare le fond `#06111f`. L’extrait après déclare `#f7f5ef`. Dans le diff, la ligne supprimée précède la nouvelle valeur. Ces cartes illustrent les variables ; ce ne sont pas des captures des anciennes applications. » |
| 5. Résultat observé — 25 s | 1:45 → 2:10 | Montrer la provenance P07 et les repères `0bf2b15` / `04fe206`. | « Les deux états et leur différence sont conservés. Leur correspondance avec Git a été vérifiée dans la préparation S27. Le constat porte sur le changement du code ; l’ouverture de la copie actuelle constitue un contrôle distinct. » |
| 6. Limite — 20 s | 2:10 → 2:30 | Afficher la limite dans « Résultat observable et limite ». | « Cette preuve ne mesure pas les apprentissages des participants. Chaque participant devra expliquer et montrer une correction de sa propre production. » |

Ces formulations sont proposées à la répétition. Si un élément annoncé comme visible ne l’est pas sur le poste réel, décrire le constat réel et utiliser le secours documentaire. Aucun succès d’ouverture n’est à réciter par anticipation.

## Ce que la démonstration établit

- Les pièces avant, après et diff portent sur une correction réelle du CSS S25.
- Le [contrôle de phase 1](../docs/01-controle-sources-pitch-automne-v2.json) a rapproché ces pièces des deux états Git.
- Le [manifeste du secours](../demonstration-pitch-s27/secours-p07-2026-12-28/manifest-copies.json) conserve les empreintes des copies et leur provenance.
- La copie interactive est le build S25 trouvé sur le poste. Elle n’est pas présentée comme une reconstruction des deux versions historiques ni comme un nouveau build.
- Le [rapport de phase 3](../docs/03-rapport-phase3-automne-2026-12-28.md) indique les contrôles effectivement réalisés sur ce secours.

## Préparation du poste

Fermer les comptes et onglets personnels, masquer les notifications visibles, ouvrir seulement le lecteur de preuves et la copie S25. Agrandir les textes si nécessaire. Préparer un chronomètre séparé. Ouvrir la rubrique Livrables avant l’arrivée du public et vérifier le retour au lecteur.

Le parcours utilise uniquement les fichiers du nouveau dossier de secours. Il ne demande aucun accès GitHub, compte personnel, clé d’API ou téléchargement pendant le passage. Les liens publics conservés dans la copie source sont hors parcours.

## Bascule de secours

Si le serveur ou la présentation interactive ne fonctionne pas :

1. Ouvrir directement le fichier `index.html` du secours.
2. Annoncer : « J’utilise le secours documentaire local ; je montre les pièces de la correction. »
3. Montrer les valeurs avant/après et le diff intégrés à cette page.
4. Expliquer le résultat documentaire et la limite, sans prétendre avoir exécuté une interaction indisponible.

La page n’a aucun script ni ressource distante indispensable. Les pièces sont également conservées dans `preuves/`. La disponibilité technique du secours ne remplace pas sa maîtrise par le pilote sur le poste de projection.

## Répétitions à consigner

| Essai | Date | Durée réellement observée | Écart ou incident | Correction suivante |
|---|---|---|---|---|
| 1 | À renseigner | Non mesurée | À renseigner | À renseigner |
| 2 | À renseigner | Non mesurée | À renseigner | À renseigner |
| 3 | À renseigner | Non mesurée | À renseigner | À renseigner |

Les essais de pitch du 27 décembre restent conservés dans leurs rapports : environ 4 min 56 s puis 3 min 05 s, repères automatiques à confirmer. Ils ne remplissent pas ce tableau de démonstration.

## Sources

[Matrice Automne](../docs/01-matrice-sources-pitch-automne-v2.md) ; [P07](../demonstration-pitch-s27/secours-p07-2026-12-28/preuves/P07.md) ; [palette avant](../demonstration-pitch-s27/secours-p07-2026-12-28/preuves/palette-avant.css) ; [palette après](../demonstration-pitch-s27/secours-p07-2026-12-28/preuves/palette-apres.css) ; [diff exact](../demonstration-pitch-s27/secours-p07-2026-12-28/preuves/correction-palette.diff) ; [quatre réponses](04-questions-reponses-automne-v2.md).

**Point d’arrêt : DÉMONSTRATION ET QUESTIONS PRÊTES — RÉPÉTITION HUMAINE REQUISE.**
