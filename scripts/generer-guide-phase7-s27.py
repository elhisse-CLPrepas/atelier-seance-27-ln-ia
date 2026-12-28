"""Build phase 7 MD/HTML first; export a fresh PDF only after HTML review.
No installation, no overwrite. Paths stay within S27. Run from repo root.
"""
from pathlib import Path
import argparse, json, html, os, re, hashlib, shutil
ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT/"edition-automne-s27/phase7"
DATA = json.loads((BASE/"contenu-guide.json").read_text(encoding="utf-8"))
CONTENT = json.loads((ROOT/"edition-automne-s27/phase6/src/content.json").read_text(encoding="utf-8"))
CONTROL = ROOT/"docs/controle-phase7-automne-2026-12-28"
NAME = "guide-s27-automne-2026-12-28"
PDF = ROOT/"output/pdf"/(NAME+".pdf")
LOGO_SOURCE = ROOT/"edition-automne-s27/phase6/public/assets/images/logo-ln-ia.png"
LOGO = BASE/"assets/logo-ln-ia.png"
PROMPT = re.search(r"export const copyPrompt = '([^']+)';", (ROOT/"edition-automne-s27/phase6/src/editorial.js").read_text(encoding="utf-8")).group(1)
def norm(s):
    return s.replace("\u2013","-").replace("\u2014","-").replace("\u2011","-")
def e(s):
    return html.escape(norm(str(s)))
def write_new(path, text):
    path.parent.mkdir(parents=True,exist_ok=True)
    with path.open("x",encoding="utf-8",newline="\n") as f: f.write(text)
def rel(path):
    return Path(os.path.relpath(ROOT/path,BASE)).as_posix()
def blocks(page):
    result=[]
    for b in page["blocks"]:
        t=b["type"]
        if t=="pitch":
            for i,x in enumerate(CONTENT["pitch"],1):
                result.append({"type":"h","text":str(i)+" / "+x["title"]})
                result.append({"type":"p","text":x["text"].replace("\n\n"," ")})
        elif t=="questions-only":
            result.append({"type":"list","items":[q["question"] for q in CONTENT["questions"]]})
        elif t=="questions-full":
            sources=[["R1","R3"],["R3"],["R5","R7"],["R3"]]
            for i,q in enumerate(CONTENT["questions"]):
                result.extend([{"type":"h","text":str(i+1)+" / "+q["question"]},
                    {"type":"p","text":q["answer"]},
                    {"type":"small","text":"Limite : "+q["limit"]},
                    {"type":"refs","ids":sources[i]}])
        elif t=="prompt": result.append({"type":"note","text":PROMPT})
        else: result.append(b)
    return result
def resource_links(r):
    result=[(r["label"],r["path"])]
    if r.get("kind")=="models":
        result=[
            ("Trame du pitch",r["path"]+"/07-portfolio/pitch-progression-v1.md"),
            ("Preuve 27",r["path"]+"/preuve-27-pitch-progression.md"),
            ("Grille de pr\u00e9s\u00e9lection",r["path"]+"/grille-preselection-seance-27.md")]
    if r.get("kind")=="proof":
        folder=str(Path(r["path"]).parent).replace("\\","/")
        result += [("Avant",folder+"/palette-avant.css"),("Apr\u00e8s",folder+"/palette-apres.css"),("Diff",folder+"/correction-palette.diff")]
    return result
def html_block(b):
    t=b["type"]
    if t in ("p","small","note"):
        tag="aside" if t=="note" else "p"
        return '<'+tag+' class="'+t+'">'+e(b["text"]).replace("\n","<br>")+'</'+tag+'>'
    if t=="h": return "<h2>"+e(b["text"])+"</h2>"
    if t=="list": return "<ul>"+"".join("<li>"+e(s)+"</li>" for s in b["items"])+"</ul>"
    if t=="refs": return '<p class="refs">Sources : '+", ".join('<a href="#'+r+'">'+r+'</a>' for r in b["ids"])+"</p>"
    if t=="resources":
        return '<dl class="resources">'+"".join('<div id="'+r["id"]+'"><dt>'+r["id"]+'</dt><dd>'+" · ".join('<a href="'+html.escape(rel(path),quote=True)+'">'+e(label)+'</a>' for label,path in resource_links(r))+'</dd></div>' for r in DATA["resources"])+'</dl>'
    if t=="table":
        widths=b.get("widths",[1]*len(b["heads"]));total=sum(widths)
        return '<table><colgroup>'+''.join('<col style="width:'+str(w/total*100)+'%">' for w in widths)+'</colgroup><thead><tr>'+''.join('<th scope="col">'+e(x)+'</th>' for x in b["heads"])+'</tr></thead><tbody>'+''.join('<tr>'+''.join('<td>'+e(x)+'</td>' for x in row)+'</tr>' for row in b["rows"])+'</tbody></table>'
    raise ValueError(t)
