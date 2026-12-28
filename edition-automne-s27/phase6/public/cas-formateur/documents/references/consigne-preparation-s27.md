# Préparer S27 — message, consigne et diagnostic

Préparé le 26 décembre 2026, heure de Casablanca.

Objectif : passer du portfolio professionnel S26 à un pitch personnel, court, répété et appuyé sur des preuves consultables.

Calendrier confirmé par le pilote le 26 décembre 2026 :

- S26 : séance décalée au vendredi 25 décembre 2026.
- S27 : séance décalée au lundi 28 décembre 2026.
- S28 : date non renseignée ; ne pas reprendre l’ancienne date du 28 décembre pour cette séance.
- Horaire et lien de connexion S27 : non renseignés.

## 1. Diagnostic du dossier S27

Dossier examiné en lecture seule : `[racine locale de preparation]`.

### Ce qui existe déjà

- Un mini-site Vite avec mode présentation, chronomètre, six blocs de pitch et quatre questions de préparation.
- Un exemple du formateur, sa progression P04 → P05 et une démonstration locale de secours.
- Les trois livrables dans `livrables-s27/` : pitch, Preuve 27 et grille de présélection.
- Un guide Markdown, une page HTML imprimable et le PDF `public/guides/guide-pitch-seance-27.pdf` (fichier présent ; contenu et rendu non revérifiés pendant cet audit).
- Des rapports et répétitions historiques. Les durées de 4 min 19 s pour le pitch et de 2 min 37 s pour la démonstration appartiennent à l’exemple du formateur.

### Ce qui manque ou reste à actualiser

| Priorité | Constat observé | Travail à préparer |
| --- | --- | --- |
| Avant l’annonce | `src/data/calendrier.js` indique encore S26 le 21 décembre, S27 le 25 décembre et S28 le 28 décembre. Le pilote confirme désormais S26 le 25 décembre et S27 le 28 décembre ; la date de S28 n’est pas renseignée. | Reporter ces informations dans le calendrier courant et les supports S27. Ne pas annoncer de date pour S28. Compléter l’horaire et le lien de connexion S27 lorsqu’ils seront communiqués. Préserver les dates historiques des preuves. |
| Avant l’envoi aux participants | `src/data/liens.js` conserve d’anciennes adresses S25/S26, marquées « URL à recontrôler ». | Intégrer les trois adresses S26 actuelles et le prompt participant ci-dessous, puis contrôler leur ouverture. |
| Préparation pédagogique | Le prompt maître S27 n’a pas été retrouvé dans le dossier ; les « cinq fichiers pédagogiques S27 » cités par `AGENTS.md` ne sont pas identifiés explicitement dans cette instruction. | Retrouver ou rédiger le prompt et établir la liste exacte des sources pédagogiques attendues. La consigne proposée en section 3 sert de base à cette rédaction. |
| Travail individuel | Les exemples et livrables consultés décrivent le formateur et P05. | Fournir un jeu de modèles vierges et demander à chacun ses propres preuves, son avant/après, ses réponses et ses chronométrages. |
| Recette actuelle | Les rapports consultés comprennent des contrôles historiques. `npm run check` lance uniquement le build ; aucune recette navigateur dédiée n’a été trouvée. `node_modules` et `dist` sont absents du dossier examiné. | Après installation autorisée, reconstruire et effectuer une recette actuelle : navigation clavier, liens, mode présentation, chronomètre, mobile, projection, PDF et secours local. Aucun build actuel n’a été exécuté pendant cet audit. |
| Versionnement et publication | Le dossier n’est pas un dépôt Git local ; aucun workflow `.github/workflows` n’a été trouvé. Un ancien rapport cite une publication, sans constituer une vérification publique actuelle. | Préparer le dépôt, le workflow et la recette publique selon les autorisations prévues par `AGENTS.md`. Ne pas annoncer une nouvelle publication avant contrôle de son URL. |

### Ressources S26 à reprendre

