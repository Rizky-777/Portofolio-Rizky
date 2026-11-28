import re
import os
import glob

def check_pdf(path):
    with open(path, 'rb') as f:
        content = f.read().decode('latin1', errors='ignore')
        # find title or text
        strings = re.findall(r'\(([^\(\)]{4,80})\)', content)
        clean = [s for s in strings if not re.match(r'^[A-Z0-9\+\/]+$', s) and any(c.isalpha() for c in s)]
        print(f"=== {os.path.basename(path)} ===")
        print("  Snippet:", " | ".join(clean[:10]))

for p in glob.glob("doc Rizky/dicoding ibm/*.pdf") + glob.glob("doc Rizky/Sertifikat Orbit/*.pdf"):
    check_pdf(p)
