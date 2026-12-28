# S27 Automne - guide de phase 7

Le pilote a explicitement validé la phase 6 le 28 décembre 2026 et demandé la phase suivante. Le guide a été produit en réutilisant ce contenu validé. Les productions antérieures restent intactes.

**Statut global : À COMPLÉTER.**  
**Arrêt : GUIDE S27 CONTRÔLÉ — VALIDATION HUMAINE REQUISE.**

## Consulter

- [Guide PDF, huit pages A4](../../output/pdf/guide-s27-automne-2026-12-28.pdf)
- [HTML imprimable et liens vers les pièces locales](guide-s27-automne-2026-12-28.html)
- [Source Markdown](guide-s27-automne-2026-12-28.md)
- [Rapport de phase 7](../../docs/07-rapport-phase7-automne-2026-12-28.md)

Ouvrir directement le HTML dans le navigateur. Impression : A4, échelle 100 %, marges nulles, en-têtes et pieds de page du navigateur désactivés. Le PDF fourni a sa pagination propre contrôlée.

Le PDF est autonome pour sa lecture. Ses 19 renvois internes mènent aux références de la page 8. Le HTML comporte les liens relatifs vers les fichiers réels : conserver le dossier S27 pour qu'ils restent utilisables.

## Sources et reproduction

contenu-guide.json fournit l'organisation des huit pages. Le générateur reprend les six blocs et les quatre réponses depuis le content.json validé de phase 6, ainsi que la consigne de travail de editorial.js. Il produit la source Markdown et le HTML ; après inspection HTML consignée, il exporte le PDF avec ReportLab déjà installé. Les sauts de paragraphes du pitch sont compactés pour la mise en page, sans changer les phrases.

Commandes exécutées depuis la racine S27 :

~~~powershell
python scripts/generer-guide-phase7-s27.py prepare
node scripts/controler-html-guide-phase7-s27.mjs
python scripts/generer-guide-phase7-s27.py export
python scripts/controler-pdf-guide-phase7-s27.py
~~~

Ces scripts refusent une destination déjà présente. Pour une nouvelle révision, préparer des noms de sortie et un dossier de contrôle distincts ; ne pas supprimer les livrables pour relancer. Aucune dépendance installée. Les captures ont été conservées dans docs/controle-phase7-automne-2026-12-28.

## Prochain point d'arrêt

Le [prompt maître, phase 7](../../../MODULE-07-Challenge-Automne/Atelier-presentation-seance-27/PROMPT-MAITRE-STANDARD-PITCH-PRESENTATION-PORTFOLIO-SEANCE-27-MODULE-07-CODEX-GITHUB-PAGES-LN-IA-V1.md) impose :

> Copier le PDF dans public/ seulement après validation.  
> GUIDE S27 CONTRÔLÉ — VALIDATION HUMAINE REQUISE

La validation de la phase 6 est acquise. La décision attendue porte maintenant sur ce guide concret. Après validation, reprendre au [pilotage de phase 8](PROMPT-REPRISE-PHASE8.md).
