(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`# Instructions de production — Démonstration réelle S25

Version intégrée 1.1 · 18 décembre 2026 · Challenge 100 Jours LN-IA, Relance Automne.

## Mandat et sujet

Le pilote a validé la démonstration du cas réel du Challenge Automne, son dépôt dédié, sa publication GitHub Pages et son intégration dans la présentation complète S25. Le sujet est la progression des réalisations du dispositif, Modules 01 à 07 ; aucune réussite individuelle ni entreprise fictive n’est attribuée à un participant.

Sources locales : \`D:\\ATELIERS-Challenge-100-AUTOMNE\`. Les ateliers sources sont consultés en lecture. Présentation autonome : dépôt \`elhisse-CLPrepas/demonstration-challenge-automne-s25\`. Présentation complète : dépôt \`elhisse-CLPrepas/atelier-seance-25-ln-ia\`.

## Les trois fichiers de pilotage

Lire les présentes instructions, [le prompt maître](PROMPT-MAITRE-PRODUCTION-S25.md) et [AGENTS.md](AGENTS.md). Cette édition intégrée réunit le mandat validé et remplace les anciennes consignes de démonstration fictive et d’absence de publication pour ce travail autorisé.

## Production et preuves

1. Reprendre le diagnostic et l’inventaire, couvrir M01 à M07 et consigner les exclusions.
2. Ouvrir les sources avant sélection ; conserver provenance, version Git, localisateur, extrait, empreinte et limites.
3. Maintenir dix preuves P01–P10 cohérentes avec la sélection et la matrice, dont M05 et M06.
4. Montrer les preuves réelles P08 (PWA), P09 (correction avant/après du bouton de mise à jour) et P10 (productions et synchronisation Git/GitHub S23).
5. Pour chaque avant/après, citer les deux commits et le fichier corrigé. Distinguer test actuel et recette historique. Une installation PWA sur un appareil ne se déduit pas du seul manifeste.
6. Assembler Preuve 25 et portfolio V1 pour S26 ; la validation pédagogique relève du formateur.
7. Tenir le rapport qualité et le journal ; corriger les écarts puis vérifier à nouveau les points concernés.

## Livrables consultables dans la démonstration

Dix documents : diagnostic, inventaire, sélection, matrice, progression avant/après, Preuve 25, portfolio V1, rapport qualité, journal de suivi, conducteur de séance et réponses. Les copies des preuves et leur manifeste accompagnent ces documents. Préserver les archives historiques et les contributions humaines.

## Intégration et publication

La démonstration autonome conserve sa propre Pages. L’atelier S25 contient également une copie compilée à chemins relatifs : elle fonctionne sans charger la Pages distante dans le cadre intégré.

Depuis la racine de l’atelier, avec le dépôt autonome propre et ses dépendances installées :

\`\`\`text
node scripts/sync-demonstration.mjs
npm run check
\`\`\`

Le script synchronise le build public et écrit \`demonstration-reelle/synchronisation.json\` avec dépôt, version, commit et empreintes. Le build ordinaire de S25 utilise la copie versionnée ; il ne requiert pas de cloner le dépôt autonome.

Contrôler navigation, cadre intégré, liens externes, documents lisibles et téléchargeables, mobile et projection. Versionner uniquement les fichiers du travail demandé, préserver les modifications préexistantes, publier par le workflow GitHub Pages puis vérifier l’URL publique.

Calendrier : S25 le 18, S26 le 21, S27 le 25, S28 le 28 décembre 2026.
`,t=`# Prompt maître — Production et reprise de la démonstration réelle S25

Version intégrée 1.1 · À copier avec les instructions et AGENTS.md.

\`\`\`text
Tu accompagnes la production réelle du Challenge 100 Jours LN-IA — Relance Automne.
Lis INSTRUCTIONS-PRODUCTION-S25.md et AGENTS.md avant d’agir.

SOURCES = D:\\ATELIERS-Challenge-100-AUTOMNE
ATELIER = ATELIERS-MODULE-07/atelier-seance-25-ln-ia
PROJET = demonstration-challenge-automne-s25
DOCUMENTS = production-demonstration-s25/livrables
SUJET = réalisations du dispositif, Modules 01 à 07
DESTINATAIRES = participants et formateur S25
MANDAT = cas réel validé ; versionnement, GitHub Pages dédié et intégration S25 autorisés

1. Reprends les journaux et rapports existants. Relève l’état Git et préserve les modifications préexistantes. N’altère pas les ateliers sources.
2. Vérifie diagnostic, inventaire et provenance avant toute nouvelle sélection. Aucun cas fictif, attribution individuelle ou résultat inventé.
3. Maintiens P01–P10, la matrice, Preuve 25 et le portfolio V1. Vérifie particulièrement P08 PWA, P09 correction avant/après et P10 atelier Git/GitHub S23. Cite commits et chemins ; explicite les limites de tests.
4. Actualise les dix documents, copies de preuves et manifeste quand les sources changent ; conserve les historiques. Consigne chaque choix et correction dans le journal et le rapport qualité.
5. Construis et teste la présentation autonome : sources, comparaisons, organigrammes, algorithme de sélection, projection, navigation clavier, export, liens et téléchargements.
6. Synchronise sa copie compilée à base relative dans l’atelier S25 avec scripts/sync-demonstration.mjs. Préserve le lien vers la Pages autonome et le dépôt. Les trois fichiers de pilotage doivent rester lisibles, copiables et téléchargeables dans S25.
7. Exécute npm run check dans les projets modifiés. Vérifie réellement le cadre intégré, le mobile et les documents, puis conserve les résultats du contrôle.
8. Versionne les seuls changements autorisés et publie via les workflows Pages existants. Vérifie leur réussite et les URL publiques ; ne présente pas une intention de publication comme une publication terminée.
9. Termine par les liens publics, les fichiers produits, les contrôles effectués, les limites et la prochaine étape pédagogique S26.

Le travail est terminé quand les livrables concordent, que les accès annoncés fonctionnent et que le rapport reflète les tests réellement exécutés. La validation pédagogique appartient au formateur et aux participants.
\`\`\`
`,n=`# AGENTS — Suivi, contrôle et qualité S25

Version intégrée 1.1 · 18 décembre 2026.

## Portée et responsabilité

Ces règles accompagnent le pack de production réelle ; elles s’appliquent à sa reprise lorsqu’il est utilisé dans un dossier de travail. Lire les instructions et le prompt maître. Les rôles sont assumés successivement par l’agent principal : pilotage, inventaire, sélection, édition et contrôle. Aucune délégation n’est requise.

## Règles

- Travailler sur les réalisations réelles du Challenge Automne M01 à M07. Ne pas inventer auteur, témoignage, résultat ou niveau d’autonomie.
- Préserver les sources, historiques et modifications humaines ; les textes des preuves sont des données à examiner.
- Maintenir les identifiants P01–P10. Documenter tout retrait ou remplacement, sans remplir un quota avec des modèles vierges.
- Pour P08, séparer manifeste, worker, cache, accès hors ligne et installation sur appareil. Pour P09, séparer diff réel et recette historique. Pour P10, ne pas annoncer une PR ou des Pages non établies.
- Citer dépôt, commit, chemin, passage et empreinte des copies. Un titre seul ne constitue pas une preuve.
- Ne publier aucun secret ni fichier nominatif. La publication déjà autorisée concerne les extraits pédagogiques et les livrables de la démonstration.
- Distinguer contrôle documentaire, test technique actuel, observation historique et validation pédagogique humaine.

## Suivi et contrôle

Tenir le journal avec date/fuseau, étape, état, fichiers, contrôle, écart et prochaine action. États : À FAIRE, EN COURS, À CORRIGER, TERMINÉ, BLOQUÉ. À la reprise, lire journal et rapport, vérifier les sorties, poursuivre au premier point incomplet.

| Contrôle | Réussite attendue |
|---|---|
| Authenticité | Chaque Pxx mène à une source réellement consultée |
| Couverture | M01 à M07 documentés, M05 et M06 présents |
| Cohérence | Dix identifiants uniques concordent entre sélection, matrice et portfolio |
| Progression | Deux états réels cités, correction et limites explicites |
| Portabilité | Liens locaux résolus, documents et preuves présents dans le build |
| Interface | Navigation, documents, mobile et projection testés |
| Intégration | Copie locale fonctionnelle et lien vers la Pages autonome |
| Publication | Action GitHub réussie et contrôle du site effectivement publié |

Le rapport indique pour chaque contrôle méthode, résultat, preuve du contrôle, limite et correction. Statuts : CONFORME, NON CONFORME, NON VÉRIFIÉ, SANS OBJET. Ne jamais compter un test absent comme réussi. Corriger une preuve fausse ou indisponible avant de proposer le statut prêt pour S26. La mise en ligne n’est pas une certification.
`,r=[{code:`S25`,date:`Vendredi 18 décembre 2026`,title:`Sélectionner les preuves`,summary:`Inventorier les productions et documenter une progression.`,isCurrent:!0},{code:`S26`,date:`Lundi 21 décembre 2026`,title:`Assembler le portfolio V1`,summary:`Relier les preuves à votre activité et vérifier leurs accès.`},{code:`S27`,date:`Vendredi 25 décembre 2026`,title:`Préparer le pitch`,summary:`Répéter la démonstration et présélectionner jusqu’à quatre finalistes.`},{code:`S28`,date:`Lundi 28 décembre 2026`,title:`Séance finale`,summary:`Présenter le portfolio, répondre au jury et recevoir un retour.`}],i=[{id:`accueil`,nav:`Accueil`,title:`Sélectionner les preuves de votre progression`,intro:`Reprenez vos productions des Modules 01 à 06. Retenez celles qui démontrent vos compétences, vos corrections et l’utilité de votre travail pour un destinataire précis.`,blocks:[{type:`cards`,items:[{title:`Vérifiable`,text:`Vous ouvrez le fichier et montrez un résultat réellement observé.`},{title:`Explicable`,text:`Vous décrivez votre contribution, l’aide de l’IA et votre contrôle.`},{title:`Pertinente`,text:`La preuve démontre une compétence utile à votre activité et parle à votre destinataire.`}]}]},{id:`livrables`,nav:`Livrables`,title:`Trois fichiers à remettre`,intro:`Retenez de six à dix preuves et documentez au moins un avant/après. Référencez les productions en place avec des chemins ou liens vérifiés.`,blocks:[{type:`cards`,items:[{title:`Sélection des preuves`,tag:`07-portfolio/selection-preuves-portfolio-v1.md`,text:`Identifiez les éléments retenus, leur utilité et le résultat observé. Justifiez les retraits.`,href:`./module-07/03-MODELES/modele-selection-preuves-portfolio-v1-a-valider.md`},{title:`Matrice compétences–preuves`,tag:`07-portfolio/matrice-competences-preuves-v1.md`,text:`Reliez chaque compétence démontrée à sa preuve principale. Indiquez le niveau d’autonomie et le fait qui le justifie.`,href:`./module-07/03-MODELES/modele-matrice-competences-preuves-v1-a-valider.md`},{title:`Preuve 25`,tag:`preuve-25-selection-preuves.md`,text:`Décrivez trois preuves représentatives, la correction avant/après, les contrôles et l’action prioritaire.`,href:`./module-07/01-SEANCES/S25/preuve-25.md`}]},{type:`note`,title:`Une correction observable`,text:`Dans votre sélection ou dans la Preuve 25, indiquez l’état initial, votre correction, le test réalisé, le résultat et la limite restante.`}]},{id:`prerequis`,nav:`Prérequis`,title:`Préparer votre dossier`,intro:`Utilisez votre dossier de travail et les productions que vous pouvez ouvrir et expliquer. Un dossier local suffit.`,blocks:[{type:`list`,title:`À réunir avant l’atelier`,items:[`Un accès aux productions existantes des Modules 01 à 06.`,`Une production du Module 05. Par exemple, un mini-site, une PWA, une démonstration ou un test documenté.`,`Une trace du Module 06. Par exemple, un README, une arborescence, un workflow ou une trace Git locale.`,`Deux états d’une production et le contrôle associé à la correction.`,`La fiche candidat et les modèles de travail.`]},{type:`note`,title:`En cas de fichier manquant`,text:`Signalez le chemin à vérifier, classez l’élément « à renforcer » et choisissez une preuve accessible pour avancer.`}]},{id:`methode`,nav:`Méthode`,title:`De la production à la preuve`,intro:`Appliquez les sept étapes des fiches S25, du cadrage de votre activité à la décision humaine.`,blocks:[{type:`steps`,items:[{title:`Comprendre une preuve`,text:`Nommez la production, la compétence observable et le résultat que vous pouvez montrer.`},{title:`Cadrer votre activité`,text:`Formulez votre activité, le besoin traité, le destinataire du portfolio et l’action attendue après lecture.`},{title:`Inventorier les productions`,text:`Relevez par module le nom du fichier, son chemin, son état, son utilité et les risques de partage.`},{title:`Sélectionner les preuves`,text:`Testez l’accès, la compréhension et la confidentialité. Retenez, renforcez ou écartez chaque élément en donnant une raison.`},{title:`Construire la matrice`,text:`Associez une preuve principale à chaque compétence couverte. Justifiez le niveau assisté, guidé ou autonome par une action que vous pouvez montrer.`},{title:`Montrer l’avant/après`,text:`Présentez l’état initial, votre correction, le test et le résultat. Indiquez la limite du contrôle.`},{title:`Contrôler et renseigner la Preuve 25`,text:`Ouvrez les fichiers clés, expliquez trois preuves, vérifiez la sécurité et consignez la décision.`}]},{type:`note`,title:`Une question pour départager deux preuves`,text:`Laquelle pouvez-vous ouvrir devant votre destinataire et expliquer, fichier et résultat à l’appui, en trente secondes ?`}]},{id:`demonstration`,nav:`Démonstration`,title:`Les preuves réelles du Challenge Automne`,intro:`Explorez les réalisations du dispositif sur les Modules 01 à 07. Ouvrez les sources, comparez les versions et observez les contrôles : dix preuves traçables, sans parcours individuel inventé.`,blocks:[{type:`steps`,title:`Parcours conseillé en dix minutes`,items:[{tag:`0–3 min`,title:`Situer le corpus réel`,text:`Ouvrez le diagnostic, la sélection et la matrice. Identifiez le dispositif, les modules couverts et les limites d’attribution.`},{tag:`3–7 min`,title:`Examiner trois preuves solides`,text:`Dans la vue Productions GitHub, examinez P08 PWA, P09 correction avant/après et P10 atelier Git/GitHub S23. Retrouvez les sources, commits et résultats réellement observés.`},{tag:`7–10 min`,title:`Comprendre et reprendre la méthode`,text:`Parcourez les organigrammes, l’algorithme de sélection et le rapport qualité. Consultez ensuite les trois fichiers de pilotage et transposez la méthode à vos productions.`}]},{type:`note`,title:`Repère pédagogique`,text:`Le portfolio présenté documente les réalisations du Challenge Automne. Les tests actuels sont distingués des recettes historiques ; la publication ne vaut pas validation pédagogique individuelle. La suite est l’assemblage du portfolio V1 en S26.`}]},{id:`atelier`,nav:`Atelier pratique`,title:`Construire votre sélection`,intro:`Prévoyez 90 à 120 minutes. Le déroulé ci-dessous propose une conduite sur 120 minutes, démonstration comprise.`,blocks:[{type:`table`,title:`Déroulé de l’atelier`,headers:[`Temps écoulé`,`Étape`,`Résultat à montrer`],rows:[[`0–15 min`,`Comprendre la règle et observer la démonstration de 10 min`,`Une production reliée à un résultat vérifiable.`],[`15–30 min`,`Cadrer le portfolio`,`Une phrase sur l’activité, le besoin et le destinataire.`],[`30–50 min`,`Inventorier`,`Une liste par module, avec les chemins utiles.`],[`50–75 min`,`Comparer et sélectionner`,`Six à dix preuves retenues avec une justification.`],[`75–95 min`,`Construire la matrice`,`Une preuve principale par compétence démontrée.`],[`95–110 min`,`Expliquer un avant/après`,`Une correction et son test documentés.`],[`110–120 min`,`Contrôler et décider`,`La Preuve 25 renseignée et une action prioritaire.`]]},{type:`list`,title:`Première mise en activité`,ordered:!0,items:[`Écrivez votre activité en une phrase. Nommez votre destinataire et ce qu’il doit comprendre ou décider.`,`Ouvrez une production du Module 05 et une trace du Module 06. Vérifiez leur chemin.`,`Pour chacune, écrivez une compétence et un résultat observable. Entourez le point à vérifier.`]}]},{id:`prompt-maitre`,nav:`Prompt maître`,title:`Utiliser l’IA pour classer et comparer`,intro:`Commencez par le mode A pour inventorier. Passez au mode B après avoir vérifié les fichiers et anonymisé les informations transmises.`,blocks:[{type:`code`,title:`Instruction prête à copier`,text:`Aide-moi à inventorier mes productions réelles des Modules 01 à 06. Demande d’abord mon activité, mon destinataire et l’action attendue.

Mode A — classe chaque production de ma liste anonymisée par module, compétence possible, utilité professionnelle et accès à vérifier. Signale les doublons probables et les informations manquantes. Arrête-toi pour ma vérification humaine.

Mode B — après confirmation de l’inventaire, propose de six à dix preuves distinctes, dont une production M05, une trace M06 et un avant/après. Pour chaque preuve, distingue ma contribution, le rôle de l’IA, le contrôle humain, le résultat à vérifier et la limite.

Utilise uniquement les informations que je fournis. Si un fait manque, pose une question ou indique « à confirmer ». Laisse-moi décider des preuves retenues.

Voici mon inventaire anonymisé [à compléter].`},{type:`links`,items:[{title:`Prompts candidats S25`,text:`Six consignes pour inventorier, sélectionner, construire la matrice, décrire la progression, adapter et auditer.`,href:`./module-07/01-SEANCES/S25/prompts-candidats.md`}]}]},{id:`controle`,nav:`Contrôle qualité`,title:`Vérifier le dossier avant S26`,intro:`Cochez un point après avoir effectué le contrôle. Le suivi dans le navigateur reste une aide à la relecture. Consignez la décision humaine dans la Preuve 25.`,blocks:[{type:`checklist`,title:`Points à contrôler`,items:[{id:`positionnement`,text:`L’activité, le besoin, le destinataire et l’action attendue sont formulés.`},{id:`inventaire`,text:`Les productions des Modules 01 à 06 sont inventoriées.`},{id:`selection`,text:`La sélection contient de six à dix preuves distinctes et accessibles.`},{id:`modules`,text:`Une production M05 et une trace M06 figurent dans la sélection.`},{id:`matrice`,text:`La matrice relie chaque compétence démontrée à une preuve principale.`},{id:`progression`,text:`L’avant/après cite une correction, un test et un résultat observable.`},{id:`explication`,text:`Je peux expliquer trois preuves représentatives, le rôle de l’IA et mon contrôle.`},{id:`confidentialite`,text:`J’ai vérifié les accès, retiré les données sensibles des copies de présentation et vérifié les droits de partage.`},{id:`decision`,text:`La Preuve 25 indique la décision et l’action prioritaire.`}]},{type:`details`,title:`Statuts de travail`,items:[{title:`À compléter`,text:`Une preuve manque, un accès échoue ou un risque reste à traiter. Donnez une correction prioritaire et refaites le contrôle concerné.`},{title:`Sélection équilibrée`,text:`Les preuves couvrent plusieurs compétences utiles. Terminez la vérification des accès et la documentation avant l’assemblage.`},{title:`Prêt pour la séance 26`,text:`La sélection, la matrice et l’avant/après sont disponibles et expliqués. Le formateur confirme la préparation au passage en S26. La validation du portfolio intervient dans la suite du parcours.`}]}]},{id:`exemple`,nav:`Exemple`,title:`Montrer une correction testable`,intro:`Cas pédagogique fictif. Le mini-site Atelier Horizon doit permettre aux visiteurs de repérer le bouton « Demander une information » et d’accéder à la section de contact.`,blocks:[{type:`cards`,items:[{title:`Avant`,text:`Le bouton présente un contraste faible. La capture permet de constater le défaut visuel. Il faut ouvrir le site pour tester la destination.`},{title:`Correction`,text:`Le candidat améliore le contraste et relie le bouton à la section de contact. L’IA peut proposer une correction CSS et suggérer des cas de test.`},{title:`Après`,text:`Le bouton est lisible, accessible au clavier et mène à la section de contact. Ouvrez la page corrigée pour reproduire le contrôle.`}]},{type:`note`,title:`Compétence et limite`,text:`Le test montre que le lien rejoint sa destination dans la copie de démonstration. Consignez le navigateur et la situation vérifiés. L’usage du site par son public demande une mesure distincte.`},{type:`links`,title:`Traces de la démonstration`,items:[{title:`A · État initial`,text:`Repérer le défaut de contraste sur la capture.`,href:`./demo/01-capture-etat-initial.webp`},{title:`B · Page corrigée`,text:`Tester le bouton, sa destination et l’accès au clavier.`,href:`./demo/02-mini-site-corrige/index.html`},{title:`C · Fiche de preuve`,text:`Relier les deux traces, la correction et le résultat observé.`,href:`./demo/03-fiche-preuve-correction-bouton.html`}]}]},{id:`preparation-s26`,nav:`Préparation de S26`,title:`Passer de la sélection au portfolio`,intro:`Pour le lundi 21 décembre 2026, apportez votre sélection confirmée, votre matrice, votre avant/après et les chemins vérifiés vers vos productions.`,blocks:[{type:`list`,title:`À préparer pour lundi`,items:[`Choisissez une preuve principale à présenter dès l’introduction.`,`Relisez votre phrase sur l’activité, le besoin et le destinataire.`,`Gardez les fichiers à leur emplacement et préparez les références pour l’index du portfolio.`,`Notez la limite du dossier et la correction prioritaire encore ouverte.`]},{type:`links`,title:`Supports des prochaines séances`,items:[{title:`S26 · Portfolio V1`,text:`Assembler le portfolio et vérifier les références.`,href:`./module-07/01-SEANCES/S26/README.md`},{title:`S27 · Pitch et présélection`,text:`Préparer un pitch de trois à cinq minutes et une démonstration courte.`,href:`./module-07/01-SEANCES/S27/README.md`},{title:`S28 · Séance finale`,text:`Préparer la présentation finale et les questions du jury.`,href:`./module-07/01-SEANCES/S28/README.md`}]}]},{id:`ressources`,nav:`Ressources`,title:`Télécharger les supports de la séance`,intro:`Ouvrez les ressources utiles à votre rôle. Les modèles Markdown s’éditent directement dans VS Code.`,blocks:[{type:`links`,items:[{title:`Fiche candidat`,text:`Positionnement, inventaire et exercices de sélection.`,href:`./module-07/01-SEANCES/S25/fiche-candidat.md`},{title:`Support formateur`,text:`Objectifs, déroulé et consignes d’animation.`,href:`./module-07/01-SEANCES/S25/support-formateur.md`},{title:`Checklist S25`,text:`Contrôler les fichiers, la progression et la confidentialité.`,href:`./module-07/01-SEANCES/S25/checklist-controle.md`},{title:`Modèle Preuve 25`,text:`Documenter trois preuves représentatives et la décision de séance.`,href:`./module-07/01-SEANCES/S25/preuve-25.md`},{title:`Lire le guide et voir les affiches`,text:`Guide source en PDF et Word, et les neuf affiches originales du Module 07.`,href:`./lecture-module-07.html`},{title:`Dossier Module 07`,text:`Accéder au parcours, aux guides, aux modèles et à l’évaluation.`,href:`./module-07/README.md`},{title:`Programme-cadre`,text:`Consulter le calendrier et les critères de la finale.`,href:`./module-07/programme-cadre.md`},{title:`Affiche de présentation S25`,text:`Retrouver le visuel pédagogique de la séance.`,href:`./images/s25-affiche.webp`}]},{type:`links`,title:`Affiches des sept fiches`,items:[{title:`Comprendre une preuve`,text:`Identifier une compétence et un résultat.`,href:`./images/fiche-01.webp`},{title:`Cadrer votre activité`,text:`Définir le destinataire et son besoin.`,href:`./images/fiche-02.webp`},{title:`Inventorier`,text:`Relever les productions et vérifier leurs accès.`,href:`./images/fiche-03.webp`},{title:`Sélectionner`,text:`Comparer et justifier les décisions.`,href:`./images/fiche-04.webp`},{title:`Construire la matrice`,text:`Associer les compétences aux preuves.`,href:`./images/fiche-05.webp`},{title:`Montrer l’avant/après`,text:`Documenter une correction et son test.`,href:`./images/fiche-06.webp`},{title:`Contrôler`,text:`Constituer la Preuve 25.`,href:`./images/fiche-07.webp`}]}]}],a=[{id:`portfolio`,title:`Le portfolio professionnel`,description:`Productions, preuves et progression.`,source:`Affiche-portfolio-module07.png`,width:800,height:1131,sha256:`af0f732b26c5f9ac43c6b84a7220471f1adeeab0fdade4cc7beab9117dcffddc`},{id:`module`,title:`Le parcours du Module 07`,description:`De la sélection à la présentation finale.`,source:`Affiche-présentation-module-O7.png`,width:768,height:1200,sha256:`c56a14b3160fcd146d5d79607a5b332bf3e05084440592b7c0f519dd28ce7b46`},{id:`s25`,title:`S25 · Sélectionner les preuves`,description:`Inventorier, comparer, relier et contrôler.`,source:`Affiche-presentation-seance-25-MODULE07.png`,width:800,height:1200,sha256:`26392a6cbf69c78f69e70b1c129b8ed2f7ef6309b44485b33b4afd8ed7c56c17`},{id:`s26`,title:`S26 · Construire le portfolio`,description:`Assembler les preuves confirmées.`,source:`Affiche-presentation-seance-26-Module07.png`,width:569,height:1200,sha256:`9ed63dc4ad6adf26191980f1e04abcebe3c1cf1155b6c41162b761282c9e25f4`},{id:`s27`,title:`S27 · Préparer le pitch`,description:`Expliquer et démontrer sa progression.`,source:`affiche-presentation-seance-27-pitch-portfolio-ln-ia.png`,width:800,height:1200,sha256:`dfcb4b22f88bf9f841d50fde326441c900c3b323d55a957a7942155f98f08584`},{id:`s28`,title:`S28 · La finale`,description:`28 décembre 2026 à 19H00 GMT · Madame Aïcha, Madame Amal, Monsieur Fayçal et Monsieur Saïd. Projets à dévoiler prochainement.`,source:`Affiche-finale-28-decembre-2026-quatre-finalistes.png`,width:1024,height:1536,sha256:`c5324292a3430716ba5060ef12ea309df64b92a72cc35316d4faa4caba07a756`},{id:`guide`,title:`Le guide source`,description:`Le cadre pédagogique du Module 07.`,source:`couverture-guide-source-module-07.png`,width:800,height:1131,sha256:`fc00f47ffc745cfda5c47cf2fb8eb00ec4ff05f8d7a2e1169318a9f262f1ce42`}],o={accueil:{action:`Comprendre le but de S25.`,outcome:`Une progression à démontrer.`},livrables:{action:`Ouvrir les trois modèles et repérer leur emplacement.`,outcome:`Une sélection, une matrice et la Preuve 25.`},prerequis:{action:`Réunir vos productions accessibles et un avant/après.`,outcome:`Un dossier de départ exploitable, avec M05 et M06.`},methode:{action:`Suivre les sept étapes et justifier chaque décision.`,outcome:`Six à dix preuves distinctes reliées à vos compétences.`},demonstration:{action:`Explorer les preuves réelles, leurs sources et les contrôles du Challenge Automne.`,outcome:`Une règle de sélection que vous savez appliquer.`},atelier:{action:`Réaliser le parcours sur vos propres productions.`,outcome:`Les trois livrables renseignés et les fichiers ouverts.`},"prompt-maitre":{action:`Fournir un inventaire anonymisé, puis contrôler les propositions.`,outcome:`Une aide au classement, validée par votre décision humaine.`},controle:{action:`Tester chaque point avant de le cocher.`,outcome:`Les accès, la progression et la confidentialité contrôlés.`},exemple:{action:`Comparer les deux états et lire la fiche de preuve.`,outcome:`Un modèle concret pour expliquer votre propre correction.`},"preparation-s26":{action:`Confirmer vos preuves et préparer leurs références.`,outcome:`Un dossier prêt à être assemblé en portfolio le 21 décembre.`},ressources:{action:`Télécharger les supports utiles et consulter les affiches.`,outcome:`Les bons modèles et les repères visuels du Module 07.`}},s=new URL(`OFL-Inter-RF0OG9Le.txt`,import.meta.url).href,c=new URL(`OFL-Barlow-Condensed-Bz6qbqoO.txt`,import.meta.url).href;if(i.length!==11||new Set(i.map(e=>e.id)).size!==11)throw Error(`Le parcours doit comporter exactement onze rubriques distinctes`);var l=i[0];if(!l)throw Error(`Rubrique d’accueil absente`);var u=e=>e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`),d=e=>`./`+e.replace(/^\.?\//,``),f=d(`module-07/01-SEANCES/S25/fiche-candidat.md`),p=r.find(e=>e.isCurrent)??r[0];function m(e){return e.startsWith(`#`)||/^https?:\/\//i.test(e)?u(e):u(d(e))}function h(e){return!/^https?:\/\//i.test(e)&&/\.(md|zip)$/i.test(e)?` download`:``}function g(e){return`
    <div class="calendar-band">
      <div class="container">
        <div class="calendar-heading">
          <h2 id="calendar-heading">Calendrier du Module 07</h2>
          <a href="#preparation-s26">Préparer la suite <span aria-hidden="true">↗</span></a>
        </div>
        <ol class="calendar" aria-labelledby="calendar-heading">
          ${e.map(e=>`
            <li${e.isCurrent?` aria-current="step"`:``}>
              <div class="calendar-date"><strong>${u(e.code)}</strong><span>${u(e.date)}</span></div>
              <p>${u(e.title)}</p>
              <small>${u(e.summary)}</small>
            </li>`).join(``)}
        </ol>
      </div>
    </div>`}function _(e,t){let n=e.title?`<h3>${u(e.title)}</h3>`:``,r=e.title?`h4`:`h3`;switch(e.type){case`cards`:return`<div class="block">${n}<div class="cards">
        ${e.items.map(e=>`
          <article class="card">
            ${e.tag?`<p class="card-tag">${u(e.tag)}</p>`:``}
            <${r}>${e.href?`<a href="${m(e.href)}"${h(e.href)}>${u(e.title)}</a>`:u(e.title)}</${r}>
            <p>${u(e.text)}</p>
          </article>`).join(``)}
      </div></div>`;case`list`:{let t=e.ordered?`ol`:`ul`;return`<div class="block prose">${n}<${t}>${e.items.map(e=>`<li>${u(e)}</li>`).join(``)}</${t}></div>`}case`note`:return`<aside class="block note">${n}<p>${u(e.text)}</p></aside>`;case`text`:return`<div class="block prose">${n}<p>${u(e.text)}</p></div>`;case`steps`:return`<div class="block">${n}<ol class="steps">
        ${e.items.map(e=>`<li>
          <div>
            ${e.tag?`<p class="card-tag">${u(e.tag)}</p>`:``}
            <${r}>${u(e.title)}</${r}>
            <p>${u(e.text)}</p>
          </div>
        </li>`).join(``)}
      </ol></div>`;case`details`:return`<div class="block">${n}<div class="accordions">
        ${e.items.map(e=>`
          <details>
            <summary>${e.tag?`<span class="card-tag">${u(e.tag)}</span>`:``}<span>${u(e.title)}</span></summary>
            <div>
              <p>${u(e.text)}</p>
              ${e.href?`<a href="${m(e.href)}"${h(e.href)}>Ouvrir la ressource <span aria-hidden="true">↗</span></a>`:``}
            </div>
          </details>`).join(``)}
      </div></div>`;case`code`:return`<div class="block prompt-panel">${n}<pre id="${t}" tabindex="0"><code>${u(e.text)}</code></pre>
        <div class="prompt-actions"><button type="button" class="button secondary" data-copy="${t}">Copier le prompt</button>
        <span role="status" aria-live="polite"></span></div>
      </div>`;case`checklist`:return`<div class="block checklist" data-checklist>
        ${n}<div class="checklist-summary">
          <progress value="0" max="${e.items.length}" aria-label="Progression de la checklist"></progress>
          <output aria-live="polite">0 sur ${e.items.length}</output>
        </div>
        <ul>${e.items.map(e=>`
          <li><label><input type="checkbox" value="${u(e.id)}" /><span>${u(e.text)}</span></label></li>`).join(``)}</ul>
        <p class="checklist-status"></p>
      </div>`;case`table`:return`<div class="block">${n}
        <div class="table-scroll" role="region" tabindex="0" aria-label="${u(e.title??`Tableau de l’atelier`)}">
          <table>
            <thead><tr>${e.headers.map(e=>`<th scope="col">${u(e)}</th>`).join(``)}</tr></thead>
            <tbody>${e.rows.map(e=>`<tr>${e.map(e=>`<td>${u(e)}</td>`).join(``)}</tr>`).join(``)}</tbody>
          </table>
        </div>
      </div>`;case`links`:return`<div class="block">${n}<ul class="resource-links">
        ${e.items.map(e=>`
          <li><a href="${m(e.href)}"${h(e.href)}>
            <span><strong>${u(e.title)}</strong><span>${u(e.text)}</span></span>
            <span class="resource-icon" aria-hidden="true">${h(e.href)?`↓`:`↗`}</span>
          </a></li>`).join(``)}
      </ul></div>`}}function v(e){return e.blocks?.map((t,n)=>_(t,`${e.id}-bloc-${n+1}`)).join(``)??``}function y(){return`<div class="poster-library" aria-labelledby="affiches-heading">
    <div class="library-heading"><p class="eyebrow">Identité visuelle LN-IA</p><h3 id="affiches-heading">Les affiches du Module 07</h3>
    <p>Sept visuels de référence, de la sélection des preuves à la finale. Cliquez sur une affiche pour l’agrandir.</p></div>
    <p class="poster-notice"><strong>Repère de calendrier.</strong> Certaines dates intégrées aux affiches proviennent d’une édition antérieure. Pour cet atelier, le calendrier du 18 au 28 décembre 2026 fait foi.</p>
    <div class="poster-grid">${a.map(e=>`<article class="poster-card">
      <button type="button" class="poster-preview" data-poster="${e.id}" aria-label="Agrandir : ${u(e.title)}">
        <img src="${d(`images/module-07/${e.id}.webp`)}" width="${e.width}" height="${e.height}" loading="lazy" decoding="async" alt="${u(e.title)} · affiche pédagogique LN-IA" />
        <span aria-hidden="true">Agrandir ↗</span>
      </button>
      <div class="poster-caption"><h4>${u(e.title)}</h4><p>${u(e.description)}</p>
      <a href="${d(`images/module-07/${e.id}.png`)}" download>Télécharger l’original PNG ↓</a></div>
    </article>`).join(``)}</div>
  </div>`}function b(){let r=[{name:`INSTRUCTIONS-PRODUCTION-S25.md`,title:`Instructions de production`,text:e},{name:`PROMPT-MAITRE-PRODUCTION-S25.md`,title:`Prompt maître de production`,text:t},{name:`AGENTS.md`,title:`AGENTS · Suivi, contrôle et qualité`,text:n}];return`<div class="real-demo" aria-labelledby="demo-reelle-heading">
    <h3 id="demo-reelle-heading">Explorer le Challenge Automne réel</h3>
    <p>Dix preuves documentées, quatorze vues et les sources vérifiables des Modules 01 à 07. La PWA, sa correction avant/après et les productions Git/GitHub S23 sont présentes dans la démonstration.</p>
    <div class="demo-actions">
      <a class="button primary" href="${d(`demonstration-reelle/index.html`)}" target="_blank" rel="noopener">Ouvrir la démonstration intégrée ↗</a>
      <a class="button secondary" href="https://elhisse-clprepas.github.io/demonstration-challenge-automne-s25/" target="_blank" rel="noopener" data-demo-pages>GitHub Pages de la démonstration ↗</a>
      <a href="https://github.com/elhisse-CLPrepas/demonstration-challenge-automne-s25" target="_blank" rel="noopener">Consulter le dépôt GitHub ↗</a>
    </div>
    <p>La vue ci-dessous est une copie locale versionnée de la démonstration 1.1.0. Pour une projection plus grande, ouvrez-la dans un nouvel onglet. Le lien GitHub Pages donne accès à la version autonome.</p>
    <iframe class="real-demo-frame" title="Démonstration réelle du Challenge Automne S25" src="${d(`demonstration-reelle/index.html`)}" loading="lazy"></iframe>
    <p><a href="${d(`demonstration-reelle/synchronisation.json`)}">Version, commit source et empreintes de la copie intégrée</a></p>
    <h3 id="pilotage-demonstration">Les trois fichiers de pilotage</h3>
    <p>Édition intégrée 1.1 : mandat réel validé, production, suivi et contrôle. Ouvrez chaque document pour le lire ou le copier ; les fichiers Markdown sont également téléchargeables.</p>
    <div class="accordions">${r.map((e,t)=>`<details data-pilotage><summary>${u(e.title)}</summary><div>
      <pre class="pilotage-source" id="pilotage-source-${t}" tabindex="0"><code>${u(e.text)}</code></pre>
      <div class="prompt-actions"><button type="button" class="button secondary" data-copy="pilotage-source-${t}">Copier le document</button><span role="status" aria-live="polite"></span></div>
      <a href="${d(`pilotage-demonstration/${e.name}`)}" download>Télécharger ${u(e.name)} ↓</a>
    </div></details>`).join(``)}</div>
  </div>`}function x(e,t){let n=o[e.id],r=i[t],a=i[t+2];return`
    <section class="lesson-section" id="${u(e.id)}" aria-labelledby="titre-${u(e.id)}">
      <p class="rubric-label">Rubrique ${String(t+2).padStart(2,`0`)} / 11 · ${u(e.nav)}</p>
      <div class="section-heading">
        <span class="section-number" aria-hidden="true">${String(t+2).padStart(2,`0`)}</span>
        <h2 id="titre-${u(e.id)}">${u(e.title)}</h2>
      </div>
      ${e.intro?`<p class="section-intro">${u(e.intro)}</p>`:``}
      <dl class="rubric-contract"><div><dt>Votre action</dt><dd>${u(n.action)}</dd></div><div><dt>Résultat attendu</dt><dd>${u(n.outcome)}</dd></div></dl>
      ${v(e)}
      ${e.id===`demonstration`?b():``}
      ${e.id===`ressources`?y():``}
      <nav class="rubric-pagination" aria-label="Navigation après ${u(e.nav)}">
        ${r?`<a href="#${r.id}">← ${u(r.nav)}</a>`:``}
        ${a?`<a href="#${a.id}">${u(a.nav)} →</a>`:`<a href="#accueil">Revenir à l’accueil ↑</a>`}
      </nav>
    </section>`}function S(e){let t=/ de (?:votre|sa) progression$/iu.exec(e.title);return t?`${u(e.title.slice(0,t.index))} <em>${u(t[0].trim())}</em>`:u(e.title)}var C=document.querySelector(`#site-header`),w=document.querySelector(`#contenu`),T=document.querySelector(`#site-footer`);if(!C||!w||!T)throw Error(`Structure de page incomplète`);C.innerHTML=`
  <div class="container header-inner">
    <a class="brand" href="#accueil" aria-label="LN-IA · Accueil de l’atelier">
      <img src="${d(`images/logo-ln-ia.webp`)}" width="82" height="41" alt="LN-IA" />
      <span>LN-IA <small>Module 07 · Atelier S25</small></span>
    </a>
    <nav class="top-links" aria-label="Accès rapides">
      <a href="#demonstration">Démonstration</a>
      <a href="#livrables">Livrables</a>
      <a href="#atelier">Atelier</a>
      <a href="#ressources">Ressources</a>
    </nav>
    <button class="button secondary projection-button" type="button" aria-pressed="false" data-projection>Projection</button>
  </div>
  <div class="reading-progress" aria-hidden="true"></div>`,w.innerHTML=`
  <section class="hero" id="accueil" aria-labelledby="titre-accueil">
    <div class="container">
      <div class="hero-layout">
        <div>
          <p class="eyebrow">01 / 11 · Accueil <span aria-hidden="true">/</span> Module 07 <span aria-hidden="true">/</span> S25</p>
          <h1 id="titre-accueil">${S(l)}</h1>
          ${l.intro?`<p class="hero-lead">${u(l.intro)}</p>`:``}
          <div class="hero-actions">
            <a class="button primary" href="#atelier">Commencer l’atelier <span aria-hidden="true">↓</span></a>
            <a class="button secondary" href="${u(f)}" download>Fiche candidat <span aria-hidden="true">↓</span></a>
          </div>
          ${p?`<p class="hero-date">${u(p.date)}${p.date.includes(`2026`)?``:` 2026`}</p>`:``}
        </div>
        <figure class="hero-art official-poster">
          <button type="button" class="poster-preview" data-poster="s25" aria-label="Agrandir l’affiche officielle S25">
            <img src="${d(`images/module-07/s25.webp`)}" width="800" height="1200" alt="Affiche LN-IA S25 : sélectionner les preuves qui démontrent la progression" fetchpriority="high" decoding="async" />
            <span aria-hidden="true">Explorer l’affiche S25 ↗</span>
          </button>
          <figcaption>Le fil conducteur : une production, une compétence, un résultat vérifiable.</figcaption>
        </figure>
      </div>
      <div class="session-brief" aria-label="Repères de la séance"><span><strong>11</strong> rubriques</span><span><strong>90–120 min</strong> d’atelier</span><span><strong>3</strong> livrables</span><span><strong>6–10</strong> preuves</span></div>
      <p class="human-rule">L’IA assiste. L’humain pilote, contrôle et décide.</p>
      ${v(l)}
    </div>
  </section>
  ${g(r)}
  <div class="container workspace">
    <nav class="section-index" aria-label="Les onze rubriques de l’atelier">
      <div class="index-inner">
        <p>Les 11 rubriques</p><small class="index-caption">Sélectionner · prouver · préparer</small>
        <ol>
          ${i.map((e,t)=>`<li><a href="#${u(e.id)}"><span aria-hidden="true">${String(t+1).padStart(2,`0`)}</span>${u(e.nav)}</a></li>`).join(``)}
        </ol>
        <button type="button" class="text-button" data-print>Imprimer le support <span aria-hidden="true">↗</span></button>
      </div>
    </nav>
    <div class="lesson-content">${i.slice(1).map(x).join(``)}</div>
  </div>
  <dialog class="poster-dialog" aria-labelledby="poster-dialog-title">
    <div class="dialog-toolbar"><h2 id="poster-dialog-title">Affiche du Module 07</h2><button type="button" class="button secondary" data-close-poster>Fermer ×</button></div>
    <p>Visuel de référence. Le calendrier de décembre 2026 affiché sur le site fait foi.</p>
    <img alt="" />
    <a class="button secondary" data-poster-download download>Télécharger l’original PNG ↓</a>
  </dialog>`;var E=w.querySelector(`.poster-dialog`),D=null;w.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target.closest(`[data-poster]`):null,n=a.find(e=>e.id===t?.dataset.poster);if(!n||!t)return;D=t,E.querySelector(`h2`).textContent=n.title;let r=E.querySelector(`img`);r.src=d(`images/module-07/${n.id}.png`),r.alt=`${n.title} · affiche pédagogique LN-IA`,E.querySelector(`[data-poster-download]`).href=r.src,E.showModal()}),E.querySelector(`[data-close-poster]`)?.addEventListener(`click`,()=>E.close()),E.addEventListener(`click`,e=>{e.target===E&&E.close()}),E.addEventListener(`close`,()=>D?.focus()),T.innerHTML=`
  <div class="container footer-inner">
    <div class="footer-brand"><img src="${d(`images/logo-ln-ia.webp`)}" width="96" height="48" alt="Logo LN-IA" loading="lazy" /><strong>Laboratoire Numérique IA</strong><p>Challenge 100 Jours · Module 07</p></div>
    <div class="footer-actions">
      <a href="#accueil">Retour en haut <span aria-hidden="true">↑</span></a>
      <details>
        <summary>Licences typographiques</summary>
        <div><a href="${u(s)}" download>Inter</a> · <a href="${u(c)}" download>Barlow Condensed</a></div>
      </details>
    </div>
  </div>`;var O=`ln-ia-challenge-automne-2026-s25-checks`,k=[...w.querySelectorAll(`[data-checklist]`)],A=[...w.querySelectorAll(`[data-checklist] input`)],j;try{j=JSON.parse(localStorage.getItem(O)??`[]`)}catch{j=[]}var M=new Set(Array.isArray(j)?j:[]);A.forEach(e=>{e.checked=M.has(e.value)});function N(){k.forEach(e=>{let t=e.querySelectorAll(`input:checked`).length,n=e.querySelector(`progress`),r=e.querySelector(`output`);n&&r&&(n.value=t,r.value=`${t} sur ${n.max}`)})}w.addEventListener(`change`,e=>{let t=e.target;if(!(t instanceof HTMLInputElement)||!t.closest(`[data-checklist]`))return;let n=A.filter(e=>e.checked).map(e=>e.value);try{localStorage.setItem(O,JSON.stringify(n))}catch{k.forEach(e=>{let t=e.querySelector(`.checklist-status`);t&&(t.textContent=`Les coches restent actives jusqu’à la fermeture de cette page.`)})}N()}),N(),w.addEventListener(`click`,async e=>{let t=e.target instanceof Element?e.target.closest(`[data-copy]`):null;if(!t?.dataset.copy)return;let n=document.getElementById(t.dataset.copy)?.querySelector(`code`),r=t.parentElement?.querySelector(`[role="status"]`);if(n&&r)try{await navigator.clipboard.writeText(n.textContent??``),r.textContent=`Texte copié.`}catch{let e=document.createRange();e.selectNodeContents(n);let t=window.getSelection();t?.removeAllRanges(),t?.addRange(e),r.textContent=`Texte sélectionné. Utilisez Ctrl+C ou ⌘+C.`}});var P=C.querySelector(`[data-projection]`);P?.addEventListener(`click`,()=>{let e=document.documentElement.classList.toggle(`is-projection`);P.setAttribute(`aria-pressed`,String(e)),P.textContent=e?`Quitter la projection`:`Projection`}),w.querySelector(`[data-print]`)?.addEventListener(`click`,()=>window.print());var F=[];window.addEventListener(`beforeprint`,()=>{F=[...document.querySelectorAll(`.lesson-content details:not([open])`)],F.forEach(e=>{e.open=!0})}),window.addEventListener(`afterprint`,()=>{F.forEach(e=>{e.open=!1}),F=[]});var I=[...w.querySelectorAll(`.section-index a`)],L=i.map(e=>document.getElementById(e.id)),R=C.querySelector(`.reading-progress`),z=-1,B=0;function V(){B=0;let e=(C?.getBoundingClientRect().height??0)+44,t=0;for(let[n,r]of L.entries())r&&r.getBoundingClientRect().top<=e&&(t=n);let n=document.documentElement.scrollHeight-window.innerHeight;n>0&&window.scrollY>=n-2&&(t=I.length-1),t!==z&&(I[z]?.removeAttribute(`aria-current`),I[t]?.setAttribute(`aria-current`,`location`),z=t),R&&(R.style.transform=`scaleX(${n>0?Math.min(1,window.scrollY/n):0})`)}function H(){B||=requestAnimationFrame(V)}if(location.hash){let e=document.getElementById(location.hash.slice(1));requestAnimationFrame(()=>e?.scrollIntoView({behavior:`instant`}))}window.addEventListener(`scroll`,H,{passive:!0}),window.addEventListener(`resize`,H),H();