from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse,unquote,urljoin
from urllib.request import urlopen
import hashlib,json,re
root=Path(__file__).resolve().parents[1];out=root/"docs/controle-phase8-automne-2026-12-28"
dist=root/"edition-automne-s27/phase8/dist";base="http://127.0.0.1:8279/"
name="guides/guide-s27-automne-2026-12-28"
class Links(HTMLParser):
 def __init__(self):super().__init__();self.links=[];self.ids=set()
 def handle_starttag(self,tag,attrs):
  d=dict(attrs)
  if d.get("id"):self.ids.add(d["id"])
  for key in ("href","src"):
   if d.get(key):self.links.append(d[key])
p=Links();p.feed((dist/(name+".html")).read_text(encoding="utf-8"))
checks=[]
for link in p.links:
 if link.startswith("#"): checks.append({"target":link,"pass":link[1:] in p.ids})
 else:
  u=urljoin(base+name+".html",link)
  try:
   with urlopen(u,timeout=15) as r:checks.append({"target":link,"status":r.status,"pass":r.status==200})
  except Exception:checks.append({"target":link,"pass":False})
pdfurl=base+name+".pdf"
with urlopen(pdfurl,timeout=15) as r:pdfsha=hashlib.sha256(r.read()).hexdigest()
expected=hashlib.file_digest((root/"output/pdf/guide-s27-automne-2026-12-28.pdf").open("rb"),"sha256").hexdigest()
patterns={"secret":r"\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|sk-(?:proj-)?[A-Za-z0-9_-]{24,})\b|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----","disk_path":r"\b[A-Za-z]:[\\/](?:Users|ATELIERS|Windows)"}
findings=[];count=0
for f in dist.rglob("*"):
 if not f.is_file():continue
 count+=1
 if f.suffix.lower() in {".md",".txt",".html",".js",".css",".json",".diff",".webmanifest"}:
  text=f.read_text(encoding="utf-8-sig")
  for cat,pat in patterns.items():
   if re.search(pat,text):findings.append({"path":f.relative_to(dist).as_posix(),"category":cat})
result={"pass":all(x["pass"] for x in checks) and pdfsha==expected and not findings,"guide_links":checks,"pdf_identical":pdfsha==expected,"pdf_sha256":pdfsha,"public_files":count,"sensitive_patterns":findings,"scope":"Targeted addition check; validated phase6 application checks reused and phase8 recipe completed."}
with (out/"controle-guide-et-distribution.json").open("x",encoding="utf-8") as f:json.dump(result,f,ensure_ascii=False,indent=2)
print(json.dumps({"pass":result["pass"],"guide_links":len(checks),"pdf_identical":result["pdf_identical"],"public_files":count,"findings":findings}))
raise SystemExit(0 if result["pass"] else 1)
