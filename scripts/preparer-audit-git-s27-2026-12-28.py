"""Liste blanche et contrôle local S27. Aucune commande Git d'écriture."""
from pathlib import Path
from collections import Counter
from io import BytesIO
from zipfile import ZipFile
import hashlib
import json
import re
import subprocess
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "docs/git-local-s27-2026-12-28"
SELF = Path(__file__).resolve().relative_to(ROOT).as_posix()


def save(name, data):
    path = OUT / name
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("x", encoding="utf-8", newline="\n") as handle:
        if isinstance(data, str):
            handle.write(data)
        else:
            json.dump(data, handle, ensure_ascii=False, indent=2)
            handle.write("\n")


if OUT.exists():
    raise FileExistsError("Dossier d'audit déjà présent ; aucune réécriture.")

selected = {"AGENTS.md", ".gitignore", SELF}
selected.update(p.relative_to(ROOT).as_posix() for p in (ROOT / "docs").glob("*automne*.md"))
selected.update(p.relative_to(ROOT).as_posix() for p in (ROOT / "docs").glob("*automne*.json"))
selected.update({
    "docs/02-analyse-lecture-pitch-2026-12-27.md",
    "docs/02-analyse-test2-pitch-2026-12-27.md",
    "livrables-s27/preuve-27-essai-2026-12-27.md",
    "livrables-s27/preuve-27-essai2-2026-12-27.md",
    "livrables-s27/fiche-repetition-apres-test2-2026-12-27.md",
    "scripts/preparer-secours-p07-2026-12-28.py",
    "scripts/controler-rendu-secours-p07-2026-12-28.mjs",
})
selected.update(p.relative_to(ROOT).as_posix() for p in (ROOT / "livrables-s27").glob("*automne*.md"))
backup = ROOT / "demonstration-pitch-s27/secours-p07-2026-12-28"
selected.update(p.relative_to(ROOT).as_posix() for p in backup.rglob("*") if p.is_file())
control = "demonstration-pitch-s27/controle-phase3-2026-12-28/"
selected.update(control + name for name in [
    "controle-secours.json", "controle-final-phase3.json", "rendu-cdp.json",
    "secours-ouverture-v2.png", "secours-correction-cdp.png", "s25-livrables-cdp.png",
])
for folder, names in {
    "analyse-pitch-2026-12-27": ["README.md", "source.json", "chronometrage.json", "controle-final.json", "construire-reperes.py", "transcrire-local.ps1", "transcrire-continu.ps1"],
    "analyse-pitch-test2-2026-12-27": ["README.md", "source.json", "sources-reference.json", "comparaison.json", "controle-final.json", "construire-comparaison.py"],
}.items():
    selected.update(folder + "/" + name for name in names)

for name in selected:
    path = ROOT / name
    if not path.is_file() or not path.resolve().is_relative_to(ROOT):
        raise ValueError("Cible absente ou extérieure au dossier S27.")

# Empreintes des fichiers existants : aucun contenu privé n'est exporté.
baseline = []
for path in ROOT.rglob("*"):
    rel = path.relative_to(ROOT)
    if not path.is_file() or any(x in {".git", "node_modules"} for x in rel.parts):
        continue
    if rel.as_posix() == SELF:
        continue
    baseline.append({"chemin": rel.as_posix(), "octets": path.stat().st_size,
                     "sha256": hashlib.sha256(path.read_bytes()).hexdigest()})

