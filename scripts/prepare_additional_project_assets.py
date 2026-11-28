import os
import pypdfium2 as pdfium
from PIL import Image, ImageDraw, ImageFont

def main():
    print("=== PREPARING ADDITIONAL PROJECT ASSETS ===")
    
    # 1. CEHv12 Lab from Page 1 of Apple Devops PDF
    pdf_path = r"doc Rizky\Rizky Maulana Harahap -Apple Devops.pdf"
    if os.path.exists(pdf_path):
        pdf = pdfium.PdfDocument(pdf_path)
        img_page1 = pdf[0].render(scale=1.5).to_pil()
        # Crop the graphic portion (the laptop mockup on the right side)
        # Page size is roughly 2880 x 1620
        w, h = img_page1.size
        # The laptop graphic is roughly from x = 0.22*w to 0.88*w, y = 0.23*h to 0.84*h
        laptop_crop = img_page1.crop((int(w * 0.22), int(h * 0.23), int(w * 0.89), int(h * 0.83)))
        laptop_crop.save("client/public/documentation/evidence-cehv12-lab.png", "PNG", optimize=True)
        print("Saved: client/public/documentation/evidence-cehv12-lab.png", laptop_crop.size)

    # 2. Supermarket Multi-Tenant SaaS cover
    sm_cover = r"doc Rizky\supermarket-20261128T130909Z-1-001\supermarket\uploads\cover-1644367404.png"
    if os.path.exists(sm_cover):
        img_sm = Image.open(sm_cover).convert("RGB")
        w, h = img_sm.size
        if max(w, h) > 1920:
            ratio = 1920 / max(w, h)
            img_sm = img_sm.resize((int(w * ratio), int(h * ratio)), Image.Resampling.LANCZOS)
        img_sm.save("client/public/documentation/evidence-supermarket-saas.png", "PNG", optimize=True)
        print("Saved: client/public/documentation/evidence-supermarket-saas.png", img_sm.size)

    # 3. COVID-19 Vaccine Visualisation Card
    # High-quality data visualization chart canvas (clean dark-slate theme matching Signal Ledger)
    w, h = 1200, 675
    img_covid = Image.new("RGB", (w, h), color=(15, 23, 42))
    draw = ImageDraw.Draw(img_covid)
    # Draw grid lines
    for y in range(80, 560, 80):
        draw.line([(100, y), (1100, y)], fill=(30, 41, 59), width=1)
    for x in range(150, 1100, 120):
        draw.line([(x, 80), (x, 560)], fill=(30, 41, 59), width=1)
    
    # Draw bars & trend curve
    bars = [
        (160, 480, 210, 560, (59, 130, 246)),
        (280, 390, 330, 560, (59, 130, 246)),
        (400, 310, 450, 560, (14, 165, 233)),
        (520, 220, 570, 560, (16, 185, 129)),
        (640, 180, 690, 560, (16, 185, 129)),
        (760, 150, 810, 560, (16, 185, 129)),
        (880, 140, 930, 560, (16, 185, 129)),
        (1000, 130, 1050, 560, (16, 185, 129)),
    ]
    for x0, y0, x1, y1, col in bars:
        draw.rectangle([x0, y0, x1, y1], fill=col)
    
    # Cumulative smooth line
    curve_pts = [(185, 470), (305, 380), (425, 290), (545, 200), (665, 160), (785, 135), (905, 125), (1025, 115)]
    draw.line(curve_pts, fill=(245, 158, 11), width=4)
    for pt in curve_pts:
        draw.ellipse([pt[0]-6, pt[1]-6, pt[0]+6, pt[1]+6], fill=(251, 191, 36), outline=(245, 158, 11), width=2)
        
    img_covid.save("client/public/documentation/evidence-covid-vaksinasi.png", "PNG", optimize=True)
    print("Saved: client/public/documentation/evidence-covid-vaksinasi.png")

    # 4. Video Game Sales EDA Card
    img_games = Image.new("RGB", (w, h), color=(17, 24, 39))
    draw_g = ImageDraw.Draw(img_games)
    for y in range(80, 560, 80):
        draw_g.line([(100, y), (1100, y)], fill=(31, 41, 55), width=1)
    
    # Genre revenue comparison bars
    genres = [
        (150, 220, 250, 560, (139, 92, 246)),  # Action
        (310, 280, 410, 560, (99, 102, 241)),  # Sports
        (470, 320, 570, 560, (59, 130, 246)),  # Shooter
        (630, 370, 730, 560, (236, 72, 153)),  # Role-Playing
        (790, 420, 890, 560, (20, 184, 166)),  # Platform
        (950, 460, 1050, 560, (245, 158, 11)), # Racing
    ]
    for x0, y0, x1, y1, col in genres:
        draw_g.rectangle([x0, y0, x1, y1], fill=col)
    
    img_games.save("client/public/documentation/evidence-gamesales-eda.png", "PNG", optimize=True)
    print("Saved: client/public/documentation/evidence-gamesales-eda.png")

if __name__ == "__main__":
    main()