- Atelier : <https://elhisse-clprepas.github.io/atelier-seance-26-ln-ia/>
- Démonstration : <https://elhisse-clprepas.github.io/demonstration-portfolio-challenge-automne-s26/>
- Parcours des dix questions : <https://elhisse-clprepas.github.io/synthese-construction-portfolio-professionnel-S26/>
- Prompt maître S26 : <https://elhisse-clprepas.github.io/synthese-construction-portfolio-professionnel-S26/documents/PROMPT-MAITRE-PARTICIPANT-S26.md>

Ces adresses sont reprises du dossier S26 et des indications du pilote ; leur disponibilité n’a pas été revérifiée pendant cet audit S27.

## 2. Message WhatsApp prêt à copier

La date S27 est confirmée au lundi 28 décembre 2026. L’horaire et le lien de connexion restent à renseigner. La date de S28 n’est pas annoncée.

```text
🎤 *Préparons la séance S27 — Du portfolio à l’oral*

📅 *Lundi 28 décembre 2026*

Bonjour à toutes et à tous,

Après S26, nous allons transformer votre portfolio professionnel en une présentation claire, courte et appuyée sur vos propres preuves.

La séance S26 a été décalée au 25 décembre et S27 au 28 décembre. L’horaire et le lien de connexion restent à préciser.

🎯 *À préparer avant S27*

1. Votre portfolio S26 à jour, avec des liens accessibles.
2. Une réalisation principale à montrer et un avant/après qui rend votre progression visible.
3. Un pitch de *3 à 5 minutes* : activité, besoin, production, progression, rôle de l’IA et prochaine étape.
4. Une démonstration de *2 à 3 minutes*, avec une version locale de secours.

💬 *Préparez quatre réponses courtes*
• Quel besoin professionnel votre projet traite-t-il ?
• Quelle preuve montre le mieux votre progression et pourquoi ?
• Quel rôle l’IA a-t-elle joué et qu’avez-vous contrôlé vous-même ?
• Quelle limite reconnaissez-vous et quelle est votre prochaine étape ?

⏱️ Répétez avec un chronomètre et notez vos durées réelles ainsi qu’une correction à apporter. Gardez trois messages essentiels pour votre public.

📂 *Apportez* votre pitch V1, votre réalisation accessible, votre avant/après et vos notes de répétition. Ils serviront à compléter votre *Preuve 27*.

🔗 Pour reprendre les dix questions S26 :
https://elhisse-clprepas.github.io/synthese-construction-portfolio-professionnel-S26/

🔎 Exemple de démonstration :
https://elhisse-clprepas.github.io/demonstration-portfolio-challenge-automne-s26/

Présentez ce que vous avez réellement réalisé, vérifié et corrigé.

L’IA propose. Vous vérifiez, vous testez et vous décidez.

Prof. Abderrahman EL HISSE
LAB-NUMÉRIQUE-IA · LN-IA
```

## 3. Consigne professionnelle pour le participant

### Sources à réunir

- Votre portfolio S26 et vos réponses aux dix questions, si elles sont déjà rédigées.
- Votre index compétences–preuves et les liens ou fichiers correspondants.
- Une réalisation principale, son état avant et son état après, avec une correction identifiable.
- Votre Preuve 26 et les limites ou vérifications encore ouvertes.
- Votre public cible et les trois messages qu’il doit retenir.

Si un élément manque, l’indiquer explicitement : un exemple du formateur ne remplace pas une preuve personnelle.

### Travail attendu

1. **Écrire le pitch.** Respecter les six blocs : activité ou sujet ; besoin traité ; production principale ; progression avant/après ; méthode avec l’IA ; prochaine étape. Viser 3 à 5 minutes à l’oral.
2. **Préparer la démonstration.** Sur une seule production existante : besoin → ouverture → élément essentiel → correction → résultat observé → limite. Viser 2 à 3 minutes et tester le secours local.
3. **Préparer les quatre réponses.** Répondre aux questions du message avec des faits, une preuve consultable et une limite si nécessaire.
4. **Répéter.** Prévoir trois essais si possible. Pour chaque essai, relever date, durée réelle du pitch, durée réelle de la démonstration, difficulté et correction. Une durée cible reste une cible tant qu’elle n’a pas été mesurée.
5. **Constituer les livrables.** Préparer des copies dans `livrables-s27/` : `pitch-progression-v1.md`, `preuve-27-pitch-progression.md` et `grille-preselection-seance-27.md`. Ajouter un script de démonstration et un journal de répétitions. Préserver les fichiers existants.
6. **Faire contrôler.** Vérifier preuves, liens, confidentialité et lisibilité. Consigner séparément les contrôles faits, ceux qui restent à faire et la décision humaine. La grille ne vaut pas confirmation de présélection.

