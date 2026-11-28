import os
from PIL import Image

certs_dir = "client/public/certificates"
files = [f for f in os.listdir(certs_dir) if f.endswith(('.webp', '.jpg', '.png'))]

print(f"Total cert files: {len(files)}")
for f in sorted(files):
    p = os.path.join(certs_dir, f)
    size = os.path.getsize(p)
    print(f"  {f} ({size} bytes)")
