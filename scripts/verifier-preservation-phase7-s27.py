from pathlib import Path
import json, hashlib, os, subprocess
root=Path(__file__).resolve().parents[1]
out=root/"docs/controle-phase7-automne-2026-12-28"
baseline=json.loads((out/"etat-initial.json").read_text(encoding="utf-8"))
missing=[];modified=[]
for rel,digest in baseline["files"].items():
    p=root/rel
    if not p.is_file():missing.append(rel)
    elif hashlib.file_digest(p.open("rb"),"sha256").hexdigest()!=digest:modified.append(rel)
git=["git","-c","safe.directory="+root.as_posix()]
head=subprocess.check_output(git+["rev-parse","HEAD"],cwd=root,text=True).strip()
index=subprocess.check_output(git+["diff","--cached","--name-status"],cwd=root,text=True)
demo=root/"demonstration-pitch-s27-autonome"
demo_head=subprocess.check_output(["git","rev-parse","HEAD"],cwd=demo,text=True).strip()
demo_status=subprocess.check_output(["git","status","--porcelain"],cwd=demo,text=True)
changed_tracked=subprocess.check_output(git+["diff","--name-only"],cwd=root,text=True).strip().splitlines()
newfiles=[]
for folder,dirs,files in os.walk(root):
    dirs[:]=[d for d in dirs if d not in {".git","node_modules",".agents",".codex",".aws","__pycache__"}]
    for name in files:
        p=Path(folder,name);rel=p.relative_to(root).as_posix()
        if rel not in baseline["files"]:newfiles.append(rel)
pdf=root/"output/pdf/guide-s27-automne-2026-12-28.pdf"
pdf_hash=hashlib.file_digest(pdf.open("rb"),"sha256").hexdigest()
result={
 "date":"2026-12-28","pass":not missing and not modified and head==baseline["head"] and index==baseline["index"] and demo_head==baseline["demo_head"] and demo_status==baseline["demo_status"],
 "baseline_files":len(baseline["files"]),"missing":missing,"modified":modified,
 "root_head":head,"index_unchanged":index==baseline["index"],"tracked_changes":changed_tracked,
 "demo_head":demo_head,"demo_clean":not demo_status,"new_files_before_final_report":sorted(newfiles),
 "pdf_sha256":pdf_hash,"no_pdf_in_public":not any((p/"guide-s27-automne-2026-12-28.pdf").exists() for p in [root/"public",root/"edition-automne-s27/phase6/public"]),
 "git_mutations_performed":False,"phase8_started":False
}
with (out/"bilan-final.json").open("x",encoding="utf-8") as f:json.dump(result,f,ensure_ascii=False,indent=2)
print(json.dumps({k:v for k,v in result.items() if k!="new_files_before_final_report"},ensure_ascii=True))
raise SystemExit(0 if result["pass"] else 1)
