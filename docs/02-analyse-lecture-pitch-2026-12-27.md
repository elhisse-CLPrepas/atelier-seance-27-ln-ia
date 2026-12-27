# S27 Automne — analyse de l’essai de pitch du 27 décembre 2026

**Pilote :** Prof. Abderrahman EL HISSE.  
**Date de l’essai :** 27 décembre 2026, déclarée par le pilote.  
**Périmètre :** retour sur la répétition de phase 2 et proposition de texte optimisé.  
**Statut exact : À COMPLÉTER.**

## Résultat et degré de certitude

Le fichier vidéo dure **5 min 02,36 s**. Le pitch, du « Bonjour » du script jusqu’à la fin conservatrice du dernier segment reconnu, est estimé à **4 min 55,80 s**, soit environ **4 min 56 s**. Cette estimation situe l’essai près de la limite de cinq minutes ; elle ne vaut pas validation humaine de la durée.

La vidéo et le script sont cohérents avec les six blocs attendus. Les blocs « besoin » et « production » concentrent l’écart aux cibles de la V2. La nouvelle V3 simplifie ces passages et conserve la correction P07, la distinction des rôles et la limite sur les apprentissages. Sa cible est **4 min 15 s**, à mesurer lors d’une nouvelle lecture.

**Limite de l’analyse :** le modèle n’a pas pu écouter directement le son dans cette session. Le découpage repose sur une reconnaissance vocale automatique locale, rapprochée du script et d’images échantillonnées. Le texte reconnu contient de nombreuses erreurs. Les repères sont donc des propositions de chapitrage à confirmer à l’écoute, et non un chronométrage sémantique certifié. Aucune appréciation de la voix, de l’intonation ou de la prononciation n’en est déduite.

## Durée de chaque étape

Les positions sont celles du lecteur vidéo. Elles sont arrondies à la seconde ; la durée affichée est la différence entre ces bornes arrondies. Les annonces de blocs et les pauses intermédiaires sont incluses. Les décimales du calcul sont conservées dans le [fichier de repères](../analyse-pitch-2026-12-27/chronometrage.json), pour la traçabilité seulement.

| Étape | Repère vidéo proposé | Durée estimée | Cible V2 | Cible proposée V3 |
|---|---|---:|---:|---:|
| 1. Activité ou sujet | 00:05 → 00:40 | 35 s | 40 s | 40 s |
| 2. Besoin traité | 00:40 → 01:30 | 50 s | 40 s | 35 s |
| 3. Production principale | 01:30 → 02:24 | 54 s | 40 s | 35 s |
| 4. Progression avant/après | 02:24 → 03:19 | 55 s | 55 s | 50 s |
| 5. Méthode avec l’IA | 03:19 → 04:12 | 53 s | 50 s | 50 s |
| 6. Prochaine étape | 04:12 → 05:01 | 49 s | 45 s | 45 s |
| **Total du pitch estimé** | **00:05 → 05:01** | **4 min 56 s** | **4 min 30 s** | **4 min 15 s** |

Le calcul non arrondi répartit la vidéo ainsi : **5,28 s avant le début retenu + 295,80 s de pitch estimé + 1,282333 s après le dernier segment = 302,362333 s**. Les premières secondes ne sont pas assimilées à du silence : le moteur y reconnaît des mots, dont « activité », mais le début du texte préparé est repéré à 5,28 s. La fin à 301,08 s conserve toute la dernière unité de reconnaissance, y compris sa queue ; ce n’est pas la position certifiée du dernier mot.

### Frontières à confirmer

| Passage à réécouter | Repère proposé | Motif et précaution |
|---|---|---|
| 00:00–00:11 | Début du script : 00:05,28 | Salutation repérée. Distinguer le préambule du début officiel du pitch. |
| 00:38–00:46 | Besoin : 00:39,90 | Début de transition mal transcrit. « Les participants » apparaît vers 00:42,40. Cette frontière est particulièrement provisoire. |
| 01:27–01:41 | Production : 01:29,52 | Le moteur retrouve « production » vers 01:30 puis 01:34 ; « je vous présente » commence vers 01:38,55. L’intervalle de préparation est rattaché au bloc 3. |
| 02:21–02:31 | Progression : 02:24,28 | Annonce avant/après, puis description de la palette. |
| 03:17–03:25 | Méthode : 03:19,39 | Annonce de méthode, puis rôle du pilote et de l’assistant. |
| 04:09–04:18 | Prochaine étape : 04:12,33 | Annonce de la prochaine étape, suivie du projet de répétition et de démonstration. |
| 04:54–fin | Fin retenue : 05:01,08 | Formule finale reconnue avec des erreurs lexicales. Confirmer le dernier mot à l’écoute. |

