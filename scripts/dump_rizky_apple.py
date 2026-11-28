import docx
import json

doc = docx.Document('doc Rizky/CV Rizky Maulana Harahap ATS Apple Academy.docx')
lines = [p.text.strip() for p in doc.paragraphs if p.text.strip()]

with open('scripts/rizky_apple_academy_text.json', 'w', encoding='utf-8') as f:
    json.dump(lines, f, indent=2, ensure_ascii=False)

print(f"Dumped {len(lines)} non-empty lines from Rizky Apple Academy docx")
