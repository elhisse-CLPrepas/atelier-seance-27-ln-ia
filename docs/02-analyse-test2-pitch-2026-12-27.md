# S27 Automne — analyse du test 2 et comparaison des deux essais

**Pilote :** Prof. Abderrahman EL HISSE.  
**Date de référence de l’essai :** 27 décembre 2026, selon le fichier et le contexte fournis par le pilote.  
**Périmètre :** répétition du pitch, phase 2.  
**Statut exact : À COMPLÉTER.**

## Résultat principal

Le test 2 dure **3 min 09,03 s au total**. Le pitch est repéré entre environ **00:02 et 03:07**, soit **3 min 05 s**, contre **4 min 56 s** au premier essai. La réduction estimée est de **1 min 51 s**, soit **37,44 %** sur les durées de pitch non arrondies.

Les six blocs sont retrouvés dans l’ordre par rapprochement entre la reconnaissance automatique et le script V3. Le besoin et la production sont nettement plus courts ; ensemble, ils représentent environ **56,5 secondes** de la réduction estimée. Les passages sur la correction de palette, la limite concernant les apprentissages et la responsabilité humaine restent identifiables.

**La priorité devient de stabiliser la restitution et de laisser comprendre les preuves.** Le texte n’a plus besoin d’être raccourci pour atteindre la plage de trois à cinq minutes. La cible antérieure de 4 min 15 s était un repère de préparation, pas une durée obligatoire à remplir.

## Nature du fichier et limites de l’analyse

Le [fichier fourni](../test2-pitch-27-décemnbre-2026.mp4) porte l’extension `.mp4`, mais l’inspection locale trouve **une piste audio AAC mono, sans piste vidéo**. Video Understanding a refusé son décodage comme vidéo ; l’analyse a donc utilisé l’audio extrait localement avec les outils déjà installés.

Le modèle n’a pas écouté directement le son. Les repères proviennent d’une reconnaissance vocale Windows en français, puis d’un rapprochement avec le texte préparé. Cette reconnaissance contient des erreurs, notamment sur les noms, les sigles et certaines formulations. Elle ne permet pas de certifier le verbatim, la prononciation, l’intonation ou la fluidité. Une erreur du moteur n’est pas imputée à l’orateur.

Il n’y a pas d’image à commenter pour ce deuxième fichier : regard, posture, support affiché et démonstration visuelle ne sont pas évaluables. La comparaison porte sur les durées et les thèmes repérés, avec les réserves ci-dessus.

## Durées comparées des six étapes

Les repères sont ceux du lecteur du fichier audio. Les bornes sont arrondies à la seconde ; les durées affichées sont les différences entre ces bornes arrondies. Les pauses intermédiaires sont comprises. Les valeurs détaillées et les ancrages dans la reconnaissance sont conservés dans [comparaison.json](../analyse-pitch-test2-2026-12-27/comparaison.json).

| Étape | Test 1, estimation | Test 2, repère proposé | Test 2, estimation | Réduction arrondie |
|---|---:|---|---:|---:|
| 1. Activité ou sujet | 35 s | 00:02 → 00:27 | 25 s | 10 s |
| 2. Besoin traité | 50 s | 00:27 → 00:49 | 22 s | 28 s |
| 3. Production principale | 54 s | 00:49 → 01:14 | 25 s | 29 s |
| 4. Progression avant/après | 55 s | 01:14 → 01:54 | 40 s | 15 s |
| 5. Méthode avec l’IA | 53 s | 01:54 → 02:31 | 37 s | 16 s |
| 6. Prochaine étape | 49 s | 02:31 → 03:07 | 36 s | 13 s |
| **Total du pitch** | **4 min 56 s** | **00:02 → 03:07** | **3 min 05 s** | **1 min 51 s** |

Calcul détaillé du test 2 : **2,04 s avant le texte + 185,04 s de pitch estimé + 1,954687 s après le dernier segment reconnu = 189,034687 s de PCM extrait**. La durée du conteneur est affichée à 189,03 s par FFmpeg. La fin retenue conserve le dernier segment reconnu dans son ensemble ; le dernier phonème reste à confirmer à l’écoute.

