# S27 Automne — intégration du guide et recette finale
Date : 28 décembre 2026. Pilote : Prof. Abderrahman EL HISSE.

**Statut pédagogique : À COMPLÉTER.** Les phases 6 et 7 sont validées par le pilote. La demande explicite de terminer le versionnement local et distant et de configurer Pages autorise les opérations Git et Pages décrites ci-dessous ; elle ne fournit pas les trois répétitions humaines manquantes.

## Sources et périmètre
AGENTS racine et Automne, prompt maître original (phases 7 à 11), README et rapports des phases 5 à 7, contenus de phase 6, guide validé de phase 7, état réel des deux dépôts et décisions du pilote. Les sources pédagogiques S25/S26/S27 rapprochées lors des phases précédentes sont réutilisées ; aucun nouveau résultat ni chronométrage n'est inventé.

Une copie autonome de travail a été créée dans [edition-automne-s27/phase8](../edition-automne-s27/phase8/README.md), avec les styles partagés LN-IA. Les onze rubriques, six blocs, quatre questions, preuve P07, avant/après et secours local sont conservés. Le PDF validé est copié à l'identique ; seules les destinations des liens des compagnons HTML/Markdown sont adaptées. Le site propose aussi le lien public vérifié de la démonstration indépendante.

Trois copies des livrables pédagogiques et un journal vierge sont dans [livrables-s27/phase8-automne](../livrables-s27/phase8-automne/journal-repetitions-a-completer.md). Les originaux et le rapport de phase 3 déjà modifié restent préservés.

## Commandes principales
~~~powershell
npm run build -- --config edition-automne-s27/phase8/vite.config.js
npm run preview -- --config edition-automne-s27/phase8/vite.config.js
node scripts/controler-phase8-s27-2026-12-28.mjs
python scripts/controler-guide-distribution-phase8-s27.py
python scripts/controler-public-demo-s27-2026-12-28.py
node scripts/controler-visuel-public-demo-s27.mjs
~~~

Node.js 24, npm 11, Vite 7.3.6 déjà présents ; aucune installation nouvelle. Le build réussit avec base relative ./ et sortie isolée. Le workflow atelier emploie les mêmes commandes et le verrou existant.

## Résultats observés
- [Recette applicative](controle-phase8-automne-2026-12-28/recette/recette-integration.json) : 74 contrôles réussis, dont 360/768/1024/1440 px et projection 16:9, clavier et focus, modes atelier et pitch, chronomètres locaux, export du journal, sources, secours et absence d'erreur JavaScript.
- Après ajout du lien public, nouveau build réussi et [contrôle ciblé](controle-phase8-automne-2026-12-28/controle-guide-et-distribution.json) : 41 liens du guide vérifiés, PDF servi identique, 201 fichiers de distribution examinés, aucun motif sensible ciblé détecté.
- PDF : huit pages déjà contrôlées en phase 7, empreinte SHA-256 f580ed418f850e009f2c51a71eab2acfe8f1b134e45455cb9198718f8ffc2ba7.
- Démonstration : 176 contrôles HTTP réussis ; fichiers publics conformes aux blobs du commit 1138bac3620b38324948091961f40ea2ed45d512.
- Six vues publiques inspectées à 360 et 1440 px : accueil, secours P07 et S25. Aucun débordement ni exception JavaScript observé. Une requête automatique favicon hors dépôt renvoie 404 ; une image vide sans src attend la sélection de galerie. Les images effectivement demandées répondent.
- Cinq liens Markdown historiques pointent vers des pièces non livrées : un audit cité par P03 et quatre fichiers de recette cités par P08. Ils ne font pas partie du parcours P07 ; cette limite est conservée dans l'audit public.

Le contrôle automatisé et les captures ne constituent pas une certification exhaustive d'accessibilité ou de confidentialité. Les contrôles de phase 7 sur le PDF et les contrastes de phase 6 sont réutilisés parce que les fichiers correspondants sont inchangés.

## Versionnement et Pages
La démonstration est poussée sans force sur feat/pitch-presentation-seance-27, sans modifier son commit ni son identité. Le pilote a autorisé explicitement sa première publication depuis cette branche, dossier /, sans fusion. Pages indique built pour le commit 1138bac ; HTTPS est activé. [Ouvrir le site public contrôlé](https://elhisse-clprepas.github.io/demonstration-pitch-s27-ln-ia/).

L'atelier est configuré en mode Pages workflow. Le workflow préparé est manuel, limité à main après revue et fusion humaines ; aucun déclenchement sur push ou PR. Son transport distant annonce SHA-256 alors que le dépôt local utilise SHA-1. La configuration Pages ne signifie donc pas que l'atelier est publié. Le compte rendu Git final donnera le nouveau commit local et le résultat de sa tentative d'envoi.

## Arrêt et décisions restantes
**MINI-SITE ET PITCH CONTRÔLÉS — DÉCISION HUMAINE REQUISE** pour la maîtrise orale : consigner trois répétitions réelles du pitch, de la démonstration et des réponses, avec les durées et corrections. Les estimations audio antérieures restent des estimations ; la cible de démonstration 2 min 30 ne devient pas une observation.

**GITHUB PAGES CONTRÔLÉ — VALIDATION HUMAINE FINALE REQUISE** pour la démonstration publiée. Aucun statut de candidat ni disponibilité pour une finale n'est déduit des contrôles techniques.

**BLOQUÉ — DÉCISION OU SOURCE MANQUANTE** pour l'envoi distant de l'atelier tant que le transport n'accepte pas son historique Git existant. Ne pas convertir ou reconstruire cet historique, ne pas fusionner automatiquement et ne pas remplacer origin sans décision du pilote.
