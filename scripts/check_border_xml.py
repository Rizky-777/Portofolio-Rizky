import docx
from docx.oxml import OxmlElement
import xml.etree.ElementTree as ET

doc = docx.Document('client/public/Fauzi_Noorsyabani_CV.docx')

for idx in [2, 3, 5]:
    p = doc.paragraphs[idx]
    pBdr = p._p.xpath('./w:pPr/w:pBdr')
    if pBdr:
        print(f"P{idx} border XML:")
        print(ET.tostring(pBdr[0], encoding='utf-8').decode('utf-8'))
