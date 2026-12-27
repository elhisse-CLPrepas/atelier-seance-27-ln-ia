# S27 Automne — Rapport de rédaction du pitch

**Phase exécutée :** 2 — script du pitch du formateur.  
**Date de référence :** 26 décembre 2026, Africa/Casablanca.  
**Pilote humain :** Prof. Abderrahman EL HISSE.  
**Statut exact : À COMPLÉTER.**

## Décision reçue

Le pilote a écrit : « bravo ,je valide et je souhaite passer à la rédaction du pitch » après la remise de la matrice Automne. La matrice est donc validée et la rédaction du script est autorisée. Cette décision est conservée ici sans modifier le rapport historique de la phase 1, qui décrivait l’attente de validation au moment de sa création.

Racine : `D:/ATELIERS-Challenge-100-AUTOMNE/ATELIERS-MODULE-07/atelier-seance-27-ln-ia`.

## Résultat produit

Le pitch est rédigé à la première personne pour le formateur, en six blocs : activité, besoin, production, progression, méthode avec l’IA et prochaine étape. Des transitions sont incluses dans le texte oral. La production centrale est la présentation S25 ; la preuve P07 documente sa correction de palette.

Le texte distingue le pilotage humain, le travail de l’assistant et le contrôle documentaire réalisé en phase 1. Il ne fait pas dire au pilote qu’il a personnellement exécuté un contrôle Git non établi par les sources. La validation S26 du 25 décembre est reprise avec son périmètre : contenu du dispositif, sans certification individuelle.

La limite principale est explicite : les pièces établissent un changement de code ; elles ne mesurent pas les apprentissages des participants. Les actions restantes — répétition, démonstration et secours — sont formulées au futur.

## Fichiers créés

1. [Copie de travail du pitch dans livrables-s27](../livrables-s27/pitch-progression-automne-v2.md), créée en premier, conformément à AGENTS.md.
2. [Script de rédaction dans docs](02-script-pitch-automne-v2.md), copie identique du texte précédent.
3. `docs/02-rapport-redaction-pitch-automne-v2.md`, présent rapport.

Le suffixe `automne-v2` prolonge le nommage du cadrage et de la matrice. Il identifie la nouvelle édition ; il ne prétend pas qu’une première répétition ou une seconde rédaction orale ont été réalisées. Il s’agit de la première rédaction orale Automne issue de la matrice validée.

Aucun fichier préexistant modifié, écrasé, supprimé ou déplacé. Les livrables canoniques, le portfolio source, les références S25–S26, les instructions et les Modules 01 à 06 restent préservés. Les adaptations futures devront garder les deux exemplaires du pitch concordants.

## Sources et instructions utilisées

- [AGENTS.md S27](../AGENTS.md), notamment vérité, six blocs, copies de travail et points d’arrêt.
- [Prompt maître, phase 2](../../MODULE-07-Challenge-Automne/Atelier-presentation-seance-27/PROMPT-MAITRE-STANDARD-PITCH-PRESENTATION-PORTFOLIO-SEANCE-27-MODULE-07-CODEX-GITHUB-PAGES-LN-IA-V1.md), relu pour les obligations de rédaction et le point d’arrêt.
- [Matrice Automne validée](01-matrice-sources-pitch-automne-v2.md), relue intégralement.
- [Portfolio S26](../../atelier-seance-26-ln-ia/demonstration-portfolio-s26/public/documents/01-portfolio-professionnel-v1.md), parties 1 à 9, et [Preuve 26](../../atelier-seance-26-ln-ia/demonstration-portfolio-s26/public/documents/02-preuve-26.md), relus pour le récit et les rôles.
- Preuves P01, P03, P06, P07, avant/après, décision du 25 décembre et consigne de préparation S27 : contenus lus dans les phases précédentes, utilisés selon la matrice ; références placées sous les blocs concernés.
- [Contrôle de phase 1](01-controle-sources-pitch-automne-v2.json), utilisé pour citer exactement la vérification documentaire déjà exécutée. Cette vérification Git n’est pas présentée comme un nouveau test de phase 2.

## Contrôles documentaires effectués