patterns = {
    "cle_privee": re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----"),
    "jeton_github": re.compile(r"\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})\b"),
    "cle_fournisseur": re.compile(r"\b(?:sk-(?:proj-|svcacct-)?[A-Za-z0-9_-]{24,}|sk_live_[A-Za-z0-9]{20,}|xox[baprs]-[A-Za-z0-9-]{20,})\b"),
    "cle_aws": re.compile(r"\b(?:AKIA|ASIA)[A-Z0-9]{16}\b"),
    "jeton_jwt": re.compile(r"\beyJ[A-Za-z0-9_-]{12,}\.[A-Za-z0-9_-]{12,}\.[A-Za-z0-9_-]{12,}\b"),
    "url_identifiants": re.compile(r"https?://[^\s/@:]+:[^\s/@]+@"),
    "bearer_literal": re.compile(r"(?i)\bBearer\s+[A-Za-z0-9_+./=-]{24,}"),
}
assignment = re.compile(r"(?im)\b(?:api[_-]?key|access[_-]?token|client[_-]?secret|password|passwd|secret[_-]?key)\b\s*[:=]\s*[\"']([A-Za-z0-9_+./=-]{12,})[\"']")
email = re.compile(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b")
findings, contacts, checked, document_checks = [], [], [], []


def inspect_text(name, text):
    for category, pattern in patterns.items():
        matches = list(pattern.finditer(text))
        if matches:
            findings.append({"fichier": name, "categorie": category, "nombre": len(matches)})
    literals = [m.group(1) for m in assignment.finditer(text)
                if any(c.isdigit() for c in m.group(1)) and any(c.isalpha() for c in m.group(1))]
    if literals:
        findings.append({"fichier": name, "categorie": "secret_affecte_a_verifier", "nombre": len(literals)})
    found = [m.group(0) for m in email.finditer(text) if not m.group(0).lower().endswith(("@example.com", "@example.org", "@example.net"))]
    if found:
        contacts.append({"fichier": name, "categorie": "courriel_a_qualifier", "nombre": len(found)})


for name in sorted(selected):
    path = ROOT / name
    raw = path.read_bytes()
    suffix = path.suffix.lower()
    if suffix == ".docx":
        texts = []
        with ZipFile(BytesIO(raw)) as archive:
            parts = [n for n in archive.namelist() if n.endswith((".xml", ".rels"))]
            for part in parts:
                text = archive.read(part).decode("utf-8")
                inspect_text(name + "::" + part, text)
                texts.append(" ".join(ET.fromstring(text).itertext()))
            inspect_text(name + "::texte", "\n".join(texts))
            document_checks.append({"fichier": name, "xml_inspectes": len(parts),
                                    "parties_commentaires": sum("comments" in p for p in parts),
                                    "objets_integres": sum("embeddings/" in n for n in archive.namelist()),
                                    "caracteres_texte": sum(map(len, texts))})
    elif suffix == ".pdf":
        from pypdf import PdfReader
        reader = PdfReader(BytesIO(raw))
        if reader.is_encrypted:
            raise ValueError("PDF chiffré : contrôle de contenu impossible.")
        texts = [(p.extract_text() or "") for p in reader.pages]
        inspect_text(name, "\n".join(texts) + "\n" + str(reader.metadata or {}))
        attachments = len(list(reader.attachments))
        document_checks.append({"fichier": name, "pages": len(reader.pages),
                                "caracteres_texte": sum(map(len, texts)), "pieces_jointes": attachments})
        if attachments:
            findings.append({"fichier": name, "categorie": "piece_jointe_pdf_a_controler", "nombre": attachments})
    elif suffix in {".png", ".webp", ".woff2"}:
        # Vérifie aussi les éventuelles chaînes et métadonnées en clair.
        inspect_text(name, raw.decode("latin-1"))
    else:
        inspect_text(name, raw.decode("utf-8-sig"))
    checked.append({"chemin": name, "octets": len(raw), "sha256": hashlib.sha256(raw).hexdigest()})

save("empreintes-avant-versionnement.json", {"portee": "Fichiers préexistants hors node_modules et .git ; inventaire local non destiné au commit.", "fichiers": baseline})
save("controle-confidentialite-avant-indexation.json", {
    "date": "2026-12-28", "fichiers_controles": len(checked), "octets": sum(p["octets"] for p in checked),
    "alertes_secrets": findings, "contacts_a_qualifier": contacts, "documents": document_checks,
    "methodes": ["Motifs de secrets connus et affectations littérales", "Textes UTF-8", "XML, relations et métadonnées DOCX", "Texte et métadonnées PDF", "Chaînes en clair des images et polices"],
    "limites": "Détection ciblée, sans prétendre prouver l'absence de tout secret possible. Les droits de diffusion restent distincts du contrôle local.",
    "aucune_valeur_detectee_reproduite": True,
})
save("empreintes-selection-initiale.json", {"fichiers": checked})
generated = {
    "LIRE-S27-AUTOMNE.md",
    "docs/git-local-s27-2026-12-28/README.md",
    "docs/git-local-s27-2026-12-28/liste-blanche.txt",
    "docs/git-local-s27-2026-12-28/controle-confidentialite-avant-indexation.json",
    "docs/git-local-s27-2026-12-28/empreintes-selection-initiale.json",
}
save("liste-blanche.txt", "\n".join(sorted(selected | generated)) + "\n")
print(json.dumps({"selection_initiale": len(selected), "liste_blanche_finale": len(selected | generated),
                  "sources_sauvegardees_par_empreinte": len(baseline), "alertes_secrets": findings,
                  "contacts_a_qualifier": contacts, "documents": document_checks}, ensure_ascii=True))
raise SystemExit(1 if findings or contacts else 0)
