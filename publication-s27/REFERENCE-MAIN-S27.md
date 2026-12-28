# Référence main — présentation complète de l'atelier S27

Décision du pilote, 28 décembre 2026 : inscrire les deux répétitions effectuées le 27 décembre 2026 et définir main comme la présentation complète de l'atelier.

## Périmètre de main

main désigne la version complète de l'atelier Automne issue du commit dd4beaf, enrichie du journal des deux répétitions. La référence comprend les onze rubriques dans l'ordre validé, les styles et le logo LN-IA, le pitch en six blocs, quatre questions, les preuves P07 et S25/S26, le guide PDF validé et le secours local.

- Source de l'application : edition-automne-s27/phase8.
- Styles partagés : edition-automne-s27/src.
- Build : edition-automne-s27/phase8/dist.
- Guide validé : output/pdf/guide-s27-automne-2026-12-28.pdf.
- [Journal du 27 décembre](../livrables-s27/phase8-automne/journal-repetitions-27-decembre-2026.md).
- [Complément de Preuve 27](../livrables-s27/phase8-automne/preuve-27-repetitions-27-decembre-2026.md).
- [Entrée du dépôt](../.github/README.md).

La démonstration indépendante garde son dépôt et son site propres. main porte le support complet de l'atelier, pas seulement cette démonstration.

## Git et Pages

Le dépôt GitHub a été recréé en SHA-1 au nom demandé ; le dépôt SHA-256 initial est conservé sous atelier-seance-27-ln-ia-sha256-conserve. Le blocage de compatibilité précédent est résolu.

Les ajouts sont committés sur feat/pitch-presentation-seance-27, puis main est initialisée sur ce commit contrôlé à la demande du pilote et définie comme branche par défaut. Les commits 467a515 et dd4beaf sont conservés dans l'historique. Aucune fusion automatique ni réécriture.

Pages est configuré en mode workflow ; .github/workflows/pages-s27.yml est manuel et limité à main. Il construit la présentation complète à partir de la configuration Vite phase8. La définition de main et la configuration ne prouvent pas un déploiement public. Aucun déclenchement automatique sur push n'est ajouté.

## État pédagogique

Deux répétitions de pitch du 27 décembre sont effectuées et consignées. Leurs durées ASR restent à confirmer à l'écoute. Démonstration, quatre réponses et troisième essai restent à documenter ; les modèles vierges sont conservés pour les candidats.

**Statut : À COMPLÉTER.** Le pilote conserve la décision de validation individuelle.
