import os
import re
import json

def audit():
    pattern = re.compile(r'["\'](/[^"\']+\.(?:png|jpg|jpeg|webp|svg))["\']')
    found_assets = {}

    for root, dirs, files in os.walk('client/src'):
        for file in files:
            if file.endswith(('.ts', '.tsx')):
                filepath = os.path.join(root, file)
                with open(filepath, 'r', encoding='utf-8') as f:
                    content = f.read()
                    matches = pattern.findall(content)
                    for m in matches:
                        if m not in found_assets:
                            found_assets[m] = []
                        found_assets[m].append(f"{file}")

    print(f"Total unique referenced image assets: {len(found_assets)}")
    for asset, refs in sorted(found_assets.items()):
        full_path = os.path.join('client/public', asset.lstrip('/'))
        exists = os.path.exists(full_path)
        size = os.path.getsize(full_path) if exists else 0
        print(f"[{'EXISTS' if exists else 'MISSING'}] {asset} ({size} bytes) -> referenced in: {', '.join(set(refs))}")

if __name__ == '__main__':
    audit()