Ces fenêtres servent à la vérification humaine ; elles ne sont pas des intervalles statistiques de confiance. Une erreur du moteur ne prouve ni une hésitation ni une erreur de l’orateur.

## Observations exploitables

**Préparation acquise et documentée :** un essai réel a été fourni par le pilote ; un fichier vidéo daté par sa déclaration est conservé ; les six thèmes se retrouvent dans l’ordre dans la reconnaissance automatique. Le rapprochement avec le script est possible et une première boucle de correction peut être documentée dans la Preuve 27.

**À l’écran :** dix images réparties sur la vidéo montrent le texte dans un éditeur, avec des panneaux latéraux et des références entre les blocs. Le texte oral occupe une partie de l’écran. Les images vers 00:00 et 00:33 montrent le premier bloc ; vers 01:07, le deuxième ; vers 01:40 et 02:13, le troisième ; vers 02:47, le quatrième ; vers 03:20 et 03:53, le cinquième ; vers 04:27 et 05:00, le dernier. Le défilement de l’écran n’est pas utilisé comme preuve du mot prononcé à cet instant.

Les images examinées ne montrent pas le visage de l’orateur. Elles ne permettent pas d’évaluer le regard ou la posture. Elles ne montrent pas de manipulation de P07 ; cet essai ne documente donc pas à lui seul la démonstration de deux à trois minutes.

**Point de travail prioritaire :** entre le repère « production » à 01:29,52 et le début du corps du bloc à 01:38,55, le rapprochement automatique fait apparaître environ neuf secondes de préparation. Le détecteur d’énergie trouve notamment une plage faible de 01:35,03 à 01:38,60. Ce constat désigne un passage à réécouter ; il ne permet pas d’attribuer la pause au défilement, à une hésitation ou à une cause précise.

## Optimisations réalisées dans la V3

| Passage | Modification du texte | Effet recherché, non encore mesuré |
|---|---|---|
| Besoin | Une formulation directe du besoin et des trois critères : produit, changé, vérifiable. | Réduire les reformulations et rejoindre plus vite la réalisation. |
| Production | Présentation resserrée du support S25 et de la preuve P07 ; index évoqué en une phrase. | Faciliter l’entrée dans l’exemple concret. |
| Progression | Description avant/après conservée ; contrôle documentaire résumé. | Garder la preuve centrale compréhensible sans détailler toute la procédure. |
| Méthode | Rôles explicités en phrases courtes ; date et périmètre de validation conservés. | Rendre la responsabilité humaine plus facile à retenir. |
| Prochaine étape | Formulation adaptée à l’essai effectué et au prochain passage. | Relier la conclusion à une action réelle de préparation. |
| Support de lecture | Références regroupées après les six blocs. | Afficher un texte oral continu et garder les sources consultables. |

Le [pitch V3](../livrables-s27/pitch-progression-automne-v3.md) contient **399 mots**, contre **494** dans la V2 selon un comptage homogène qui garde les mots avec apostrophe ou trait d’union ensemble : **95 mots retirés, soit 19,23 %**. Répartition V3 : 61 / 47 / 56 / 84 / 79 / 72 mots. Il s’agit de mots du script, pas d’un comptage des mots effectivement prononcés.

**Correction du comptage précédent :** le rapport historique indiquait 512 mots pour la V2. Le premier contrôle de cet essai indiquait 411 pour la V3. Ces nombres séparaient les formes à apostrophe typographique, malgré la convention annoncée. Le contrôle final traite désormais « l’IA » comme une unité, d’où 494 et 399. Les textes historiques sont conservés ; cette rectification concerne le comptage, pas leur contenu.

Pour le prochain essai : afficher uniquement le texte oral en grand, masquer les panneaux latéraux, garder les titres comme repères silencieux et préserver les pauses. Raccourcir le texte permet de chercher une marge sans accélérer volontairement. La cible de 4 min 15 s est une proposition de préparation ; aucun gain de durée ni de fluidité n’est annoncé comme acquis.

## Sources et méthode

