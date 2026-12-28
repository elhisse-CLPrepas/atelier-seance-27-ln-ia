from pathlib import Path
import json, re, hashlib, importlib.util, fitz
from pypdf import PdfReader
root=Path(__file__).resolve().parents[1]
out=root/"docs/controle-phase7-automne-2026-12-28"
pdf=root/"output/pdf/guide-s27-automne-2026-12-28.pdf"
module_path=root/"scripts/generer-guide-phase7-s27.py"
spec=importlib.util.spec_from_file_location("guide",module_path); guide=importlib.util.module_from_spec(spec);spec.loader.exec_module(guide)
doc=fitz.open(pdf);reader=PdfReader(pdf)
image_dir=out/"pdf";image_dir.mkdir(exist_ok=False)
texts=[];pages=[];links=[]
for i,page in enumerate(doc):
    text=page.get_text();texts.append(text)
    page.get_pixmap(matrix=fitz.Matrix(1.5,1.5),alpha=False).save(image_dir/("page-"+str(i+1)+".png"))
    spans=[s for b in page.get_text("dict")["blocks"] if "lines" in b for l in b["lines"] for s in l["spans"] if s["text"].strip()]
    outside=[s["text"][:30] for s in spans if s["bbox"][0]<45 or s["bbox"][2]>page.rect.width-43 or s["bbox"][1]<30 or s["bbox"][3]>page.rect.height-20]
    pages.append({"page":i+1,"characters":len(text),"size":[page.rect.width,page.rect.height],"outside_margins":len(outside),"images":len(page.get_images()),"footer":str(i+1)+" / 8" in text})
    links+=page.get_links()
def norm(text): return re.sub(r"\s+"," ",guide.norm(text)).strip()
alltext=norm("\n".join(texts))
checks={
 "eight_pages":len(doc)==8,
 "a4":all(abs(p["size"][0]-595.276)<1 and abs(p["size"][1]-841.89)<1 for p in pages),
 "no_blank_pages":all(p["characters"]>600 for p in pages),
 "no_outside_text":all(p["outside_margins"]==0 for p in pages),
 "logo_each_page":all(p["images"]>=1 for p in pages),
 "page_numbers":all(p["footer"] for p in pages),
 "six_pitch_blocks_exact":all(norm(b["text"]) in alltext for b in guide.CONTENT["pitch"]),
 "four_answers_exact":all(norm(q["answer"]) in alltext and norm(q["limit"]) in alltext for q in guide.CONTENT["questions"]),
 "four_questions_exact":all(norm(q["question"]) in alltext for q in guide.CONTENT["questions"]),
 "expected_page_content":len(doc)==8 and all(norm(p["kicker"]) in norm(texts[i]) and norm(p["title"]) in norm(texts[i]) for i,p in enumerate(guide.DATA["pages"])),
 "eleven_rubrics":all(norm(t) in alltext for t in ["Accueil","Livrables","Pr\u00e9requis","M\u00e9thode","D\u00e9monstration","Atelier pratique","Prompt ma\u00eetre","Contr\u00f4le qualit\u00e9","Exemple","Pr\u00e9paration de S28","Ressources"]),
 "internal_links":bool(links) and all(l.get("kind")==fitz.LINK_GOTO and 0<=l.get("page",-1)<len(doc) for l in links),
 "no_replacement_character":"\ufffd" not in alltext,
 "no_legacy_measure":not any(t in alltext for t in ["5 min 21","4 min 19","2 min 37","P04","P05"]),
 "no_private_path":not re.search(r"(?:[A-Z]:[\\/]|file:///|Users[\\/])",alltext),
 "no_secret_pattern":not re.search(r"(?:sk-proj-[A-Za-z0-9]|ghp_[A-Za-z0-9]|github_pat_[A-Za-z0-9]|-----BEGIN .*PRIVATE KEY)",alltext),
 "no_embedded_javascript":"/JavaScript" not in str(reader.trailer),
 "unencrypted":not reader.is_encrypted
}
result={"date":"2026-12-28","pass":all(checks.values()),"checks":checks,"pages":pages,"links":len(links),"sha256":hashlib.sha256(pdf.read_bytes()).hexdigest(),"bytes":pdf.stat().st_size,"tools":{"reportlab":__import__("reportlab").Version,"pypdf":__import__("pypdf").__version__,"PyMuPDF":fitz.VersionBind},"limitation":"Technical checks and page renders; human pedagogical validation remains required."}
with (out/"controle-pdf.json").open("x",encoding="utf-8") as f: json.dump(result,f,ensure_ascii=False,indent=2)
print(json.dumps(result,ensure_ascii=True))
raise SystemExit(0 if result["pass"] else 1)
