"""Préparer le secours local de phase 3, en création exclusive, sans installation."""
from pathlib import Path
from html import escape
import hashlib
import json
import re

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "demonstration-pitch-s27/secours-p07-2026-12-28"
S25 = ROOT.parent / "atelier-seance-25-ln-ia/dist"
S26 = ROOT.parent / "atelier-seance-26-ln-ia/demonstration-portfolio-s26/public"
if DEST.exists():
    raise FileExistsError("Le secours existe déjà : aucun écrasement autorisé.")


def digest(data):
    return hashlib.sha256(data).hexdigest()


def write_new(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("xb") as flux:
        flux.write(data)


sources = sorted(p for p in S25.rglob("*") if p.is_file())
assert len(sources) == 143, "Inventaire source changé : revoir la liste avant copie."
assert all(p.resolve().is_relative_to(S25.resolve()) for p in sources)
copies = []
for source in sources:
    relatif = Path("production-s25") / source.relative_to(S25)
    contenu = source.read_bytes()
    write_new(DEST / relatif, contenu)
    copies.append({"source_depuis_s27": source.relative_to(ROOT.parent).as_posix(),
                   "racine_source": "parent_s27", "destination": relatif.as_posix(),
                   "octets": len(contenu), "sha256": digest(contenu), "copie_identique": True})

selection = {
    "P07.md": S26 / "sources-s25/preuves/P07.md",
    "palette-avant.css": S26 / "sources-s25/preuves/palette-avant.css",
    "palette-apres.css": S26 / "sources-s25/preuves/palette-apres.css",
    "correction-palette.diff": S26 / "sources-s25/preuves/correction-palette.diff",
    "validation-contenu-s26.md": S26 / "documents/09-validation-contenu-s26.md",
}
textes = {}
for nom, source in selection.items():
    contenu = source.read_bytes()
    write_new(DEST / "preuves" / nom, contenu)
    textes[nom] = contenu.decode("utf-8-sig")
    copies.append({"source_depuis_s27": source.relative_to(ROOT.parent).as_posix(),
                   "racine_source": "parent_s27", "destination": "preuves/" + nom,
                   "octets": len(contenu), "sha256": digest(contenu), "copie_identique": True})

avant = dict(re.findall(r"(--[\w-]+):\s*([^;]+);", textes["palette-avant.css"]))
apres = dict(re.findall(r"(--[\w-]+):\s*([^;]+);", textes["palette-apres.css"]))
props = [("Fond", "--background"), ("Surface", "--surface"), ("Texte", "--text")]
table = "".join(f"<tr><th scope='row'>{nom}</th><td><code>{escape(avant[prop])}</code></td><td><code>{escape(apres[prop])}</code></td></tr>" for nom, prop in props)
cartes = "".join(f"<article class='palette' style='background:{val['--background']};color:{val['--text']}'><h3>{label}</h3><p>Fond {val['--background']}<br>Texte {val['--text']}</p><p class='surface' style='background:{val['--surface']}'>Surface {val['--surface']}</p></article>" for label, val in [("Avant · 0bf2b15", avant), ("Après · 04fe206", apres)])
diff_cible = "\n".join(l for l in textes["correction-palette.diff"].splitlines() if l.startswith(("-  color-scheme", "+  color-scheme", "-  --background:", "+  --background:", "-  --surface:", "+  --surface:", "-  --text:", "+  --text:")))
page = f"""<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; form-action 'none'">
<title>Secours P07 · S27 Automne</title><style>
*{{box-sizing:border-box}}html{{scroll-behavior:auto}}body{{margin:0;background:#f7f5ef;color:#14243c;font:18px/1.6 system-ui,sans-serif}}main,header,footer{{max-width:1120px;margin:auto;padding:1.8rem}}header{{border-bottom:3px solid #c59d50}}h1{{font-size:clamp(2rem,5vw,3.1rem);line-height:1.15}}h2{{font-size:1.8rem}}h3{{margin-top:0}}a{{color:#244a82}}a:focus-visible,summary:focus-visible,pre:focus-visible{{outline:3px solid #77501b;outline-offset:5px}}nav{{display:flex;gap:.75rem;flex-wrap:wrap}}nav a,.action{{display:inline-block;padding:.55rem 1rem;border:2px solid #244a82;border-radius:.4rem;font-weight:650}}section{{margin:2.5rem 0;scroll-margin-top:1rem}}.note{{padding:1rem;border-left:5px solid #b58b36;background:#fff2d7}}.grid{{display:grid;grid-template-columns:1fr 1fr;gap:1rem}}.palette{{padding:1.25rem;border:1px solid #708090;border-radius:.5rem}}.surface{{padding:.6rem}}table{{border-collapse:collapse;width:100%;margin:1rem 0}}th,td{{border:1px solid #b5c0ce;padding:.65rem;text-align:left}}pre{{white-space:pre-wrap;overflow-wrap:anywhere;background:white;padding:1rem;border:1px solid #d9dfe7;font-size:1rem}}details{{margin:1rem 0}}summary{{cursor:pointer;font-weight:650;padding:.5rem}}.skip{{position:absolute;left:-10000px}}.skip:focus{{left:1rem;top:1rem;background:white;padding:1rem}}footer{{border-top:1px solid #b5c0ce}}@media(max-width:650px){{.grid{{grid-template-columns:1fr}}main,header,footer{{padding:1rem}}}}@media print{{nav,.action,.skip{{display:none}}body{{font-size:11pt}}section{{break-inside:avoid}}pre{{font-size:9pt}}}}
</style></head><body><a class="skip" href="#besoin">Aller au parcours</a>
<header><p>LN-IA · S27 Automne · secours préparé le 28 décembre 2026</p><h1>Montrer une correction réelle : P07</h1>
<p>Une production : la présentation S25. Un changement : sa palette. Une preuve : deux états et leur diff.</p>
<nav aria-label="Parcours de secours"><a href="#besoin">1. Besoin et production</a><a href="#correction">2. Avant / après</a><a href="#resultat">3. Résultat et limite</a><a href="#pieces">Pièces exactes</a></nav></header>
<main><section id="besoin"><h2>Besoin et ouverture</h2><p>Retrouver la palette claire LN-IA dans le support de la séance 25, en conservant une correction vérifiable.</p>
<p><a class="action" href="./production-s25/index.html#livrables" target="_blank" rel="noopener">Ouvrir la copie locale de S25</a></p>
<p class="note">La production interactive s’ouvre avec le serveur local décrit dans le README. Cette page de preuves fonctionne aussi directement depuis le disque. Si la production ne s’ouvre pas, annoncer le recours aux pièces documentaires ci-dessous.</p>
<p>La copie S25 conserve ses dates et ses liens historiques. Elle est montrée comme production source ; son calendrier n’annonce pas celui de S27 ou de S28. Fermer son onglet pour revenir ici.</p></section>
<section id="correction"><h2>Avant / après : les valeurs conservées</h2>
<p>Les deux blocs CSS proviennent de la preuve P07. Ces cartes illustrent leurs variables ; elles ne sont pas des captures historiques de l’application.</p>
<div class="grid">{cartes}</div><table><caption>Trois valeurs à montrer</caption><thead><tr><th scope="col">Propriété</th><th scope="col">Avant</th><th scope="col">Après</th></tr></thead><tbody>{table}</tbody></table>
<h3>Extrait du diff exact</h3><pre tabindex="0">{escape(diff_cible)}</pre></section>
<section id="resultat"><h2>Résultat observable et limite</h2><p>Le fichier de comparaison conserve la suppression du fond <code>#06111f</code> et son remplacement par <code>#f7f5ef</code>. Les deux états et le diff ont été rapprochés de Git lors de la phase 1 de S27.</p>
<p class="note"><strong>La preuve établit un changement de code. Elle ne mesure pas les apprentissages des participants.</strong></p>
<p>L’ouverture actuelle de la copie S25 est un contrôle local distinct. Elle ne recrée pas les deux applications historiques et ne prouve aucune publication actuelle.</p></section>
<section id="pieces"><h2>Pièces exactes à consulter</h2>
<details><summary>P07 — provenance et limite</summary><pre tabindex="0">{escape(textes['P07.md'])}</pre></details>
<details><summary>Palette avant — extrait CSS complet</summary><pre tabindex="0">{escape(textes['palette-avant.css'])}</pre></details>
<details><summary>Palette après — extrait CSS complet</summary><pre tabindex="0">{escape(textes['palette-apres.css'])}</pre></details>
<details><summary>Diff complet conservé</summary><pre tabindex="0">{escape(textes['correction-palette.diff'])}</pre></details>
<details><summary>Validation du contenu S26 — périmètre</summary><pre tabindex="0">{escape(textes['validation-contenu-s26.md'])}</pre></details>
<p><a href="./manifest-copies.json">Manifeste des copies et empreintes</a> · <a href="#besoin">Revenir au début du parcours</a></p></section></main>
<footer><p>L’IA assiste. L’humain pilote, contrôle et décide.</p><p>Support local de répétition · durée cible 2 à 3 minutes · répétition humaine à effectuer.</p></footer></body></html>"""
write_new(DEST / "index.html", page.encode("utf-8"))
manifest = {"date": "2026-12-28", "statut": "À COMPLÉTER",
            "autorisation": "Mandat utilisateur : réaliser les étapes locales nécessaires du prompt maître, sans écrasement ; phase 3, secours local.",
            "portee": "Copie du build S25 existant, non recompilé, et cinq pièces S26 exactes. Usage local uniquement.",
            "production_historique_reconstruite": False, "nombre_copies": len(copies),
            "octets_copies": sum(c['octets'] for c in copies), "copies": copies,
            "adaptation": {"fichier": "index.html", "sha256": digest(page.encode('utf-8')),
                           "nature": "Lecteur de secours sans script ; illustration explicite des variables CSS, extraits et diff exacts."}}
write_new(DEST / "manifest-copies.json", (json.dumps(manifest, ensure_ascii=False, indent=2) + "\n").encode("utf-8"))
for copie in copies:
    assert digest((DEST / copie["destination"]).read_bytes()) == copie["sha256"]
print(json.dumps({"destination": str(DEST.relative_to(ROOT)), "copies_identiques": len(copies),
                  "octets": manifest["octets_copies"], "lecteur_sans_script": True}, ensure_ascii=True))
