import os
import glob

# Certificates to keep (Rizky's active certificates)
keep_certs = {
    'brighton-internship.jpg',
    'cert-tau-automation.jpg',
    'cert-samsung-ai.webp',
    'cert-dicoding-pijak-grad.webp',
    'aws-educate-generative-ai.webp',
    'cert-isc2-cybersecurity.webp',
    'cert-ibm-skillsbuild.webp',
    'cert-orbit-digital-transformation.webp',
    'cert-dicoding-membangun-sistem-ml.webp',
    'cert-dicoding-git.webp',
    'cert-dicoding-python.webp',
    'cert-dicoding-ml-pemula.webp',
    'cert-dicoding-belajar-dasar-ai.webp',
    'cert-dicoding-deep-learning.webp',
    'cert-dicoding-logic-101.webp',
    'cert-dicoding-software-dev-starter.webp'
}

for f in glob.glob('client/public/certificates/*.*'):
    base = os.path.basename(f)
    if base not in keep_certs:
        os.remove(f)
        print(f"Removed unused certificate: {base}")

# Documentation to keep (Rizky's active documentation)
keep_doc = {
    'evidence-brighton-cert.jpg',
    'evidence-brighton-evaluation.png',
    'evidence-brighton-logo.jpg',
    'evidence-brighton-rekomendasi.png',
    'evidence-confusion-matrix.png',
    'evidence-grafana-telemetry.png',
    'evidence-hgm-geofence.png',
    'evidence-hgm-portal.png',
    'evidence-hgm-sidang.png',
    'evidence-mlflow-dashboard.png',
    'evidence-orbit-academy.png',
    'evidence-perpustakaan.webp',
    'evidence-pijak-grad.png',
    'evidence-presensi.webp',
    'evidence-roc-curve.png',
    'evidence-samsung-campus.png',
    'evidence-tau-mocha.jpg',
    'evidence-unsil-dbs.png'
}

for f in glob.glob('client/public/documentation/*.*'):
    base = os.path.basename(f)
    if base not in keep_doc:
        os.remove(f)
        print(f"Removed unused documentation: {base}")

# Remove creator legacy images
for f in glob.glob('client/public/creator/*.webp'):
    os.remove(f)
    print(f"Removed unused creator image: {os.path.basename(f)}")

# Remove unused root webp from old template
legacy_root = [
    'air-quality-intelligence.webp',
    'cv-putra-ar.png',
    'cv-putra-ar.webp',
    'food-price-intelligence.webp',
    'loka-travel-recommender.webp',
    'pulseai-digital-wellness.webp',
    'wisata-jelajah-indonesia.webp',
    'dashboard-detail-prodi.webp',
    'dashboard-kapasitas-akademik.webp',
    'dashboard-tren-longitudinal.webp',
    'geobooster.webp',
    'idx-market-dashboard.webp',
    'polastok-web.webp'
]

for r in legacy_root:
    p = os.path.join('client/public', r)
    if os.path.exists(p):
        os.remove(p)
        print(f"Removed legacy root file: {r}")

print("Clean-up complete!")
