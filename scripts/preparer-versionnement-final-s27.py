"""Audit et liste blanche exacte S27 ; aucune mutation Git."""
from pathlib import Path
from collections import Counter
from io import BytesIO
from zipfile import ZipFile
import hashlib,json,re,subprocess
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"docs/versionnement-pages-2026-12-28"
GIT=["git","-c","safe.directory="+ROOT.as_posix()]
def git(*args):
 return subprocess.check_output(GIT+list(args),cwd=ROOT).decode("utf-8").strip()
def save(name,value):
 path=OUT/name;path.parent.mkdir(parents=True,exist_ok=True)
 with path.open("x",encoding="utf-8",newline="\n") as f:
  f.write(value if isinstance(value,str) else json.dumps(value,ensure_ascii=False,indent=2)+"\n")
assert not OUT.exists(),"Sortie existante"
assert git("branch","--show-current")=="feat/pitch-presentation-seance-27"
assert not git("diff","--cached","--name-only"),"Index preexistant non vide"
assert git("rev-parse","HEAD")=="467a51563c73c2f08b8922fd998cd3884341711e"
selected=set()
def addtree(folder):
 for p in (ROOT/folder).rglob("*"):
  if p.is_file() and not any(x in {"dist","node_modules",".git","__pycache__",".cache"} for x in p.relative_to(ROOT).parts):
   selected.add(p.relative_to(ROOT).as_posix())
for folder in ["edition-automne-s27","livrables-s27/phase6-automne","livrables-s27/phase8-automne","publication-s27",
 "docs/controle-phase5-automne-2026-12-28/apres-expurgation",
 "docs/controle-phase6-automne-2026-12-28/recette-v3",
 "docs/controle-phase7-automne-2026-12-28/html","docs/controle-phase7-automne-2026-12-28/pdf",
 "docs/controle-phase8-automne-2026-12-28/recette","docs/controle-phase8-automne-2026-12-28/public-demo-visuel"]:
 addtree(folder)
selected.update([
 ".github/workflows/pages-s27.yml",".nojekyll","LICENSE-ASSETS.md","package.json","package-lock.json",
 "README-PUBLICATION-S27-AUTOMNE.md","LIRE-S27-PHASE6-AUTOMNE.md","LIRE-S27-PHASE7-AUTOMNE.md","ouvrir-s27-phase6.cmd",
 "output/pdf/guide-s27-automne-2026-12-28.pdf",
 "docs/plan-editorial-mini-site-automne-v2.md","livrables-s27/plan-editorial-mini-site-automne-v2.md"])
selected.update("docs/"+n for n in [
 "04-rapport-phase4-automne-2026-12-28.md","05-rapport-phase5-automne-2026-12-28.md",
 "06-rapport-phase6-automne-2026-12-28.md","07-rapport-phase7-automne-2026-12-28.md","08-rapport-phase8-automne-2026-12-28.md"])
for folder,names in {
 "docs/controle-phase4-automne-2026-12-28":["controle-final.json","controle-documentaire.json"],
 "docs/controle-phase5-automne-2026-12-28":["manifest-copies-phase5.json","bilan-final-phase5.json","adaptations-chemins-copies.json","controle-apres-commit-demo.json","controle-fichiers-avant-commit.json"],
 "docs/controle-phase6-automne-2026-12-28":["test-chronometre.json","manifest-copies.json","controle-sources-et-confidentialite.json","controle-prefixe-et-impression.json","bilan-final-phase6.json"],
 "docs/controle-phase7-automne-2026-12-28":["bilan-final.json","controle-html.json","controle-pdf.json","html-inspection.json","pdf-inspection.json"],
 "docs/controle-phase8-automne-2026-12-28":["copies-phase8.json","controle-guide-et-distribution.json","controle-public-demonstration.json"]
}.items():
 selected.update(folder+"/"+n for n in names)
for p in (ROOT/"scripts").glob("*"):
 if p.is_file() and p.suffix in {".py",".mjs"} and any(x in p.name for x in ["phase5","phase6","phase7","phase8","public-demo","versionnement-final"]):
  selected.add(p.relative_to(ROOT).as_posix())
# Le rapport source de phase 3 et les sources estivales restent hors index.
assert "docs/03-rapport-phase3-automne-2026-12-28.md" not in selected
for rel in selected:
 p=ROOT/rel
 assert p.is_file() and p.resolve().is_relative_to(ROOT),rel
 assert not p.name.startswith(".env") and p.suffix.lower() not in {".mp4",".wav",".zip",".log",".pyc"}
 assert not rel.startswith("demonstration-pitch-s27-autonome/")
