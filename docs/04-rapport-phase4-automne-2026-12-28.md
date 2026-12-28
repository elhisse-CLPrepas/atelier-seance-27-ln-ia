# S27 Automne — rapport après action, phase 4

**Phase exécutée :** 4 — plan du mini-site, sans code.  
**Date :** 28 décembre 2026, Africa/Casablanca.  
**Pilote :** Prof. Abderrahman EL HISSE.  
**Racine effective :** `D:/ATELIERS-Challenge-100-AUTOMNE/ATELIERS-MODULE-07/atelier-seance-27-ln-ia`.  
**Statut exact de l’atelier : À COMPLÉTER.**

## Autorisation et étape effectivement reprise

Le pilote a confirmé le caractère public des coordonnées auteur et committer, demandé de continuer le versionnement puis la phase 4, et signalé un essai avec un autre outil. Il a ensuite corrigé le nom « SkyDrive » en **Skydive**.

La lecture des fichiers a confirmé que les phases Automne 0 à 3 disposent déjà de leurs livrables. Le plan de phase 4 existant, daté du 31 août, décrit P04–P05 et des mesures estivales. Le site, le guide et les rapports des phases 5 à 8 ne constituent donc pas une édition Automne P07 achevée. La présente intervention crée une nouvelle version du plan, sans réexécuter les phases achevées ni modifier les originaux.

La validation humaine de l’atelier et l’autorisation de phase 4 sont consignées. Elles ne fournissent pas les durées réelles de démonstration et des réponses, ni une validation individuelle de candidat, ni une autorisation de publication Pages.

## Instructions et sources lues

- [AGENTS.md S27](../AGENTS.md), instructions fournies par le pilote et [README racine](../README.md).
- [Prompt maître S27](../../MODULE-07-Challenge-Automne/Atelier-presentation-seance-27/PROMPT-MAITRE-STANDARD-PITCH-PRESENTATION-PORTFOLIO-SEANCE-27-MODULE-07-CODEX-GITHUB-PAGES-LN-IA-V1.md), notamment les deux modes, les neuf écrans, les phases 4–5 et le rapport après action.
- [Diagnostic Automne](00-rapport-diagnostic-automne-v2.md), matrice sources–pitch et rapports récents ; [rapport de phase 3](03-rapport-phase3-automne-2026-12-28.md), conducteur et quatre réponses.
- [Pitch V3](../livrables-s27/pitch-progression-automne-v3.md), [analyse du test 2](02-analyse-test2-pitch-2026-12-27.md) et [fiche de répétition](../livrables-s27/fiche-repetition-apres-test2-2026-12-27.md).
- [Rubriques S26](../../atelier-seance-26-ln-ia/src/data/rubriques.js), [norme visuelle S26](../../atelier-seance-26-ln-ia/docs/07-norme-visuelle-ln-ia.md), README S25/S26 et provenance du portfolio réel et de P07 déjà établis aux phases 0–3.
- [Ancien plan](plan-editorial-mini-site.md), contenu du site racine, calendrier, questions, liens, guide, rapports historiques, package, verrou et configuration Vite.
- [Droits des ressources](../LICENSE-ASSETS.md) et inspection de l’affiche S27 existante.
- Les cinq supports pédagogiques S27, lus lors des phases précédentes, restent les sources du cadrage ; leur statut historique « À VALIDER » et leurs dates contradictoires ne sont pas supprimés par cette reprise.

Le skill de gestion des plugins a été lu pour rechercher un accès à Skydive. La recherche du nom dans les outils connectés et le répertoire des plugins n’a donné aucun résultat. Aucun plugin installé, aucun changement de permission.

## Audit des productions et réutilisation

| Constat | Conséquence |
|---|---|
| Pitch V3 et deux analyses disponibles | Pas de nouveau pitch ni de nouvelle transcription ; maintien des limites de l’analyse automatique. |
| Conducteur et secours P07 disponibles | Réutilisation prévue ; aucune nouvelle copie de la production S25. |
| Site racine : navigation orale historique et exemple P04–P05 | Nouvelle architecture pédagogique en onze rubriques, avec parcours du pitch distinct. |
| Guide existant : S27 le 25 décembre, S28 le 28 décembre, exemple P04–P05 | Conservation historique ; guide Automne à produire en phase 7. |
| Calendrier du site et README divergent des consignes récentes | S27 prévu le 28 décembre ; date S28 explicitement à confirmer. |
| Navigation, présentation, timer, checklist et accessibilité déjà présents | Réutilisation à examiner en phase 5 ; aucune réécriture à cette phase. |
| Node.js v24.12.0, npm 11.6.2 ; Vite déclaré `^7.1.0`, installé et verrouillé `7.3.6` | Aucune nouvelle dépendance proposée ; aucune installation exécutée. |
| Dossier `edition-automne-s27/` absent | Création isolée proposée pour préserver le site racine. |

