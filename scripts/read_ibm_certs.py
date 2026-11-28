import glob
import pypdf

for p in glob.glob("doc Rizky/dicoding ibm/*.pdf"):
    try:
        reader = pypdf.PdfReader(p)
        text = "\n".join([page.extract_text() or '' for page in reader.pages])
        print(f"=== {p} ===")
        lines = [line.strip() for line in text.split("\n") if line.strip()]
        for l in lines[:8]:
            print("  ", l)
    except Exception as e:
        print(f"Error {p}: {e}")
