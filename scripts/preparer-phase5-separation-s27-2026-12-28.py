from pathlib import Path
import hashlib,json,re,os
from urllib.parse import urlsplit,unquote
root=Path.cwd()
edition=root/'edition-automne-s27'
demo=root/'demonstration-pitch-s27-autonome'
backup=root/'demonstration-pitch-s27/secours-p07-2026-12-28'
out=root/'docs/controle-phase5-automne-2026-12-28'
records=[];mapping={}
def sha(p):
    with p.open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
def relative(p):return p.relative_to(root.parent).as_posix()
def write_new(dest,data):
    dest.parent.mkdir(parents=True,exist_ok=True)
    with dest.open('xb') as f:f.write(data)
def copy(src,dest,mode='copie exacte',data=None):
    if data is None:data=src.read_bytes()
    write_new(dest,data)
    records.append({'source':relative(src),'destination':dest.relative_to(root).as_posix(),'sha256_source':sha(src),'sha256_destination':sha(dest),'traitement':mode})
    mapping[src.resolve()]=dest
for src in sorted(backup.rglob('*')):
    if src.is_file() and src.relative_to(backup).as_posix() not in ['README.md','manifest-copies.json']:
        copy(src,demo/'secours'/src.relative_to(backup))
copy(root/'public/assets/images/logo-ln-ia.png',edition/'public/assets/images/logo-ln-ia.png')
copy(root/'public/assets/images/logo-ln-ia.png',demo/'assets/logo-ln-ia.png')
fonts=backup/'production-s25/assets'
for origin,target in [('inter-regular-CaS1pYGr.woff2','inter-regular.woff2'),('inter-bold-Bum26yvJ.woff2','inter-bold.woff2'),('barlow-condensed-bold-P7caT00I.woff2','barlow-condensed-bold.woff2')]:
    copy(fonts/origin,edition/'src/assets/fonts'/target)
for origin in ['OFL-Inter-RF0OG9Le.txt','OFL-Barlow-Condensed-Bz6qbqoO.txt']:
    copy(fonts/origin,edition/'public/assets/licences'/origin)
primary=[
 ('livrables-s27/pitch-progression-automne-v3.md','pitch-progression-automne-v3.md'),
 ('docs/03-plan-demonstration-automne-v2.md','03-plan-demonstration-automne-v2.md'),
 ('docs/04-questions-reponses-automne-v2.md','04-questions-reponses-automne-v2.md')]
references=[
 (root/'docs/01-matrice-sources-pitch-automne-v2.md','matrice-sources-pitch.md'),
 (root/'docs/01-controle-sources-pitch-automne-v2.json','controle-sources-phase1.json'),
 (root/'docs/03-rapport-phase3-automne-2026-12-28.md','rapport-phase3.md'),
 (root/'docs/02-analyse-test2-pitch-2026-12-27.md','analyse-test2.md'),
 (root/'livrables-s27/fiche-repetition-apres-test2-2026-12-27.md','fiche-apres-test2.md'),
 (root.parent/'atelier-seance-26-ln-ia/demonstration-portfolio-s26/public/documents/01-portfolio-professionnel-v1.md','portfolio-s26.md'),
 (root.parent/'atelier-seance-26-ln-ia/demonstration-portfolio-s26/public/documents/02-preuve-26.md','preuve26.md'),
 (root.parent/'atelier-seance-26-ln-ia/demonstration-portfolio-s26/public/sources-s25/documents/04-progression-avant-apres.md','progression-avant-apres.md'),
 (root.parent/'atelier-seance-26-ln-ia/docs/preparation-S27-message-et-consigne-2026-12-26.md','consigne-preparation-s27.md')]
tasks=[(root/s,demo/'documents'/d) for s,d in primary]+[(s,demo/'documents/references'/d) for s,d in references]
for src,dest in tasks:mapping[src.resolve()]=dest
mapping[(backup/'README.md').resolve()]=demo/'README.md'
mapping[(backup/'manifest-copies.json').resolve()]=demo/'secours/manifest-copies.json'
s26=root.parent/'atelier-seance-26-ln-ia/demonstration-portfolio-s26/public'
for name in ['P07.md','palette-avant.css','palette-apres.css','correction-palette.diff']:
    mapping[(s26/'sources-s25/preuves'/name).resolve()]=demo/'secours/preuves'/name
