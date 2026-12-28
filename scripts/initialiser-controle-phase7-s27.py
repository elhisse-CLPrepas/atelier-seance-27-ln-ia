from pathlib import Path
import hashlib, json, os, subprocess
root = Path(__file__).resolve().parents[1]
out = root / "docs/controle-phase7-automne-2026-12-28"
out.mkdir(exist_ok=False)
skip = {".git", "node_modules", ".agents", ".codex", ".aws", "__pycache__"}
items = {}
for folder, dirs, files in os.walk(root):
    dirs[:] = [d for d in dirs if d not in skip and Path(folder, d) != out]
    for name in files:
        p = Path(folder, name)
        items[p.relative_to(root).as_posix()] = hashlib.file_digest(p.open("rb"), "sha256").hexdigest()
git = ["git", "-c", "safe.directory=" + root.as_posix()]
state = {
 "date":"2026-12-28", "files":items,
 "head":subprocess.check_output(git + ["rev-parse", "HEAD"], cwd=root, text=True).strip(),
 "index":subprocess.check_output(git + ["diff", "--cached", "--name-status"], cwd=root, text=True),
 "demo_head":subprocess.check_output(["git","rev-parse","HEAD"], cwd=root/"demonstration-pitch-s27-autonome", text=True).strip(),
 "demo_status":subprocess.check_output(["git","status","--porcelain"], cwd=root/"demonstration-pitch-s27-autonome", text=True)
}
with (out/"etat-initial.json").open("x", encoding="utf-8") as stream:
    json.dump(state, stream, ensure_ascii=False, indent=2)
print(json.dumps({"baseline_files":len(items),"root_head":state["head"],"demo_head":state["demo_head"],"demo_clean":not state["demo_status"]}))