- [AGENTS.md](../AGENTS.md), relu pour les règles de vérité, de conservation et de validation humaine.
- [Script V2](../livrables-s27/pitch-progression-automne-v2.md), [matrice validée](01-matrice-sources-pitch-automne-v2.md) et [rapport de rédaction](02-rapport-redaction-pitch-automne-v2.md).
- [Vidéo originale fournie](../test-lecture-pitch-27-décemnbre-2026.mp4) et [métadonnées](../analyse-pitch-2026-12-27/source.json) : 61 374 335 octets, 848 × 478, 30 images/s, piste audio présente. La date du test provient de la déclaration du pilote ; les métadonnées ne suffisent pas à authentifier la date de tournage.
- [Contrôle des sources de phase 1](01-controle-sources-pitch-automne-v2.json) : les 21 empreintes ont été comparées, sans changement. Les faits de la V3 restent ceux de la matrice ; aucune nouvelle observation de S25 ou S26 n’est inventée.
- Compétence utilisée : [Video Understanding](C:/Users/Utilisateur/.codex/plugins/cache/openai-curated-remote/video-tool/0.3.6/skills/video-understanding/SKILL.md), lecture des métadonnées et examen de dix images espacées d’environ 33 secondes.

L’audio a été extrait en WAV mono 16 kHz avec le binaire FFmpeg déjà présent, puis traité localement par le moteur français Windows `MS-1036-80-DESK`. Le moteur a utilisé la dictée libre, sans recevoir le script à reconnaître. Le traitement continu a atteint la fin du flux sans annulation ni erreur. Le texte automatique est conservé comme donnée technique imparfaite, sans être présenté comme un verbatim.

La méthode continue suit le fonctionnement documenté de [SpeechRecognitionEngine.RecognizeAsync](https://learn.microsoft.com/en-us/dotnet/api/system.speech.recognition.speechrecognitionengine.recognizeasync?view=netframework-4.8). Les positions des segments sont rapportées au WAV complet. Dans les résultats enregistrés, les positions des mots sont relatives à leur segment : pour les ramener à la vidéo, ajouter la position du segment. Le premier essai synchrone de 60 secondes réinitialisait ses repères et s’est interrompu ; ses temps sont exclus des calculs.

## Fichiers et contrôles

Créations de cette analyse :

- `livrables-s27/pitch-progression-automne-v3.md` : nouvelle proposition orale.
- [Copie de travail pour la Preuve 27](../livrables-s27/preuve-27-essai-2026-12-27.md) : essai, correction et validation restant à effectuer.
- Le présent rapport.
- [Dossier technique](../analyse-pitch-2026-12-27/README.md) : métadonnées, audio dérivé, deux scripts de reconnaissance, sorties brutes, relevé d’énergie, script de calcul, repères JSON et CSV, puis rapport de contrôle.

La vidéo originale et les deux exemplaires de la V2 sont conservés. L’empreinte de la vidéo a été comparée à celle relevée avant analyse : identité vérifiée. Les deux exemplaires V2 sont identiques. Aucun livrable canonique, source S25–S26 ou Module 01–06 n’a été modifié.

Opérations exécutées : `git status --short` en lecture seule ; inventaire des outils et lectures de fichiers ; métadonnées et images via Video Understanding ; extraction FFmpeg sans écrasement (`-n`) ; détection de plages de faible énergie (`silencedetect`, seuil −35 dB, durée minimale 0,5 s) ; reconnaissance locale via PowerShell et `System.Speech` ; création des documents avec `apply_patch` ; calcul et contrôles avec Python standard. Les essais de lancement et de reconnaissance non concluants sont distingués dans le README technique. Aucune dépendance installée, aucune opération Git d’écriture, aucun build ni déploiement exécuté pour cette analyse documentaire.

## Limites, risques et décisions humaines

L’erreur principale possible porte sur les frontières des blocs : notamment l’entrée dans le besoin et le rattachement des annonces à la production. La durée globale du fichier est une métadonnée mesurée ; la durée du pitch dépend du point de départ et de fin retenu. La reconnaissance ne permet pas de certifier la diction, les mots exacts ni la maîtrise orale.

Les images échantillonnées ne constituent pas une revue exhaustive de confidentialité. La vidéo montre un environnement de travail et les sorties automatiques peuvent contenir des erreurs ou des éléments à expurger : elles restent des pièces de travail, sans publication ni préparation d’indexation Git. Les consentements et droits de diffusion n’ont pas été validés par cette analyse.

Le pilote doit confirmer les repères à l’écoute, relire la V3 puis mesurer un nouvel essai. La démonstration, le secours local et les quatre réponses restent à préparer ou à répéter dans leur phase propre. Ni un statut de présentation validée ni une présélection ne sont prononcés.

Le travail demandé d’analyse et d’optimisation de la répétition est livré. Le point d’arrêt de [AGENTS.md](../AGENTS.md), « S’arrêter après chaque phase du prompt maître », conserve la suite de l’atelier dans sa phase distincte.

**Statut exact : À COMPLÉTER — repères proposés, V3 rédigée, écoute de confirmation et nouvel essai attendus.**
