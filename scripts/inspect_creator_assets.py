import re

with open('client/src/data/creator.ts', 'r', encoding='utf-8') as f:
    text = f.read()

urls = sorted(list(set(re.findall(r'https?://[^\s"\'`,]+', text))))
imgs = sorted(list(set(re.findall(r'"(/[^"\'\s]+\.(?:webp|png|jpg|jpeg|svg|pdf))"', text))))

print("=== URLS IN CREATOR.TS ===")
for u in urls:
    print(u)

print("\n=== IMGS IN CREATOR.TS ===")
for i in imgs:
    print(i)
