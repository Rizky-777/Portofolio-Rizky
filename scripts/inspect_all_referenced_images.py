import re
import os
from PIL import Image

def get_images_from_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        text = f.read()
    matches = re.findall(r'"(/[a-zA-Z0-9_\-\./]+\.(?:png|jpg|webp|jpeg))"', text)
    return sorted(list(set(matches)))

doc_imgs = get_images_from_file('client/src/data/documentation.ts')
port_imgs = get_images_from_file('client/src/data/portfolio.ts')

print('=== IMAGES IN documentation.ts ===')
for img in doc_imgs:
    full = os.path.join('client/public', img.lstrip('/'))
    if os.path.exists(full):
        im = Image.open(full)
        print(f'{img:55} size={im.size}')
    else:
        print(f'{img:55} MISSING')

print('\n=== IMAGES IN portfolio.ts ===')
for img in port_imgs:
    full = os.path.join('client/public', img.lstrip('/'))
    if os.path.exists(full):
        im = Image.open(full)
        print(f'{img:55} size={im.size}')
    else:
        print(f'{img:55} MISSING')
