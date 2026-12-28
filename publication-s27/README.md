# Configuration GitHub Pages S27

Décisions du pilote, 28 décembre 2026 : phase 7 validée ; versionnement local/distant et Pages demandés. Première publication de la démonstration autorisée explicitement depuis feat/pitch-presentation-seance-27, dossier /, sans fusion.

## Atelier

Le workflow pages-s27.yml est manuel (workflow_dispatch), limité à main après la revue et la fusion humaines prévues par le prompt. Aucun déclenchement sur push ou pull_request. Il utilise les dépendances déjà déclarées et le build edition-automne-s27/phase8/dist, avec base Vite ./.

Le transport origin annonce SHA-256, contre SHA-1 local. Le commit historique 467a515 reste inchangé ; ne pas convertir l'historique ni le remplacer par un dépôt reconstruit sans décision du pilote. La configuration ne prouve pas un déploiement.

## Démonstration indépendante

Site statique autonome, commit 1138bac3620b38324948091961f40ea2ed45d512, branche feat/pitch-presentation-seance-27, source /. Le dépôt ne contient pas de main. La publication directe de cette première version a été autorisée dans la conversation ; aucune fusion automatique.

La méthode Pages depuis une branche reconstruit le site aux futurs push sur cette source. Ne pousser qu'après contrôle du contenu. Les répétitions restent à consigner, sans statut de candidat inventé.

## Références officielles

- [Configuration de la source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Workflows Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [API Pages](https://docs.github.com/en/rest/pages/pages)

Rapporter le commit et vérifier l'URL publique avant de déclarer le site publié.
