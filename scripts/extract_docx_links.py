import docx
import glob
import os

docx_files = glob.glob("doc Rizky/*.docx")

for d in docx_files:
    try:
        doc = docx.Document(d)
        print(f"\n==================== {os.path.basename(d)} ====================")
        # Check paragraphs
        for p in doc.paragraphs:
            if 'drive.google.com' in p.text:
                print("TEXT:", p.text.strip())
        # Check hyperlinks in docx XML
        for rel in doc.part.rels.values():
            if "hyperlink" in rel.reltype and "drive.google.com" in rel.target_ref:
                print("LINK:", rel.target_ref)
    except Exception as e:
        print(f"Error {d}: {e}")