def md_block(b):
    t=b["type"]
    if t in ("p","small"): return norm(b["text"])
    if t=="h": return "### "+norm(b["text"])
    if t=="note": return "> "+norm(b["text"]).replace("\n","\n> ")
    if t=="list": return "\n".join("- "+norm(x) for x in b["items"])
    if t=="refs": return "Sources : "+", ".join("["+r+"](#"+r.lower()+")" for r in b["ids"])
    if t=="table": return "\n".join(["| "+" | ".join(norm(x) for x in b["heads"])+" |","| "+" | ".join("---" for x in b["heads"])+" |"]+["| "+" | ".join(norm(x) for x in row)+" |" for row in b["rows"]])
    if t=="resources": return "\n\n".join('<a id="'+r["id"].lower()+'"></a>\n**'+r["id"]+'** : '+" · ".join("["+norm(label)+"]("+rel(path)+")" for label,path in resource_links(r)) for r in DATA["resources"])
    raise ValueError(t)
CSS = """
@page { size:A4; margin:0; }
* { box-sizing:border-box; }
body { margin:0; background:#d9dfe7; color:#14243c; font:10.5pt/1.36 'Segoe UI',sans-serif; }
.sheet { width:210mm; min-height:297mm; height:297mm; padding:17mm 17mm 18mm; margin:5mm auto; background:#f7f5ef; position:relative; break-after:page; }
.sheet:last-child { break-after:auto; }
.sheet:before { content:""; position:absolute; top:0; left:0; width:100%; height:3mm; background:linear-gradient(to right,#43d9e8 0 80%,#efc879 80%); }
.brand { display:flex; justify-content:space-between; align-items:center; color:#4e5e73; font-size:8pt; margin-bottom:5mm; }
.brand img { width:30mm; height:15mm; object-fit:contain; }
.kicker { color:#244a82; font-weight:700; font-size:9pt; letter-spacing:.8px; margin:0 0 2mm; }
h1 { font-size:25pt; line-height:1.08; margin:0 0 5mm; font-weight:700; letter-spacing:-.4px; }
h2 { font-size:12pt; line-height:1.2; margin:4mm 0 2mm; color:#244a82; break-after:avoid; }
p { margin:0 0 2.4mm; }
ul { margin:0 0 2.5mm; padding-left:5mm; }
li { margin-bottom:1.5mm; }
table { border-collapse:collapse; width:100%; margin:2.5mm 0 3mm; table-layout:fixed; font-size:9pt; line-height:1.3; }
th { background:#14243c; color:white; font-weight:600; text-align:left; }
th,td { border:1px solid #d9dfe7; padding:2.3mm; vertical-align:top; overflow-wrap:anywhere; }
td { background:white; }
tbody tr:nth-child(even) td { background:#eef2f5; }
.note { border-left:3px solid #43d9e8; background:#fff; padding:3mm 3.5mm; margin:3mm 0; font-size:10pt; }
.small,.refs { font-size:8.5pt; line-height:1.3; color:#4e5e73; }
.refs { margin-top:1mm; }
a { color:#244a82; text-decoration:underline; text-underline-offset:2px; }
a:focus-visible { outline:2px solid #244a82; outline-offset:3px; }
footer { position:absolute; bottom:9mm; left:17mm; right:17mm; display:flex; justify-content:space-between; border-top:1px solid #d9dfe7; padding-top:2mm; font-size:8pt; color:#4e5e73; }
.cover h1 { font-size:36pt; }
.cover .brand { margin-bottom:7mm; }
.cover .note { font-weight:bold; }
.compact { font-size:10.1pt; line-height:1.31; }
.compact h1 { font-size:24pt; }
.compact h2 { font-size:11pt; margin-top:3mm; margin-bottom:1.5mm; }
.compact p { margin-bottom:2mm; }
.compact .small { font-size:8.3pt; }
.resources { margin:3mm 0; }
.resources div { display:flex; gap:3mm; border-bottom:1px solid #d9dfe7; padding:2.6mm 0; }
.resources dt { color:#244a82; font-weight:700; min-width:7mm; }
.resources dd { margin:0; font-size:9.5pt; }
@media print { body { background:white; } .sheet { margin:0; } }
@media (max-width:800px) { body { overflow-x:auto; } .sheet { margin:0; } }
@media (prefers-reduced-motion:reduce) { * { scroll-behavior:auto; } }
"""
def prepare():
    destinations=[BASE/(NAME+".md"),BASE/(NAME+".html"),BASE/"guide.css",LOGO]
    if any(p.exists() for p in destinations): raise FileExistsError("Destination exists; preserve delivered files.")
    LOGO.parent.mkdir(parents=True,exist_ok=True)
    shutil.copyfile(LOGO_SOURCE,LOGO)
    mds=["# "+norm(DATA["title"])]
    sections=[]
    for i,page in enumerate(DATA["pages"],1):
        mds+=["## Page "+str(i)+" - "+norm(page["kicker"])+" : "+norm(page["title"])]
        expanded=blocks(page)
        mds += [md_block(b) for b in expanded]
        cls="sheet"+(" cover" if page.get("cover") else "")+(" compact" if page.get("compact") else "")
        sections.append('<section class="'+cls+'" id="'+page["id"]+'"><header class="brand"><img src="assets/logo-ln-ia.png" alt="Logo LN-IA"><span>MODULE 07 · AUTOMNE 2026</span></header><div class="content"><p class="kicker">'+e(page["kicker"])+'</p><h1>'+e(page["title"])+'</h1>'+''.join(html_block(b) for b in expanded)+'</div><footer><span>LN-IA · S27 · 28 d\u00e9cembre 2026</span><span>'+str(i)+' / 8</span></footer></section>')
    write_new(BASE/(NAME+".md"),"\n\n".join(mds)+"\n")
    write_new(BASE/"guide.css",CSS)
    write_new(BASE/(NAME+".html"),'<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+e(DATA["title"])+'</title><link rel="stylesheet" href="guide.css"></head><body><main>'+''.join(sections)+'</main></body></html>')
    print(json.dumps({"markdown":True,"html_pages":len(sections),"logo_exact":hashlib.sha256(LOGO.read_bytes()).hexdigest()==hashlib.sha256(LOGO_SOURCE.read_bytes()).hexdigest()}))
def export():
    from reportlab.lib import colors
    from reportlab.lib.pagesizes import A4
    from reportlab.lib.units import mm
    from reportlab.lib.styles import ParagraphStyle
    from reportlab.pdfbase import pdfmetrics
    from reportlab.pdfbase.ttfonts import TTFont
    from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer,Table,TableStyle,PageBreak,KeepTogether
    if PDF.exists(): raise FileExistsError("PDF already exists.")
    if not (CONTROL/"html-inspection.json").exists(): raise RuntimeError("HTML review missing.")
    inspection=json.loads((CONTROL/"html-inspection.json").read_text(encoding="utf-8"))
    if not inspection.get("visual_review_pass"): raise RuntimeError("Human-facing HTML visual review not recorded.")
    pdfmetrics.registerFont(TTFont("Guide",r"C:\Windows\Fonts\segoeui.ttf"))
    pdfmetrics.registerFont(TTFont("GuideBold",r"C:\Windows\Fonts\segoeuib.ttf"))
    pdfmetrics.registerFontFamily("Guide",normal="Guide",bold="GuideBold",italic="Guide",boldItalic="GuideBold")
    navy=colors.HexColor("#14243c"); blue=colors.HexColor("#244a82"); muted=colors.HexColor("#4e5e73"); line=colors.HexColor("#d9dfe7")
    width=A4[0]-34*mm
    def style(name,size,leading,color=navy,after=6,before=0):
        return ParagraphStyle(name,fontName="Guide",fontSize=size,leading=leading,textColor=color,spaceAfter=after,spaceBefore=before)
    normal=style("normal",10.5,14.1)
    compact=style("compact",10.1,13.25,after=5)
    small=style("small",8.3,10.6,muted,after=4)
    cell=style("cell",9,11.7,after=0)
    head=style("head",9,11.7,colors.white,after=0); head.fontName="GuideBold"
    heading=style("heading",12,14.5,blue,after=5,before=9);heading.fontName="GuideBold";heading.keepWithNext=True
    heading_comp=style("heading_comp",11,13.3,blue,after=4,before=7);heading_comp.fontName="GuideBold";heading_comp.keepWithNext=True
    kicker=style("kicker",9,11.5,blue,after=6);kicker.fontName="GuideBold"
    title=style("title",25,27,navy,after=14); title.fontName="GuideBold"
    cover_title=style("cover",36,39,navy,after=14);cover_title.fontName="GuideBold"
    story=[]
    def para(text,sty): return Paragraph(e(text).replace("\n","<br/>"),sty)
    for i,page in enumerate(DATA["pages"],1):
        bs=compact if page.get("compact") else normal
        hs=heading_comp if page.get("compact") else heading
        story.extend([Paragraph('<a name="'+page["id"]+'"/>',small),para(page["kicker"],kicker),para(page["title"],cover_title if page.get("cover") else title)])
        for b in blocks(page):
            t=b["type"]
            if t in ("p","small","h"): story.append(para(b["text"],{"p":bs,"small":small,"h":hs}[t]))
            elif t=="refs": story.append(Paragraph("Sources : "+", ".join('<link href="#'+r+'" color="#244a82">'+r+'</link>' for r in b["ids"]),small))
            elif t=="list":
                for text in b["items"]:
                    story.append(Paragraph("&#8226; "+e(text),bs))
            elif t=="note":
                tab=Table([[para(b["text"],bs)]],colWidths=[width])
                tab.setStyle(TableStyle([("BACKGROUND",(0,0),(-1,-1),colors.white),("LINEBEFORE",(0,0),(0,-1),2,colors.HexColor("#43d9e8")),("LEFTPADDING",(0,0),(-1,-1),10),("RIGHTPADDING",(0,0),(-1,-1),10),("TOPPADDING",(0,0),(-1,-1),8),("BOTTOMPADDING",(0,0),(-1,-1),5)]))
                story.extend([Spacer(1,4),tab,Spacer(1,8)])
            elif t=="table":
                w=b.get("widths",[1]*len(b["heads"]));total=sum(w)
                data=[[para(x,head) for x in b["heads"]]]+[[para(x,cell) for x in row] for row in b["rows"]]
                tab=Table(data,colWidths=[width*x/total for x in w],repeatRows=1,hAlign="LEFT")
                tab.setStyle(TableStyle([("BACKGROUND",(0,0),(-1,0),navy),("ROWBACKGROUNDS",(0,1),(-1,-1),[colors.white,colors.HexColor("#eef2f5")]),("GRID",(0,0),(-1,-1),.4,line),("VALIGN",(0,0),(-1,-1),"TOP"),("TOPPADDING",(0,0),(-1,-1),6),("BOTTOMPADDING",(0,0),(-1,-1),6),("LEFTPADDING",(0,0),(-1,-1),7),("RIGHTPADDING",(0,0),(-1,-1),7)]))
                story.extend([Spacer(1,3),tab,Spacer(1,8)])
            elif t=="resources":
                for r in DATA["resources"]:
                    story.append(Paragraph('<a name="'+r["id"]+'"/><b>'+r["id"]+'</b> · '+e(r["label"]),bs))
            else: raise ValueError(t)
        if i<len(DATA["pages"]): story.append(PageBreak())
    def page_bg(canvas,doc):
        canvas.saveState()
        w,h=A4
        canvas.setFillColor(colors.HexColor("#f7f5ef"));canvas.rect(0,0,w,h,fill=1,stroke=0)
        canvas.setFillColor(colors.HexColor("#43d9e8"));canvas.rect(0,h-3*mm,w*.8,3*mm,fill=1,stroke=0)
        canvas.setFillColor(colors.HexColor("#efc879"));canvas.rect(w*.8,h-3*mm,w*.2,3*mm,fill=1,stroke=0)
        canvas.drawImage(str(LOGO),17*mm,h-29*mm,width=30*mm,height=15*mm,mask="auto")
        canvas.setFont("Guide",8);canvas.setFillColor(muted)
        canvas.drawRightString(w-17*mm,h-22*mm,"MODULE 07 \u00b7 AUTOMNE 2026")
        canvas.setStrokeColor(line);canvas.line(17*mm,15*mm,w-17*mm,15*mm)
        canvas.drawString(17*mm,10*mm,"LN-IA \u00b7 S27 \u00b7 28 d\u00e9cembre 2026")
        canvas.drawRightString(w-17*mm,10*mm,str(doc.page)+" / 8")
        canvas.restoreState()
    PDF.parent.mkdir(parents=True,exist_ok=True)
    doc=SimpleDocTemplate(str(PDF),pagesize=A4,leftMargin=17*mm,rightMargin=17*mm,topMargin=35*mm,bottomMargin=20*mm,title=norm(DATA["title"]),author="Prof. Abderrahman EL HISSE",subject="Guide S27 Automne - pitch, preuves et demonstration",creator="LN-IA - production locale phase 7")
    doc.build(story,onFirstPage=page_bg,onLaterPages=page_bg)
    print(json.dumps({"pdf":str(PDF.relative_to(ROOT)),"bytes":PDF.stat().st_size}))
if __name__=="__main__":
    parser=argparse.ArgumentParser();parser.add_argument("mode",choices=["prepare","export"])
    args=parser.parse_args()
    prepare() if args.mode=="prepare" else export()