mapping[(s26/'documents/09-validation-contenu-s26.md').resolve()]=demo/'secours/preuves/validation-contenu-s26.md'
omitted=[]
def adapt_markdown(body,src,dest):
    def sub(match):
        label,target=match.groups();u=urlsplit(target)
        if u.scheme or not u.path:return match.group(0)
        origin=(src.parent/unquote(u.path)).resolve();target_path=mapping.get(origin)
        if target_path is None:
            omitted.append({'document':dest.relative_to(demo).as_posix(),'reference':origin.name,'raison':'reference historique non embarquee'})
            return label+' (reference historique non embarquee)'
        rel=Path(os.path.relpath(target_path,dest.parent)).as_posix()
        if u.fragment:rel+='#'+u.fragment
        return '['+label+']('+rel+')'
    return re.sub(r'\[([^\]]*)\]\(([^)]+)\)',sub,body)
for src,dest in tasks:
    body=src.read_text(encoding='utf-8-sig')
    if src.suffix=='.md':body=adapt_markdown(body,src,dest)
    for prefix in [str(root),root.as_posix(),str(root.parent),root.parent.as_posix()]:
        body=body.replace(prefix,'[racine locale de preparation]')
    body=re.sub(r'(?<![A-Za-z0-9])[A-Za-z]:[/\\][^\s\x60"<>]+','[chemin local historique]',body)
    if src.suffix=='.json':json.loads(body)
    for category,pattern in [('private_key',r'-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----'),('token',r'\b(?:gh[pousr]_[A-Za-z0-9]{30,}|sk-proj-[A-Za-z0-9_-]{20,})'),('email',r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b')]:
        if re.search(pattern,body):raise SystemExit('Contenu a examiner avant copie, categorie '+category+', fichier '+src.name)
    copy(src,dest,'liens locaux adaptes ; chemins absolus retires ; source preservee',body.encode('utf-8'))
p=demo/'README.md';body=p.read_text(encoding='utf-8')
body=body.replace('sources originales conservées dans \x60documents/sources-originales/\x60','sources originales conservées dans les dossiers de préparation S27/S26')
p.write_text(body,encoding='utf-8')
p=edition/'src/main.js';body=p.read_text(encoding='utf-8')
old="el('h2', '', r.label)"
assert body.count(old)==1
body=body.replace(old,"el(index === 0 ? 'p' : 'h2', index === 0 ? 'rubric-label' : '', r.label)")
p.write_text(body,encoding='utf-8')
p=edition/'src/styles/components.css';body=p.read_text(encoding='utf-8').replace('.hero .rubric-heading h2{','.hero .rubric-heading .rubric-label{')
body=body.replace("text-transform:uppercase;letter-spacing:.12em}.hero .section-number","text-transform:uppercase;letter-spacing:.12em;margin:0}.hero .section-number")
p.write_text(body,encoding='utf-8')
runtime=[]
for r in records:
    target=root/r['destination']
    if target.is_relative_to(demo/'secours'):
        runtime.append({'fichier':target.relative_to(demo/'secours').as_posix(),'source':r['source'],'sha256':r['sha256_destination']})
write_new(demo/'secours/manifest-copies.json',(json.dumps({'date':'2026-12-28','portee':'Extraction exacte du secours P07 existant ; fichiers originaux preserves','fichiers':runtime},ensure_ascii=False,indent=2)+'\n').encode('utf-8'))
demo_records=[]
for r in records:
    target=root/r['destination']
    if target.is_relative_to(demo):
        row=dict(r);row['destination']=target.relative_to(demo).as_posix();demo_records.append(row)
manifest={'date':'2026-12-28','depot_cible':'elhisse-CLPrepas/demonstration-pitch-s27-ln-ia','fichiers':demo_records,'references_non_embarquees':omitted,'limite':'Les sources de preparation restent intactes. Les documents adaptes peuvent conserver des constats historiques ; le README definit le statut actuel.'}
write_new(demo/'manifest-provenance.json',(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n').encode('utf-8'))
write_new(out/'manifest-copies-phase5.json',(json.dumps({'fichiers':records,'references_non_embarquees':omitted},ensure_ascii=False,indent=2)+'\n').encode('utf-8'))
print(json.dumps({'copies_total':len(records),'fichiers_runtime_secours':len(runtime),'documents_adaptes':len(tasks),'references_historiques_non_embarquees':len(omitted)},ensure_ascii=True))