Concernant **Skydive**, les recherches ciblées de noms et de contenu dans S25–S27 ne permettent pas d’identifier une production comme issue de cet outil. Le chemin ou lien de sortie a été demandé ; aucun n’a été reçu lors de la rédaction. Les fichiers présents ont été examinés sans leur attribuer un auteur supposé. Cet audit local ne certifie pas l’état d’un espace externe inaccessible.

## Fichiers créés

| Fichier | Rôle |
|---|---|
| [Plan de travail V2](../livrables-s27/plan-editorial-mini-site-automne-v2.md) | Créé d’abord dans `livrables-s27/` : architecture, modes, maquettes et registre de liens/visuels/preuves. |
| [Plan dans docs](plan-editorial-mini-site-automne-v2.md) | Copie identique pour la revue et la reprise du pilotage. |
| [Empreintes avant phase 4](controle-phase4-automne-2026-12-28/empreintes-avant-phase4.json) | Inventaire local de 408 fichiers préexistants, hors `.git` et `node_modules`. |
| [Contrôle documentaire](controle-phase4-automne-2026-12-28/controle-documentaire.json) | Onze rubriques, liens, intégrité, état Git et absence de nouveau code applicatif. |
| [Rapport de tentative de push](git-local-s27-2026-12-28/rapport-tentative-push-2026-12-28.md) | Autorisation actualisée, tentative exacte, refus et contrôle distant. |
| `docs/04-rapport-phase4-automne-2026-12-28.md` | Présent rapport. |
| [Contrôle final de la reprise](controle-phase4-automne-2026-12-28/controle-final.json) | Vérification finale des nouveaux documents et de l’état Git. |

**Fichiers préexistants modifiés : aucun.** Aucun fichier supprimé, déplacé ou renommé. Les pitchs, vidéos, livrables canoniques, site et guide historiques, sources S25/S26, Modules 01 à 06, package et verrou sont préservés. Les nouveaux documents restent locaux et non indexés ; aucun nouveau commit.

## Contenu préparé

Le plan décrit les onze rubriques dans l’ordre S25–S26 : Accueil, Livrables, Prérequis, Méthode, Démonstration, Atelier pratique, Prompt maître, Contrôle qualité, Exemple, Préparation de S28, Ressources.

Il prévoit la consultation, la présentation de l’atelier en onze vues et le parcours du pitch en neuf écrans, sans remplacer les rubriques pédagogiques par les six blocs oraux. Les acquis de préparation sont distingués des acquis individuels. Le cas formateur, les modèles candidats et les décisions de présélection sont clairement séparés.

Le parcours démonstratif conserve une seule production S25 et sa correction P07. Les mesures des tests restent des estimations à confirmer : environ 4 min 56 s puis 3 min 05 s de pitch. La démonstration cible 2 min 30 s ; sa durée observée et celles des réponses restent non mesurées.

Les maquettes textuelles couvrent bureau, mobile 360 px et projection 16:9. Le plan précise les commandes clavier, le focus, le chronomètre local sans persistance par défaut, l’impression et les contrôles futurs. La proposition technique réutilise Vite déclaré dans le projet avec une configuration isolée ; elle ne crée pas un second dépôt Git.

## Contrôles et résultats

| Contrôle | Résultat observé |
|---|---|
| Structure | Onze rubriques, noms et ordre attendus ; onze ancres uniques. |
| Copies du plan | Exemplaires `livrables-s27/` et `docs/` strictement identiques. |
| Liens du plan | 48 occurrences locales contrôlées dans les deux exemplaires ; aucune cible de fichier absente. Ce contrôle ne constitue pas une recette des ancres dynamiques dans un navigateur. |
| Préservation locale | 408 fichiers préexistants contrôlés par empreintes : aucun modifié ni absent. |
| Sources de référence | 37 empreintes du diagnostic Automne concordantes ; aucune source modifiée ni absente. |
| État Git | HEAD `467a51563c73c2f08b8922fd998cd3884341711e` inchangé ; index sans changement et fichiers suivis inchangés. |
| Affiche S27 | Inspection visuelle : six repères, durées cibles et formule LN-IA présents ; aucune date d’été visible. Visuel illustratif, pas une preuve du cas P07. |
| Phase suivante | Dossier d’édition non créé ; aucun code de site nouveau, build, preview ou installation exécuté. |

