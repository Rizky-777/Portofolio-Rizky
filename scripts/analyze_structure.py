import json

with open('scripts/fauzi_cv_format_spec.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

for p in data['paragraphs']:
    if p.get('is_blank'):
        continue
    if p.get('has_border'):
        sz = p['runs'][0]['font_size_pt'] if p['runs'] else 'N/A'
        print(f"Heading P{p['index']:02d}: '{p['text']}' [size={sz}pt]")