Pour les fichiers complets, la différence est d’environ **1 min 53,33 s** : 302,36 s contre 189,03 s. Cette différence inclut les amorces et fins d’enregistrement ; elle est distincte de la réduction du pitch lui-même.

Les décimales des repères assurent la reproductibilité du calcul, pas une précision sémantique garantie. Le premier essai inclut des annonces de blocs dans son chapitrage ; le deuxième est rapproché des débuts de paragraphes de la V3. Les textes et les conditions d’enregistrement diffèrent. Il serait donc injustifié d’attribuer toute la réduction au seul débit, à une diminution des hésitations ou à une meilleure maîtrise.

## Améliorations étayées par les repères

| Élément retrouvé | Repères du test 2 | Commentaire et portée |
|---|---|---|
| Continuité S25 → S26 | Environ 00:02–00:27 | Le contexte du Challenge et le portfolio issu des preuves S25 restent identifiables dans une ouverture plus courte. |
| Besoin directement formulé | Environ 00:27–00:49 | Les supports cohérents, les preuves consultables et la vérification sont retrouvés. Ce bloc est fortement resserré par rapport au premier essai. |
| Production reliée à une preuve | Environ 00:49–01:14 | Le support, l’index et la comparaison de deux états apparaissent. L’identifiant P07 est mal reconnu automatiquement et doit être confirmé à l’écoute. |
| Avant/après conservé | Environ 01:14–01:41 | Le passage du fond sombre à la palette claire et le contrôle des pièces restent repérables. La réduction ne semble pas avoir supprimé ce cœur de démonstration verbale. |
| Limite réelle conservée | Environ 01:41–01:53 | Le changement de code est distingué de la mesure des apprentissages. Ce point essentiel de vérité demeure identifiable. |
| Autorité humaine et portée de la validation | Environ 01:54–02:25 | La décision pédagogique, la Preuve 26 et la limite de la validation du dispositif sont retrouvées. La date précise est brouillée dans la sortie automatique ; le script conserve le 25 décembre 2026. |
| Prochaine étape et formule finale | Environ 02:31–03:07 | La démonstration, le secours local, la répétition et la formule LN-IA sont repérés jusqu’à la fin. |

Ces correspondances indiquent que le test 2 s’appuie sur la V3, sans certifier une lecture mot pour mot. La V3 comporte 399 mots selon le comptage documenté ; ce nombre n’est pas présenté comme un comptage des mots réellement prononcés.

## Ajustements recommandés pour le prochain passage

1. **Conserver le contenu de la V3.** La durée estimée est dans la plage demandée, mais proche du minimum de trois minutes. Il n’est pas utile de chercher une nouvelle réduction systématique.
2. **Marquer les transitions clés.** Prévoir une courte pause après « Voici le changement », après la limite sur les apprentissages et avant la formule finale. Les passages à travailler se situent autour de 01:14, 01:50 et 03:01. Ces pauses sont des propositions de restitution ; l’analyse n’établit pas qu’elles manquent toutes dans l’enregistrement.
3. **Faire vérifier les repères par un auditeur.** Demander ce qu’il a compris de P07, S25, S26 et de la date de validation. La reconnaissance les brouille ; cela désigne un contrôle utile, sans diagnostiquer une mauvaise prononciation. Une formulation possible est « la preuve P zéro sept » lors de sa première mention.
4. **Actualiser l’engagement final.** Après deux essais, remplacer l’intention générale de simplifier encore par l’objectif de stabiliser le pitch, répéter la démonstration et tester le secours. Une formulation proposée figure dans la [fiche de répétition](../livrables-s27/fiche-repetition-apres-test2-2026-12-27.md).
5. **Mesurer la compréhension en plus du temps.** Après le passage, demander à un auditeur de résumer le besoin, la correction et la limite. Consigner ce qu’il a effectivement compris avant de conclure à une amélioration pédagogique.

Un repère facultatif de **3 min 15 à 3 min 30** peut laisser davantage de place aux pauses et aux explications, tout en restant dans la consigne de trois à cinq minutes. Il s’agit d’une proposition pour le prochain essai, pas d’une durée obtenue ou d’un besoin de remplir le temps. L’écoute humaine peut aussi confirmer que le passage actuel est déjà suffisamment intelligible à environ 3 min 05 s.

