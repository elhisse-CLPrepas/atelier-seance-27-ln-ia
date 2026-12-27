# Analyse technique — test 2 du pitch

**Statut : À COMPLÉTER.** Résultats lisibles dans le [rapport comparatif](../docs/02-analyse-test2-pitch-2026-12-27.md).

Le fichier fourni porte l’extension MP4, mais contient uniquement une piste audio AAC mono. L’outil Video Understanding a refusé son décodage vidéo. FFmpeg déjà installé a permis de l’inspecter et d’extraire un WAV mono 16 kHz, sans modifier l’original. Aucune image n’a été fabriquée pour simuler une vidéo.

| Pièce | Usage |
|---|---|
| `inspection-media.txt` | Sortie d’inspection FFmpeg : durée et piste audio seule. |
| `source.json` | Taille, empreinte et métadonnées du fichier, propriétés du WAV dérivé. |
| `sources-reference.json` | Empreintes de référence du premier essai, de la V3 et des pièces comparatives utilisées. |
| `lecture-mono.wav` | Audio dérivé pour la reconnaissance locale. |
| `transcription-continue.jsonl` | Sortie automatique brute, techniquement complète, avec erreurs lexicales ; **pas un verbatim validé**. |
| `silences-seuil-moins35db.txt` | Plages sous un seuil d’énergie ; ne prouve ni l’absence de parole ni la cause d’une pause. |
| `construire-comparaison.py` | Calcul documenté à partir des bornes proposées, vérification des ancrages et des empreintes. |
| `comparaison.json` | Repères, durées, écarts, conventions et limites de comparaison. |
| `controle-final.json` | Contrôle documentaire des sorties. |

Le script existant [transcrire-continu.ps1](../analyse-pitch-2026-12-27/transcrire-continu.ps1) a été réutilisé dans la session PowerShell, avec `-AudioPath analyse-pitch-test2-2026-12-27/lecture-mono.wav` et `-OutputPath analyse-pitch-test2-2026-12-27/transcription-continue.jsonl`. Il utilise le moteur français natif `MS-1036-80-DESK`, en dictée libre, sans lui fournir le script préparé. Le traitement a atteint la fin du flux sans erreur ni annulation.

Le modèle n’a pas écouté directement le son. Dans les sorties enregistrées, les positions des mots sont relatives au segment : ajouter le début du segment pour obtenir leur position globale. Les bornes retenues résultent d’un rapprochement éditorial avec la V3 ; le script Python contrôle leur cohérence mais ne découvre pas seul les six blocs.

Les deux premiers essais restent intacts. Le JSON comparatif est créé exclusivement, sans écrasement. Les sources, les données brutes et le WAV sont des pièces locales de travail ; aucune indexation Git ou publication n’a été effectuée. La revue de diffusion et la validation du pitch restent humaines.
