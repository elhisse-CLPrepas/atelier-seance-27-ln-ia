# Atelier S27 — édition Automne

Socle de phase 5, préparé le 28 décembre 2026. **Statut : À COMPLÉTER.** Les onze rubriques, la charte LN-IA, le logo et la navigation sont présents. L’intégration détaillée, le mode présentation, le chronomètre et le guide relèvent des phases suivantes.

## Lancer depuis la racine S27

```powershell
npm run dev -- --config edition-automne-s27/vite.config.js
npm run build -- --config edition-automne-s27/vite.config.js
npm run preview -- --config edition-automne-s27/vite.config.js
```

Adresse locale de dev/preview : http://127.0.0.1:8275/. Arrêter avec Ctrl+C. Vite est réutilisé depuis le package racine déclaré ; aucune installation nouvelle, aucun nouveau verrou généré. Node.js 24.12.0, npm 11.6.2, Vite installé 7.3.6. La sortie est exclusivement `edition-automne-s27/dist/`. Le `dist/` historique de la racine reste intact.

## Deux périmètres

L’atelier prépare les participants. Le dossier voisin `demonstration-pitch-s27-autonome/` contient le cas réel et prépare son dépôt indépendant. Le site d’atelier ne dépend pas de ce dossier pour compiler ; le lien public de la démo reste vide tant qu’il n’est pas contrôlé.

## Pilotage

Lire [AGENTS.md](AGENTS.md), [instructions](INSTRUCTIONS-PRODUCTION-S27.md) et [prompt maître](PROMPT-MAITRE-PRODUCTION-S27.md). La validation de la phase 4 et l’objectif de séparation sont consignés. Ne pas utiliser les anciennes dates ou les anciennes mesures P04–P05. S28 reste à confirmer.

**Arrêt : SOCLE VITE S27 CRÉÉ — CONTRÔLE HUMAIN DE L’ARCHITECTURE REQUIS.**