## Vérification humaine ciblée

| Fenêtre à réécouter | Vérification |
|---|---|
| 00:00–00:08 | Début retenu à 00:02,04. |
| 00:24–00:31 | Entrée dans le besoin à 00:26,58. |
| 00:47–00:54 | Entrée dans la production à 00:49,44. |
| 01:11–01:20 | Début de l’avant/après à 01:14,46. |
| 01:50–01:59 | Passage de la limite à la méthode à 01:53,55 ; le premier mot de ce bloc est mal reconnu. |
| 02:28–02:40 | Entrée dans « Après cet essai… » à 02:30,78. Une répétition est suggérée par l’ASR dans cette zone ; ne la retenir comme observation qu’après écoute. |
| 03:00–03:09 | Formule finale et fin retenue à 03:07,08. |

Ces fenêtres sont des aides de contrôle, pas des intervalles statistiques de confiance. Le détecteur d’énergie a également relevé des plages faibles autour de 00:32–00:33 et 02:08–02:09. Elles ne suffisent pas à caractériser une hésitation ; les conditions d’enregistrement diffèrent du premier test.

## Preuves, conservation et contrôles

Sources utilisées : [AGENTS.md](../AGENTS.md), [pitch V3](../livrables-s27/pitch-progression-automne-v3.md), [analyse du premier essai](02-analyse-lecture-pitch-2026-12-27.md), [repères du test 1](../analyse-pitch-2026-12-27/chronometrage.json), fichier du test 2 et ses [métadonnées locales](../analyse-pitch-test2-2026-12-27/source.json). Les faits du portfolio restent ceux de la matrice déjà validée ; aucune nouvelle validation S25 ou S26 n’est attribuée au pilote.

Créations de ce travail :

- Le présent rapport comparatif.
- [Fiche de répétition après le test 2](../livrables-s27/fiche-repetition-apres-test2-2026-12-27.md).
- [Copie de travail Preuve 27, essai 2](../livrables-s27/preuve-27-essai2-2026-12-27.md).
- [Dossier technique du test 2](../analyse-pitch-test2-2026-12-27/README.md) : inspection du média, métadonnées, empreintes, WAV dérivé, reconnaissance brute, relevé d’énergie, script de comparaison, résultats et contrôle final.

Commandes et opérations : `git status --short` en lecture seule (dossier non reconnu comme dépôt Git) ; lecture des fichiers avec PowerShell ; tentative de métadonnées Video Understanding, refusée ; inspection et extraction FFmpeg avec `-n` ; reconnaissance continue via le script local déjà présent et le moteur français `MS-1036-80-DESK` ; détection de plages de faible énergie ; calculs Python standard ; création des documents par `apply_patch` ; contrôle des liens et des empreintes.

La reconnaissance a atteint la fin du flux sans annulation ni erreur technique. Aucun texte préparé n’a été fourni au moteur : le rapprochement avec la V3 a été fait ensuite. Les fichiers initiaux, le test 1, la V3 et leurs rapports ont été préservés, empreintes contrôlées. Aucune V4 complète n’a été créée : les ajustements proposés portent sur la restitution et une phrase de conclusion.

Aucune installation, modification des sources S25–S26, écriture Git, publication ou nouvelle phase du mini-site. Les fichiers techniques ne sont pas destinés à une diffusion automatique. Les droits et consentements de diffusion ne sont pas validés par cette analyse.

## Décisions restantes

Le pilote confirme les repères à l’écoute et choisit les ajustements de restitution. La qualité vocale, la compréhension réelle par le public, la maîtrise sans lecture, la démonstration et le fonctionnement du secours local restent à vérifier. L’amélioration mesurée concerne la durée ; les autres acquis doivent être documentés par leur propre contrôle.

La demande d’analyse comparative est traitée. Le point d’arrêt de [AGENTS.md](../AGENTS.md), « S’arrêter après chaque phase du prompt maître », maintient la préparation détaillée de la démonstration dans sa phase propre.

**Statut exact : À COMPLÉTER — réduction de durée documentée, six thèmes repérés, confirmation à l’écoute et validation humaine attendues.**
