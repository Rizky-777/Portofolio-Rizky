import docx
import xml.etree.ElementTree as ET

doc = docx.Document('client/public/Fauzi_Noorsyabani_CV.docx')

for idx in [6, 8]:
    p = doc.paragraphs[idx]
    print(f"P{idx} full XML:")
    print(ET.tostring(p._p, encoding='utf-8').decode('utf-8'))
