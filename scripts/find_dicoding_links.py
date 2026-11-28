import os
import glob
import re

for root, dirs, files in os.walk("doc Rizky"):
    for file in files:
        if file.endswith(('.pdf', '.docx', '.txt', '.html', '.md')):
            p = os.path.join(root, file)
            try:
                with open(p, 'rb') as f:
                    content = f.read().decode('latin1', errors='ignore')
                    found_dicoding = re.findall(r'https?://[^\s<>"\')]*dicoding[^\s<>"\')]*', content)
                    if found_dicoding:
                        print(f"File {p}: {set(found_dicoding)}")
            except Exception as e:
                pass