patterns={
 "cle_privee":r"-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----",
 "jeton_github":r"\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})\b",
 "cle_fournisseur":r"\b(?:sk-(?:proj-|svcacct-)?[A-Za-z0-9_-]{24,}|sk_live_[A-Za-z0-9]{20,}|xox[baprs]-[A-Za-z0-9-]{20,})\b",
 "cle_aws":r"\b(?:AKIA|ASIA)[A-Z0-9]{16}\b",
 "jeton_jwt":r"\beyJ[A-Za-z0-9_-]{12,}\.[A-Za-z0-9_-]{12,}\.[A-Za-z0-9_-]{12,}\b",
 "url_identifiants":r"https?://[^\s/@:]+:[^\s/@]+@",
 "bearer_literal":r"(?i)\bBearer\s+[A-Za-z0-9_+./=-]{24,}",
 "affectation_secrete":r"""(?im)\b(?:api[_-]?key|access[_-]?token|client[_-]?secret|password|passwd)\b\s*[:=]\s*["'][A-Za-z0-9_+./=-]{16,}["']"""
}
email=re.compile(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b")
findings=[];contacts=[];files=[];docs=[];seen={}
def inspect(rel,text):
 for cat,pattern in patterns.items():
  n=len(re.findall(pattern,text))
  if n:findings.append({"path":rel,"category":cat,"count":n})
 n=len([x for x in email.findall(text) if not x.lower().endswith(("@example.com","@example.org","@example.net"))])
 if n:contacts.append({"path":rel,"category":"courriel_a_qualifier","count":n})
for rel in sorted(selected):
 raw=(ROOT/rel).read_bytes();sha=hashlib.sha256(raw).hexdigest()
 files.append({"path":rel,"bytes":len(raw),"sha256":sha})
 if sha in seen:continue
 seen[sha]=rel
 suffix=Path(rel).suffix.lower()
 if suffix==".pdf":
  from pypdf import PdfReader
  reader=PdfReader(BytesIO(raw));assert not reader.is_encrypted
  inspect(rel,"\n".join(p.extract_text() or "" for p in reader.pages)+"\n"+str(reader.metadata))
  count=len(list(reader.attachments))
  docs.append({"path":rel,"pages":len(reader.pages),"attachments":count})
  if count:findings.append({"path":rel,"category":"piece_jointe_pdf","count":count})
 elif suffix==".docx":
  with ZipFile(BytesIO(raw)) as z:
   parts=[n for n in z.namelist() if n.endswith((".xml",".rels"))]
   for n in parts:inspect(rel+"::"+n,z.read(n).decode("utf-8"))
   embeds=[n for n in z.namelist() if "embeddings/" in n]
   docs.append({"path":rel,"xml_parts":len(parts),"embedded_objects":len(embeds)})
   if embeds:findings.append({"path":rel,"category":"objet_docx","count":len(embeds)})
 else:
  try:text=raw.decode("utf-8-sig")
  except UnicodeDecodeError:text=raw.decode("latin1")
  inspect(rel,text)
# Contrôle des 1130 fichiers préexistants, y compris la modification hors périmètre.
baseline=json.loads((ROOT/"docs/controle-phase8-automne-2026-12-28/etat-initial.json").read_text(encoding="utf-8"))
changed=[];missing=[]
for rel,sha in baseline["files"].items():
 p=ROOT/rel
 if not p.is_file():missing.append(rel)
 elif hashlib.file_digest(p.open("rb"),"sha256").hexdigest()!=sha:changed.append(rel)
assert not changed and not missing,"Production preexistante modifiee ou absente"
save("preservation.json",{"files_checked":len(baseline["files"]),"changed":changed,"missing":missing,
 "preexisting_phase3_change_preserved":True,"historical_commit":git("rev-parse","HEAD")})
save("controle-confidentialite.json",{"files_checked":len(files),"unique_blobs_checked":len(seen),
 "bytes":sum(f["bytes"] for f in files),"secret_findings":findings,"contacts_to_review":contacts,"documents":docs,
 "scope":"Texte, motifs connus, chaines binaires en clair, XML DOCX, texte/metadonnees PDF. Aucune valeur detectee reproduite.",
 "limits":"Audit cible, sans garantie exhaustive ; captures revues dans les recettes correspondantes."})
save("empreintes-selection.json",files)
generated={"docs/versionnement-pages-2026-12-28/"+n for n in [
 "preservation.json","controle-confidentialite.json","empreintes-selection.json","liste-blanche.txt","README.md"]}
save("liste-blanche.txt","\n".join(sorted(selected|generated))+"\n")
save("README.md","# Versionnement final S27\n\nDate : 28 decembre 2026. Branche existante : feat/pitch-presentation-seance-27.\n\n"
 "Le pilote a valide la phase 7 et demande explicitement de terminer le versionnement local/distant et de configurer Pages. "
 "La demonstration est autorisee a publier directement cette branche, dossier /.\n\n"
 "La liste blanche exacte est dans liste-blanche.txt. Elle exclut les enregistrements, transcriptions brutes, fichiers estivaux non requis, "
 "caches, dist, node_modules, depot Git imbrique et modification preexistante du rapport de phase 3. "
 "Le commit historique et son identite restent inchanges.\n\n"
 "Les empreintes et le controle de confidentialite portent sur les fichiers selectionnes avant ajout des rapports produits par ce controle. "
 "Ces rapports ne contiennent aucune valeur sensible detectee. Un compte rendu apres commit precisera le SHA et le resultat du push.\n")
print(json.dumps({"selected":len(selected|generated),"unique_blobs":len(seen),"bytes":sum(f["bytes"] for f in files),
 "by_top_folder":dict(Counter(Path(p).parts[0] for p in selected)),
 "preserved":len(baseline["files"]),"secret_findings":findings,"contacts_to_review":contacts,"documents_checked":len(docs)}))
raise SystemExit(1 if findings or contacts else 0)