Les liens intégrés pendant cette phase sont uniquement les références Markdown des nouveaux documents. Les liens du futur site, les copies de ressources et le lecteur de documents restent prévus. Les URL publiques pédagogiques ne sont pas revérifiées ici ; leurs états sont signalés dans le plan. L’affiche et le logo disposent d’une autorisation historique d’intégration consignée ; aucune nouvelle publication n’est décidée.

## Versionnement distant : tentative refusée

La confirmation du caractère public des coordonnées a levé le blocage précédent. Le push exact, sans force, vers `origin` a été exécuté avec le code de sortie **1**. Le serveur refuse le format d’objets du dépôt. Diagnostic en lecture seule : dépôt local **SHA‑1**, serveur d’origin annonçant **SHA‑256**. Le connecteur GitHub et `git ls-remote` ne montrent aucune référence distante après cette tentative.

Le commit, sa branche, son contenu et son identité sont conservés. Aucune conversion ni création de commit par l’API. Le [rapport dédié](git-local-s27-2026-12-28/rapport-tentative-push-2026-12-28.md) donne la commande et les limites exactes. Ce blocage du push n’a pas empêché la phase 4 documentaire autorisée.

## Commandes et opérations exécutées

- `git status --short` en premier contrôle, puis lectures ciblées de HEAD, branche, URL d’origin, version Git, format d’objets, index et fichiers suivis ; option `safe.directory` limitée à la racine et aux commandes.
- `Get-Content -Encoding UTF8`, `rg --files`, `rg -n`, inventaires de chemins et lecture des métadonnées package ; `node --version` et `npm.cmd --version`.
- Lecture des branches distantes via le connecteur GitHub ; `git push origin 467a51563c73c2f08b8922fd998cd3884341711e:refs/heads/feat/pitch-presentation-seance-27`, sans force ; puis `git ls-remote --symref origin`.
- Diagnostic de négociation Git : capture en mémoire, extraction du seul format annoncé et du protocole ; aucune trace brute ni secret affiché.
- Python standard pour empreintes, liens, copie exclusive et contrôles ; PowerShell avec création exclusive UTF-8 pour les nouveaux documents.
- Inspection de l’image existante avec l’outil de lecture d’image ; recherche du nom Skydive dans le répertoire des plugins.

Plusieurs lectures dans le bac à sable ont échoué au démarrage du helper ; elles ont été relancées hors du bac à sable avec le mécanisme d’autorisation. L’écriture initiale du plan par `apply_patch` a également échoué ; la création exclusive UTF-8 a ensuite réussi. Ces incidents n’ont pas entraîné d’écrasement de fichier.

## Limites et décisions humaines

Restent non vérifiables : provenance et contenu d’un résultat Skydive non localisé, qualités vocales et maîtrise orale non évaluées par les repères ASR, durée de démonstration, temps des réponses, date S28, comportement du futur site et conformité de son futur PDF.

Risques à surveiller : mélange entre exemples d’été et d’automne, transfert abusif d’une validation S26 à un candidat, copie d’un ancien calendrier dans un visuel, lien de build dépendant d’un dossier externe, utilisation du plan comme preuve d’une interface déjà testée. Les fichiers de pilotage Automne proposés devront reprendre ces limites et les décisions actuelles.

Le [prompt maître, phase 4](../../MODULE-07-Challenge-Automne/Atelier-presentation-seance-27/PROMPT-MAITRE-STANDARD-PITCH-PRESENTATION-PORTFOLIO-SEANCE-27-MODULE-07-CODEX-GITHUB-PAGES-LN-IA-V1.md) impose « Ne pas coder » puis :

> PLAN DU MINI-SITE PRÊT — AUTORISATION EXPLICITE REQUISE POUR VITE ET LES DÉPENDANCES

La prochaine décision porte sur **la phase 5 et la réutilisation de Vite déjà présent**, selon le plan concret fourni ; aucune installation supplémentaire n’est prévue. La résolution du blocage Git, la date S28 et la localisation du résultat Skydive sont des points distincts. Aucune autorisation de PR, fusion ou Pages n’est déduite de cette reprise.

**Phase 4 préparée ; arrêt avant phase 5. Statut exact : À COMPLÉTER.**

L’IA assiste. L’humain pilote, contrôle et décide.
