import os
import glob
import re

# Find all references in client/src
src_files = glob.glob('client/src/**/*', recursive=True)
all_code = ""
for f in src_files:
    if os.path.isfile(f) and f.endswith(('.ts', '.tsx', '.html', '.css', '.json')):
        with open(f, 'r', encoding='utf-8', errors='ignore') as fp:
            all_code += fp.read() + "\n"

# Check all certificates in client/public/certificates
cert_files = os.listdir('client/public/certificates')
print("=== CERTIFICATES AUDIT ===")
for c in sorted(cert_files):
    if os.path.isfile(os.path.join('client/public/certificates', c)):
        ref_count = len(re.findall(re.escape(c), all_code))
        is_referenced = ref_count > 0
        print(f"File: {c:40} | Referenced: {is_referenced} ({ref_count}x)")
