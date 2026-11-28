import pdfplumber
import json

with pdfplumber.open('client/public/Fauzi_Noorsyabani_CV.pdf') as pdf:
    for page_idx, page in enumerate(pdf.pages):
        print(f"\n==================== PAGE {page_idx + 1} TEXT BLOCKS ====================")
        # Extract lines of text with font properties
        text_layout = page.extract_text(layout=False)
        lines = text_layout.split('\n')
        for l in lines[:35]:
            if l.strip():
                print("  ", l.strip())
