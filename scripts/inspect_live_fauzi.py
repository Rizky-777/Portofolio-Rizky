import urllib.request, re

js_url = 'https://www.fauzinoorsyabani.web.id/assets/index-BAZzu2Ol.js'
req_js = urllib.request.Request(js_url, headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req_js) as resp:
    js = resp.read().decode('utf-8')

for term in ['hero-stage', 'hero-portrait', 'max-w-4xl', 'max-w-']:
    idx = 0
    found = 0
    while found < 5:
        idx = js.find(term, idx)
        if idx == -1:
            break
        print(f'=== Found "{term}" at {idx} ===')
        print(js[max(0, idx-100):min(len(js), idx+300)])
        idx += len(term)
        found += 1
