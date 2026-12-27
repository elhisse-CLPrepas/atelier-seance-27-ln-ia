# Pièces de travail — analyse de la lecture du 27 décembre 2026

**Statut : À COMPLÉTER.** Le [rapport lisible](../docs/02-analyse-lecture-pitch-2026-12-27.md) explique les résultats. Les fichiers de ce dossier ne constituent pas un verbatim validé ni un ensemble destiné à être publié.

## Inventaire

| Fichier | Rôle |
|---|---|
| `source.json` | Métadonnées, empreinte de la vidéo, date de test déclarée par le pilote. |
| `lecture-mono.wav` | Audio dérivé complet, PCM mono 16 kHz ; original préservé. |
| `extrait-debut-60s.wav` | Copie dérivée pour le premier essai technique. |
| `transcrire-local.ps1` | Premier essai synchrone ; les appels successifs réinitialisent les positions. |
| `transcription-debut.jsonl` | Sortie partielle de ce premier essai. **Ne pas utiliser ses temps comme repères globaux.** |
| `transcrire-continu.ps1` | Reconnaissance continue avec le moteur français Windows déjà installé. |
| `transcription-continue.jsonl` | Sortie automatique complète, avec des erreurs lexicales importantes. Source technique du repérage proposé. |
| `silences-seuil-moins35db.txt` | Plages sous un seuil d’énergie ; ne démontre pas l’absence de parole ni la cause d’une pause. |
| `construire-reperes.py` | Vérifie les pièces et consigne les bornes proposées après rapprochement avec le script. |
| `chronometrage.json` | Bornes détaillées, conventions, cibles, comptages et contrôles d’intégrité. |
| `chronometrage.csv` | Tableau des six blocs ; séparateur point-virgule, UTF-8 avec BOM. |
| `controle-final.json` | Contrôle des liens, blocs, sommes, empreintes et cohérence des livrables. |

## Méthode et essais techniques

Python et FFmpeg fourni par `imageio_ffmpeg` étaient déjà présents. Le moteur natif `MS-1036-80-DESK`, culture `fr-FR`, était disponible via `System.Speech`. Aucun paquet n’a été installé et aucun service externe de transcription n’a été ajouté. Les métadonnées et les images vidéo ont été examinées avec Video Understanding ; le son n’était pas perceptible directement par le modèle dans cette session.

L’extraction utilise le binaire FFmpeg existant, l’option `-n` (refus d’écrasement), la première piste audio, un canal et 16 000 Hz en PCM 16 bits. La dictée automatique reçoit uniquement le WAV, pas le texte du pitch.

Le premier essai synchrone sur 60 secondes a produit des positions qui redémarrent à chaque appel et s’est terminé sur une erreur de fin de flux. Il est conservé à titre de trace, puis exclu du calcul final. Des essais de construction par culture, de lancement dans un PowerShell imbriqué et d’accès à une propriété de mot non disponible ont échoué ; le script continu utilise l’identifiant explicite du moteur, la session PowerShell existante et l’extraction audio par plage de mots.

Le traitement continu a atteint la fin du fichier (`input_stream_ended: true`, `cancelled: false`, `error: null`). Cette réussite technique ne garantit pas la fidélité des phrases reconnues. Les valeurs `confidence` ne sont pas utilisées comme une probabilité de précision des frontières.

Dans le JSONL continu, les `start_seconds` des segments se rapportent au WAV complet. Les `words[].start_seconds` sont des positions relatives au segment telles qu’enregistrées : **position globale du mot = début du segment + position du mot**. La V3 est une réécriture à partir de la V2 et des sources validées ; elle n’est pas une transcription corrigée de la vidéo.

Les bornes de `construire-reperes.py` sont des choix éditoriaux explicités et à vérifier humainement. Le programme contrôle leur présence dans la sortie automatique, leurs sommes et les empreintes. Il ne détecte pas tout seul les six étapes. Les sorties sont ouvertes en création exclusive ; une nouvelle exécution doit utiliser de nouveaux noms de sortie, sans effacer les présentes pièces.

## Conservation et usage

Le fichier vidéo est lié depuis son emplacement d’origine. Les deux WAV sont des dérivés techniques. Les sources S25–S26, les livrables canoniques et le pitch V2 restent inchangés. Aucune indexation Git ni publication de ce dossier n’est effectuée.

Avant toute diffusion, le pilote doit contrôler la vidéo intégralement, les écrans visibles, les droits et les consentements. Pour l’usage pédagogique immédiat, privilégier le rapport et la V3, en gardant leur statut provisoire et leurs limites.
