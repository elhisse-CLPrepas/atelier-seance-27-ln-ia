from pathlib import Path
import json, shutil, hashlib
root=Path(__file__).resolve().parents[1]
src=root/"edition-automne-s27/phase6";dst=root/"edition-automne-s27/phase8";out=root/"docs/controle-phase8-automne-2026-12-28"
plan=json.loads((out/"integration-guide.json").read_text(encoding="utf-8"))
dst.mkdir(exist_ok=False);copies=[]
def copy(a,b):
 b.parent.mkdir(parents=True,exist_ok=True)
 if b.exists():raise FileExistsError(b)
 shutil.copyfile(a,b)
 copies.append({"source":a.relative_to(root).as_posix(),"destination":b.relative_to(root).as_posix(),"sha256":hashlib.file_digest(b.open("rb"),"sha256").hexdigest()})
def new(p,text):
 p.parent.mkdir(parents=True,exist_ok=True)
 with p.open("x",encoding="utf-8",newline="\n") as f:f.write(text)
for folder in ["src","public"]:
 for a in (src/folder).rglob("*"):
  if a.is_file():copy(a,dst/a.relative_to(src))
for name in ["index.html","vite.config.js",".gitignore"]:copy(src/name,dst/name)
config=dst/"vite.config.js";config.write_text(config.read_text(encoding="utf-8").replace("8277","8279"),encoding="utf-8")
for filename,key in [("main.js","main"),("editorial.js","editorial")]:
 p=dst/"src"/filename;s=p.read_text(encoding="utf-8")
 for before,after in plan[key]:
  if before not in s:raise ValueError("Missing replacement in "+filename)
  s=s.replace(before,after)
 p.write_text(s,encoding="utf-8")
guide=root/"edition-automne-s27/phase7";pub=dst/"public/guides";name="guide-s27-automne-2026-12-28"
copy(root/"output/pdf"/(name+".pdf"),pub/(name+".pdf"))
copy(guide/"guide.css",pub/"guide.css");copy(guide/"assets/logo-ln-ia.png",pub/"assets/logo-ln-ia.png")
for ext in ["html","md"]:
 s=(guide/(name+"."+ext)).read_text(encoding="utf-8")
 for before,after in plan["guide"]:s=s.replace(before,after)
 new(pub/(name+"."+ext),s)
for path,text in plan["files"].items():new(dst/path,text)
with (out/"copies-phase8.json").open("x",encoding="utf-8") as f:json.dump({"copies_initiales":copies,"adaptations":["src/main.js","src/editorial.js","vite.config.js","public/guides/*.html","public/guides/*.md"],"pdf_sha256":hashlib.file_digest((pub/(name+".pdf")).open("rb"),"sha256").hexdigest()},f,ensure_ascii=False,indent=2)
test=(root/"scripts/controler-phase6-s27-v3-2026-12-28.mjs").read_text(encoding="utf-8")
test=test.replace("docs/controle-phase6-automne-2026-12-28/recette-v3","docs/controle-phase8-automne-2026-12-28/recette").replace("8277","8279").replace("edition-automne-s27/phase6/dist","edition-automne-s27/phase8/dist")
(out/"recette").mkdir()
new(root/"scripts/controler-phase8-s27-2026-12-28.mjs",test)
print(json.dumps({"copies":len(copies),"destination":dst.relative_to(root).as_posix(),"guide_integrated":True}))
