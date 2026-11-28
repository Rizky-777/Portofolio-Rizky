import urllib.request

css_url = 'https://www.fauzinoorsyabani.web.id/assets/index-CaigRahO.css'
req_css = urllib.request.Request(css_url, headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req_css) as resp:
    css = resp.read().decode('utf-8')
    print('Fauzi CSS length:', len(css))
    # Look for html, body, zoom, font-size, container
    for term in ['html{', 'body{', 'max-w-', 'hero-stage', 'hero-portrait']:
        pos = css.find(term)
        if pos != -1:
            print(f'Snippet of "{term}":', css[pos:pos+200])
