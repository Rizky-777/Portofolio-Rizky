import docx
from docx.shared import Pt, Inches, RGBColor
from docx.oxml import OxmlElement
import json
import os

docx_path = "client/public/Fauzi_Noorsyabani_CV.docx"
doc = docx.Document(docx_path)

spec = {
    "source_file": docx_path,
    "sections": [],
    "styles": {},
    "paragraphs": []
}

# 1. Inspect Sections & Margins
for idx, sec in enumerate(doc.sections):
    sec_info = {
        "index": idx,
        "page_width_pt": round(sec.page_width.pt, 2),
        "page_height_pt": round(sec.page_height.pt, 2),
        "top_margin_pt": round(sec.top_margin.pt, 2),
        "bottom_margin_pt": round(sec.bottom_margin.pt, 2),
        "left_margin_pt": round(sec.left_margin.pt, 2),
        "right_margin_pt": round(sec.right_margin.pt, 2)
    }
    spec["sections"].append(sec_info)

# 2. Inspect Paragraphs
for idx, p in enumerate(doc.paragraphs):
    text = p.text
    if not text.strip():
        spec["paragraphs"].append({"index": idx, "is_blank": True})
        continue

    p_info = {
        "index": idx,
        "is_blank": False,
        "style": p.style.name if p.style else None,
        "text": text,
        "alignment": str(p.alignment) if p.alignment is not None else "LEFT",
        "space_before_pt": round(p.paragraph_format.space_before.pt, 2) if p.paragraph_format.space_before else 0,
        "space_after_pt": round(p.paragraph_format.space_after.pt, 2) if p.paragraph_format.space_after else 0,
        "line_spacing": p.paragraph_format.line_spacing if p.paragraph_format.line_spacing else 1.0,
        "left_indent_pt": round(p.paragraph_format.left_indent.pt, 2) if p.paragraph_format.left_indent else 0,
        "first_line_indent_pt": round(p.paragraph_format.first_line_indent.pt, 2) if p.paragraph_format.first_line_indent else 0,
        "runs": []
    }

    # XML tags check (bottom border, etc.)
    pBdr = p._p.xpath("./w:pPr/w:pBdr")
    p_info["has_border"] = len(pBdr) > 0

    for r in p.runs:
        r_info = {
            "text": r.text,
            "font_name": r.font.name,
            "font_size_pt": round(r.font.size.pt, 2) if r.font.size else None,
            "bold": bool(r.bold),
            "italic": bool(r.italic),
            "color": str(r.font.color.rgb) if r.font.color and r.font.color.rgb else None
        }
        p_info["runs"].append(r_info)

    spec["paragraphs"].append(p_info)

os.makedirs("scripts", exist_ok=True)
output_json = "scripts/fauzi_cv_format_spec.json"
with open(output_json, "w", encoding="utf-8") as f:
    json.dump(spec, f, indent=2, ensure_ascii=False)

print(f"Inspection complete. Total paragraphs: {len(spec['paragraphs'])}. Saved to {output_json}")
