import docx

def get_context(filename):
    doc = docx.Document(filename)
    print(f"\n==================== {filename} ====================")
    for i, p in enumerate(doc.paragraphs):
        if 'drive.google.com' in p.text or 'drive.google.com' in p._p.xml:
            # print preceding paragraphs
            start = max(0, i - 4)
            print("--- CONTEXT ---")
            for j in range(start, i + 1):
                if doc.paragraphs[j].text.strip():
                    print(f"[{j}] {doc.paragraphs[j].text.strip()}")

get_context("doc Rizky/CV Rizky Maulana Harahap ATS AI Engginer.docx")
get_context("doc Rizky/CV Rizky Maulana Harahap sistem informasi.docx")
get_context("doc Rizky/CV Rizky Maulana Harahap ATS Apple Academy.docx")
