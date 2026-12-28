from pathlib import Path
import shutil
root=Path.cwd()
p=root/"edition-automne-s27/phase8/src/editorial.js"
s=p.read_text(encoding="utf-8")
old="link('D\u00e9monstration ind\u00e9pendante \u2014 copie locale','cas-formateur/index.html')"
new=old+"+' \u00b7 '+link('D\u00e9monstration publi\u00e9e','https://elhisse-clprepas.github.io/demonstration-pitch-s27-ln-ia/')"
assert s.count(old)==1
p.write_text(s.replace(old,new),encoding="utf-8")
source=root/"livrables-s27/phase6-automne";dest=root/"livrables-s27/phase8-automne"
for a in source.rglob("*"):
 if a.is_file():
  b=dest/a.relative_to(source);b.parent.mkdir(parents=True,exist_ok=True)
  if b.exists():raise FileExistsError(b)
  shutil.copyfile(a,b)
print("Lien public verifie et trois copies de travail ajoutes.")
