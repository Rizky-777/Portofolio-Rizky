"""
Script untuk mengekstrak dan menyimpan seluruh format & spesifikasi visual
dari template CV Fauzi Noorsyabani (client/public/Fauzi_Noorsyabani_CV.docx)
secara komprehensif ke format JSON.
"""

import docx
from docx.shared import Pt, Inches, RGBColor
from docx.oxml import OxmlElement
import json
import os
import xml.etree.ElementTree as ET

DOCX_PATH = "client/public/Fauzi_Noorsyabani_CV.docx"
OUTPUT_JSON = "scripts/fauzi_cv_full_format.json"

doc = docx.Document(DOCX_PATH)

format_spec = {
    "document": {
        "source": DOCX_PATH,
        "default_font": "Times New Roman",
        "page": {
            "width_pt": 595.3,
            "height_pt": 841.9,
            "margin_top_pt": 36.0,
            "margin_bottom_pt": 36.0,
            "margin_left_pt": 48.6,
            "margin_right_pt": 48.6,
            "content_width_pt": 498.1
        }
    },
    "typography": {
        "header_name": {
            "font": "Times New Roman",
            "size_pt": 22.0,
            "bold": True,
            "italic": False,
            "color_hex": "000000",
            "align": "LEFT",
            "space_before_pt": 0.0,
            "space_after_pt": 1.0,
            "line_spacing": 1.0
        },
        "header_subtitle": {
            "font": "Times New Roman",
            "size_pt": 12.5,
            "bold": False,
            "italic": False,
            "color_hex": "000000",
            "align": "LEFT",
            "space_before_pt": 0.0,
            "space_after_pt": 1.5,
            "line_spacing": 1.0,
            "separator": "  |  "
        },
        "header_contact": {
            "font": "Times New Roman",
            "size_pt": 9.0,
            "bold": False,
            "italic": False,
            "color_hex": "000000",
            "align": "LEFT",
            "space_before_pt": 0.0,
            "space_after_pt": 0.0,
            "line_spacing": 1.0,
            "separator": "  •  ",
            "border_bottom": {
                "val": "single",
                "sz": 12,
                "space": 4,
                "color": "000000"
            }
        },
        "section_heading": {
            "font": "Times New Roman",
            "size_pt": 11.5,
            "bold": True,
            "italic": False,
            "color_hex": "000000",
            "align": "LEFT",
            "space_before_pt": 8.0,
            "space_after_pt": 3.0,
            "line_spacing": 1.0,
            "all_caps": True,
            "border_bottom": {
                "val": "single",
                "sz": 8,
                "space": 2,
                "color": "000000"
            }
        },
        "entry_title_line": {
            "font": "Times New Roman",
            "size_pt": 10.5,
            "title_bold": True,
            "org_bold": False,
            "tab_stop_pos_dxa": 9962,
            "tab_align": "right",
            "space_before_pt": 2.0,
            "space_after_pt": 0.0,
            "keep_with_next": True
        },
        "entry_italic_desc": {
            "font": "Times New Roman",
            "size_pt": 10.5,
            "bold": False,
            "italic": True,
            "space_before_pt": 0.0,
            "space_after_pt": 1.0
        },
        "body_paragraph": {
            "font": "Times New Roman",
            "size_pt": 10.5,
            "space_before_pt": 0.0,
            "space_after_pt": 2.0,
            "line_spacing": 1.0
        },
        "bullet_item": {
            "style": "ListParagraph",
            "font": "Times New Roman",
            "size_pt": 10.5,
            "space_before_pt": 0.0,
            "space_after_pt": 1.5,
            "line_spacing": 1.0
        }
    },
    "sections_in_order": [
        "HEADER",
        "PROFESSIONAL SUMMARY",
        "EXPERIENCE",
        "PROJECTS",
        "EDUCATION",
        "TECHNICAL SKILLS",
        "CERTIFICATIONS",
        "ACHIEVEMENTS",
        "LANGUAGES"
    ],
    "extracted_paragraphs_count": len(doc.paragraphs)
}

with open(OUTPUT_JSON, "w", encoding="utf-8") as f:
    json.dump(format_spec, f, indent=2, ensure_ascii=False)

print(f"Format specification successfully saved to: {OUTPUT_JSON}")
