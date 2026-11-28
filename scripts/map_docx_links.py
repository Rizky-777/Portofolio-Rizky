import docx
import os

def inspect_docx(filename):
    doc = docx.Document(filename)
    print(f"=== {filename} ===")
    for p in doc.paragraphs:
        # Check text
        for run in p.runs:
            pass
        # inspect xml for w:hyperlink
        xml = p._p.xml
        if 'drive.google.com' in xml:
            # extract text and target
            print("P text:", p.text)
            # find r:id
            import xml.etree.ElementTree as ET
            tree = ET.fromstring(xml)
            for elem in tree.iter():
                if elem.tag.endswith('hyperlink'):
                    r_id = elem.attrib.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id')
                    if r_id and r_id in doc.part.rels:
                        target = doc.part.rels[r_id].target_ref
                        text = "".join(elem.itertext())
                        print(f"   Anchor: '{text}' -> URL: {target}")

for f in ["doc Rizky/CV Rizky Maulana Harahap ATS.docx", "doc Rizky/CV Rizky Maulana Harahap ATS AI Engginer.docx", "doc Rizky/CV Rizky Maulana Harahap sistem informasi.docx"]:
    if os.path.exists(f):
        inspect_docx(f)