| Contrôle | Résultat observé |
|---|---|
| Structure orale | Six blocs présents une seule fois, dans l’ordre attendu. |
| Première personne et transitions | Rédaction au nom du pilote ; transitions intégrées entre les blocs. |
| Longueur du texte prononcé | 512 mots selon le comptage décrit ci-dessous. |
| Répartition des mots | Activité 74 ; besoin 74 ; production 78 ; progression 100 ; méthode 97 ; prochaine étape 89. |
| Répartition cible des temps | 40 + 40 + 40 + 55 + 50 + 45 secondes = 270 secondes, soit 4 min 30 s. |
| Durée réellement mesurée | Non renseignée : aucune répétition humaine observée. |
| Références du script | 20 liens locaux accessibles dans chacun des deux exemplaires. |
| Concordance des exemplaires | Identité des octets vérifiée après création de la copie dans docs. |
| Matrice validée | Empreinte identique à celle conservée dans le contrôle de phase 1. |
| Sources de phase 1 | 21 fichiers comparés à leurs empreintes de référence ; aucun changement constaté. |

Méthode de comptage : seuls les paragraphes situés entre les repères `oral-bloc-N-debut` et `oral-bloc-N-fin` sont comptés. Les titres, tableaux, annotations, liens et instructions de répétition sont exclus. Les mots reliés par apostrophe ou trait d’union sont comptés comme une unité. Ce comptage ne mesure pas la durée de parole ; celle-ci dépendra du débit et des pauses du pilote.

Relecture éditoriale : les affirmations importantes sont reliées aux sources sous chaque bloc ; les références sont hors texte oral. Aucune mesure de répétition historique n’est reprise. Aucun gain commercial, résultat d’apprentissage, durée réelle, état de secours opérationnel ou publication S27 n’est annoncé.

## Commandes et opérations exécutées

- `git status --short` dans S27 : dossier non reconnu comme dépôt Git, comme lors des phases précédentes.
- `Get-Content -Encoding UTF8` : lectures du cadrage de phase 1, des instructions, du portfolio, de la Preuve 26 et du protocole de phase 2.
- `Test-Path` : vérification de l’absence des trois noms de sortie avant création.
- `apply_patch` : création exclusive des nouveaux documents Markdown.
- Python standard : lecture du script, extraction des six blocs, comptage, contrôle de la somme des temps cibles, création exclusive de la copie avec le mode `xb`, comparaison des exemplaires, contrôle des liens locaux et des empreintes des sources.

Aucune installation, commande de build, exécution de preview, opération Git d’écriture ou publication. Aucun nouveau visuel ou média intégré.

## Lecture humaine et phase suivante

Le pilote doit lire le texte à voix haute, noter la durée réelle et relever le passage à simplifier. Un tableau vierge est prévu dans le script. La cible demeure 3 à 5 minutes. La durée cible de 4 min 30 s n’est pas une mesure observée.

La validation de ce script reste à prononcer après relecture. La phase 3 préparera le parcours détaillé de démonstration, les quatre réponses et le secours local ; elle n’a pas été exécutée pendant cette phase. Les onze rubriques de la présentation complète restent celles du cadrage validé.

Éléments encore non vérifiables : fluidité orale et durée réelle, maîtrise de la démonstration, fonctionnement du secours autonome, rendu navigateur, accessibilité et affichage en projection du futur support. Les liens actuels restent des liens de travail entre dossiers. Les droits des médias seront contrôlés sur les ressources effectivement retenues pour la future diffusion.

La date S28, l’horaire et le lien de connexion S27 restent à confirmer. Le pitch ne contient pas d’annonce de finale. La contradiction de date signalée dans le cadrage reste à traiter dans la mise à jour des instructions, sans réécriture des sources historiques.

Point d’arrêt appliqué : AGENTS.md, « S’arrêter après chaque phase du prompt maître », et phase 2, « SCRIPT PITCH V1 PRÊT — LECTURE ET CHRONOMÉTRAGE HUMAINS REQUIS ».

**Statut exact : À COMPLÉTER. Phase 2 rédigée et contrôlée documentairement ; lecture et chronométrage humains attendus.**
