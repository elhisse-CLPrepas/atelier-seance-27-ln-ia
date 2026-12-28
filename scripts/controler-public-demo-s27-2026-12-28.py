import concurrent.futures, datetime, hashlib, json, pathlib, subprocess, urllib.parse, urllib.request, urllib.error
ROOT = pathlib.Path(__file__).resolve().parents[1]
REPO = ROOT / "demonstration-pitch-s27-autonome"
BASE = "https://elhisse-clprepas.github.io/demonstration-pitch-s27-ln-ia/"
DEST = ROOT / "docs/controle-phase8-automne-2026-12-28/controle-public-demonstration.json"
EXPECTED = "1138bac3620b38324948091961f40ea2ed45d512"
GIT = ["git", "-c", "safe.directory=" + REPO.as_posix(), "-C", str(REPO)]
def api(endpoint):
    return json.loads(subprocess.check_output(["gh", "api", endpoint], text=True, encoding="utf-8"))
def page_summary():
    p=api("repos/elhisse-CLPrepas/demonstration-pitch-s27-ln-ia/pages")
    return {key:p.get(key) for key in ("status","html_url","source","build_type")}
def build_summary():
    b=api("repos/elhisse-CLPrepas/demonstration-pitch-s27-ln-ia/pages/builds/latest")
    return {key:b.get(key) for key in ("status","commit","error","created_at","updated_at")}
if DEST.exists():
    raise SystemExit("Existing report preserved; choose another name with authorization.")
head=subprocess.check_output(GIT+["rev-parse","HEAD"],text=True).strip()
if head!=EXPECTED:
    raise SystemExit("Local commit changed; review required.")
before={"pages":page_summary(),"latest_build":build_summary()}
tree=subprocess.check_output(GIT+["ls-tree","-r","-z",EXPECTED]).split(b"\0")
entries=[]
for item in tree:
    if not item: continue
    meta,path=item.split(b"\t",1)
    mode,kind,oid=meta.decode().split()
    if kind!="blob": continue
    entries.append((path.decode("utf-8"),oid))
entries.append(("",dict(entries)["index.html"]))
def check(entry):
    name,expected_oid=entry
    url=BASE+urllib.parse.quote(name,safe="/")
    result={"path":name or "/","url":url}
    try:
        req=urllib.request.Request(url,headers={"User-Agent":"S27-Publication-Control/1.0","Cache-Control":"no-cache"})
        with urllib.request.urlopen(req,timeout=30) as response:
            body=response.read()
            oid=hashlib.sha1(b"blob "+str(len(body)).encode()+b"\0"+body).hexdigest()
            result.update(status=response.status,content_type=response.headers.get("Content-Type"),bytes=len(body),git_blob_matches=oid==expected_oid,sha256=hashlib.sha256(body).hexdigest())
    except Exception as error:
        result.update(error=type(error).__name__+": "+str(error),git_blob_matches=False)
    return result
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
    results=list(pool.map(check,entries))
after={"pages":page_summary(),"latest_build":build_summary()}
failures=[r for r in results if r.get("status")!=200 or not r.get("git_blob_matches")]
report={"checked_at_utc":datetime.datetime.now(datetime.timezone.utc).isoformat(),"base_url":BASE,"expected_commit":EXPECTED,"before":before,"after":after,"summary":{"requests":len(results),"passed":len(results)-len(failures),"failures":len(failures),"deployed_commit_matches":after["latest_build"].get("commit")==EXPECTED,"pages_built":after["pages"].get("status")=="built","latest_build_built":after["latest_build"].get("status")=="built"},"results":results,"known_historical_missing_links":["secours/production-s25/demonstration-reelle/preuves/P03.md -> AUDIT-2026-10-23.md","secours/production-s25/demonstration-reelle/preuves/P08.md -> recette-replay/controle-public.json","secours/production-s25/demonstration-reelle/preuves/P08.md -> recette-replay/public/resultats.json","secours/production-s25/demonstration-reelle/preuves/P08.md -> recette-replay/public/desktop.png","secours/production-s25/demonstration-reelle/preuves/P08.md -> recette-replay/public/mobile.png"],"limits":["HTTP and committed content verified; this report does not certify human rehearsal or learning outcomes.","Historical missing references documented; P07 and all versioned resources independently tested."]}
DEST.parent.mkdir(parents=True,exist_ok=True)
with DEST.open("x",encoding="utf-8") as output:json.dump(report,output,ensure_ascii=False,indent=2)
print(json.dumps({"report":str(DEST.relative_to(ROOT)),"summary":report["summary"],"failures":failures},ensure_ascii=True,indent=2))
