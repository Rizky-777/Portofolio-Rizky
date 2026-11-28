import os, re

with open('client/src/data/portfolio.ts', 'r', encoding='utf-8') as f:
    text = f.read()

start = text.find('export const otherProjects')
end = text.find('export const experience')
block = text[start:end]

projects = block.split('  {\n    title: ')
all_ok = True
for idx, p in enumerate(projects[1:], 1):
    title = p.split('\n')[0].strip('",')
    art_m = re.search(r'art:\s*"([^"]+)"', p)
    art = art_m.group(1) if art_m else 'MISSING'
    exists = os.path.exists(os.path.join('client/public', art.lstrip('/'))) if art != 'MISSING' else False
    if not exists:
        all_ok = False
    print(f"{idx:02d}. {title[:45]} | art: {art} | exists: {exists}")

print("\nALL ARTS EXIST:", all_ok)
