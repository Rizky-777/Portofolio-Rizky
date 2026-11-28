import pdfplumber
import json

with pdfplumber.open('client/public/Fauzi_Noorsyabani_CV.pdf') as pdf:
    for i, p in enumerate(pdf.pages):
        print(f"=== PAGE {i+1} ===")
        print(f"Dimensions: {p.width:.1f} x {p.height:.1f} pt")
        print("Rectangles count:", len(p.rects))
        for r in p.rects[:10]:
            print(f"  Rect: x0={r['x0']:.1f}, top={r['top']:.1f}, x1={r['x1']:.1f}, bottom={r['bottom']:.1f}, h={r['height']:.2f}")

        # Check margins by looking at min x0 and max x1 of words
        words = p.extract_words()
        min_x = min(w['x0'] for w in words)
        max_x = max(w['x1'] for w in words)
        min_y = min(w['top'] for w in words)
        max_y = max(w['bottom'] for w in words)
        print(f"Margins approx: left={min_x:.1f} pt, right={p.width - max_x:.1f} pt, top={min_y:.1f} pt, bottom={p.height - max_y:.1f} pt")
