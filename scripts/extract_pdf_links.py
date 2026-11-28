import re
import os
import glob

pdf_files = glob.glob("doc Rizky/*.pdf")

for pdf in pdf_files:
    try:
        with open(pdf, 'rb') as f:
            content = f.read().decode('latin1', errors='ignore')
            urls = re.findall(r'https?://[^\s<>"\')]+', content)
            drive_urls = [u for u in urls if 'drive.google.com' in u or 'dicoding.com' in u or 'credly.com' in u]
            if drive_urls:
                print(f"=== {pdf} ===")
                for u in set(drive_urls):
                    print(f"  {u}")
    except Exception as e:
        print(f"Error {pdf}: {e}")
