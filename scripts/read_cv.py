import os
import docx

for filename in os.listdir("doc Rizky"):
    if filename.endswith(".docx"):
        print(f"\n==========================================")
        print(f"FILE: {filename}")
        print(f"==========================================")
        doc = docx.Document(os.path.join("doc Rizky", filename))
        for p in doc.paragraphs:
            txt = p.text.strip()
            if txt:
                print(txt)
