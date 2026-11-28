import glob, docx, pypdf

cv_files = glob.glob('doc Rizky/*.*')

skills_set = set()

for f in cv_files:
    text = ""
    if f.endswith('.docx'):
        try:
            d = docx.Document(f)
            text = "\n".join(p.text for p in d.paragraphs)
        except:
            pass
    elif f.endswith('.pdf'):
        try:
            reader = pypdf.PdfReader(f)
            text = "\n".join(p.extract_text() for p in reader.pages)
        except:
            pass
    
    # Extract hard skill lines
    for line in text.split('\n'):
        line_clean = line.strip()
        if any(h in line_clean.lower() for h in ['hard skill', 'technical skill', 'keahlian teknis']):
            skills_set.add(line_clean)

for s in sorted(skills_set):
    print("SKILL LINE:", s)