### Prompt à copier dans son assistant

```text
Tu m’assistes pour préparer la séance S27 LN-IA à partir de mon portfolio S26.
Objectif : produire un pitch personnel de 3 à 5 minutes et préparer une démonstration vérifiable de 2 à 3 minutes.
Calendrier confirmé : S26 le 25 décembre 2026 ; S27 le 28 décembre 2026. La date de S28, l’horaire et le lien de connexion S27 ne sont pas renseignés. Ne les invente pas et ne reprends pas l’ancienne date de S28.

Mes sources :
- Portfolio S26 : [chemin ou document]
- Réponses aux dix questions S26 : [chemin ou document, si disponibles]
- Index compétences–preuves : [chemin ou document]
- Réalisation principale : [chemin ou lien]
- Avant/après et correction : [fichiers ou liens]
- Preuve 26 : [chemin ou document]
- Public cible : [à compléter]
- Trois messages essentiels : [à compléter ou à construire à partir des sources]

Lis les instructions AGENTS.md applicables. Utilise mes sources et mes confirmations. Signale les éléments manquants sans inventer de résultat, de client, d’impact ou de durée. Préserve les productions originales et leurs dates historiques.

PHASE 1 — DIAGNOSTIC
Présente les sources disponibles, les preuves utilisables, les informations manquantes et les points qui demandent une décision humaine. Arrête-toi à la fin de cette phase, conformément aux instructions S27, et attends mon retour.

PHASE 2 — RÉDACTION, après mon retour
Prépare un pitch en six blocs :
1. Activité ou sujet.
2. Besoin traité.
3. Production principale.
4. Progression avant/après.
5. Méthode avec l’IA : ce que j’ai décidé, délégué, vérifié et corrigé.
6. Prochaine étape réaliste.
Relie les affirmations importantes à une preuve. Prépare le script d’une démonstration de 2 à 3 minutes sur une seule production existante, avec résultat observé, limite et secours local.
Prépare mes réponses aux quatre questions : besoin professionnel ; preuve de progression ; rôle de l’IA et contrôle humain ; limite et prochaine étape.
Indique les durées prévues comme des cibles. Arrête-toi pour relecture.

PHASE 3 — RÉPÉTITION ET PREUVE, après relecture
Fournis un journal vierge pour trois répétitions. J’effectuerai les essais et communiquerai les durées réellement mesurées. Ne remplis pas ces mesures à ma place.
Prépare dans livrables-s27/ des copies des trois livrables : pitch-progression-v1.md, preuve-27-pitch-progression.md et grille-preselection-seance-27.md. Si un fichier existe, propose une nouvelle copie sans l’écraser.
Dans la Preuve 27, distingue : résultat observé, preuve consultable, contrôles réalisés, contrôles restant à faire, correction principale et décision humaine attendue.
Ne déduis aucune validation individuelle des exemples du formateur. La validation et la présélection appartiennent au pilote humain.

PHASE 4 — SUPPORT ET PUBLICATION, seulement si demandés
Réutilise le mini-site existant et le style LN-IA. Prépare les adaptations, la version locale de secours et les contrôles de navigation, mobile, projection, liens et confidentialité.
Respecte les autorisations prévues dans AGENTS.md pour les dépendances, Git et la publication. N’annonce une publication qu’après contrôle de l’URL publique.

À chaque phase, fournis un bilan court : sources, fichiers créés ou modifiés, contrôles réellement effectués, limites et prochaine décision attendue.
```

## 4. Limites de cet examen

Examen des fichiers et de la structure du dossier uniquement. Aucune modification du dossier S27, aucune installation, aucun build, aucune nouvelle recette navigateur et aucune publication réalisés. Les anciens rapports sont conservés comme traces historiques ; ils ne constituent pas une nouvelle validation du dispositif ou des participants.
