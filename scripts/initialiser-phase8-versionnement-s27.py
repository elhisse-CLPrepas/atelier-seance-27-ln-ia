from pathlib import Path
import json, hashlib, os, subprocess, re
root=Path(__file__).resolve().parents[1]
out=root/"docs/controle-phase8-automne-2026-12-28";out.mkdir(exist_ok=False)
files={}
for folder,dirs,names in os.walk(root):
    dirs[:]=[d for d in dirs if d not in {".git","node_modules",".agents",".codex",".aws","__pycache__"} and Path(folder,d)!=out]
    for name in names:
        p=Path(folder,name);files[p.relative_to(root).as_posix()]=hashlib.file_digest(p.open("rb"),"sha256").hexdigest()
repos=[]
for folder,expected in [(root,"https://github.com/elhisse-CLPrepas/atelier-seance-27-ln-ia.git"),(root/"demonstration-pitch-s27-autonome","https://github.com/elhisse-CLPrepas/demonstration-pitch-s27-ln-ia.git")]:
    cmd=["git","-c","safe.directory="+folder.as_posix()]
    def git(*args):return subprocess.check_output(cmd+list(args),cwd=folder,text=True).strip()
    origin=git("remote","get-url","origin")
    if origin!=expected:raise RuntimeError("Unexpected origin; stop without displaying it.")
    env=os.environ.copy();env["GIT_TRACE_PACKET"]="1";env["GIT_TERMINAL_PROMPT"]="0"
    read=subprocess.run(cmd+["ls-remote","--symref","origin"],cwd=folder,env=env,capture_output=True,text=True,timeout=45)
    formats=sorted(set(re.findall(r"object-format=([a-z0-9]+)",read.stderr)))
    refs=[line for line in read.stdout.splitlines() if re.match(r"^[a-f0-9]{40,64}\s+refs/",line)]
    meta=git("show","-s","--format=%an%n%ae%n%cn%n%ce","HEAD").splitlines()
    config_names=[git("config","user.name"),git("config","user.email")]
    repos.append({"repo":folder.name,"head":git("rev-parse","HEAD"),"branch":git("branch","--show-current"),"format":git("rev-parse","--show-object-format"),"remote_format":formats,"ls_remote_code":read.returncode,"refs":refs,"origin_expected":True,"metadata_config_matches_author":len(meta)==4 and meta[:2]==config_names,"metadata_config_matches_committer":len(meta)==4 and meta[2:]==config_names,"index":git("diff","--cached","--name-status")})
result={"date":"2026-12-28","files":files,"repositories":repos}
with (out/"etat-initial.json").open("x",encoding="utf-8") as f:json.dump(result,f,ensure_ascii=False,indent=2)
print(json.dumps({"files":len(files),"repositories":repos},ensure_ascii=True))
