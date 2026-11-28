<#
.SYNOPSIS
    Skrip Pengujian Validasi Format CV (Berdasarkan Template Fauzi Noorsyabani)
    dan Verifikasi Data CV Rizky Maulana Harahap (Apple Academy Developer 2027).

.PARAMETER TargetPath
    Path file .docx yang ingin diuji.
    Default: 'client/public/Fauzi_Noorsyabani_CV.docx' atau 'client/public/CV_Rizky_Maulana_Harahap_Apple_Academy.docx'

.PARAMETER Mode
    'VerifyTemplate' : Menguji format pemahaman dari template Fauzi
    'VerifyRizkyCV'  : Menguji format dan kelengkapan data Apple Academy Rizky
#>

param (
    [string]$TargetPath = "client/public/Fauzi_Noorsyabani_CV.docx",
    [ValidateSet("VerifyTemplate", "VerifyRizkyCV")]
    [string]$Mode = "VerifyTemplate"
)

Add-Type -AssemblyName System.IO.Compression.FileSystem

$passCount = 0
$failCount = 0

function Assert-Test {
    param (
        [string]$TestName,
        [bool]$Condition,
        [string]$Detail = ""
    )
    if ($Condition) {
        Write-Host "  [PASS] $TestName" -ForegroundColor Green
        if ($Detail) { Write-Host "         $Detail" -ForegroundColor DarkGray }
        $script:passCount++
    } else {
        Write-Host "  [FAIL] $TestName" -ForegroundColor Red
        if ($Detail) { Write-Host "         $Detail" -ForegroundColor Yellow }
        $script:failCount++
    }
}

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host " PENGUJIAN FORMAT & DATA CV: $Mode" -ForegroundColor Cyan
Write-Host " Target File: $TargetPath" -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Cyan

if (-not (Test-Path $TargetPath)) {
    Write-Host "[ERROR] File tidak ditemukan di $TargetPath" -ForegroundColor Red
    exit 1
}

# 1. Buka dan Parse Dokumen docx via System.IO.Compression
$zip = [System.IO.Compression.ZipFile]::OpenRead((Resolve-Path $TargetPath).Path)
$entry = $zip.GetEntry("word/document.xml")
if ($null -eq $entry) {
    Write-Host "[ERROR] Bukan format DOCX yang valid (word/document.xml tidak ditemukan)" -ForegroundColor Red
    $zip.Dispose()
    exit 1
}

$reader = New-Object System.IO.StreamReader($entry.Open(), [System.Text.Encoding]::UTF8)
$xmlDoc = [xml]$reader.ReadToEnd()
$reader.Close()
$zip.Dispose()

$ns = New-Object System.Xml.XmlNamespaceManager($xmlDoc.NameTable)
$ns.AddNamespace("w", "http://schemas.openxmlformats.org/wordprocessingml/2006/main")

# ========================================================
# UJI 1: GEOMETRI & MARGIN HALAMAN
# ========================================================
Write-Host "`n[1/4] Menguji Geometri Halaman & Margin A4..." -ForegroundColor Yellow
$pgSz = $xmlDoc.SelectSingleNode("//w:sectPr/w:pgSz", $ns)
$pgMar = $xmlDoc.SelectSingleNode("//w:sectPr/w:pgMar", $ns)

$pageW = [int]$pgSz.GetAttribute("w:w")
$pageH = [int]$pgSz.GetAttribute("w:h")
$marTop = [int]$pgMar.GetAttribute("w:top")
$marBottom = [int]$pgMar.GetAttribute("w:bottom")
$marLeft = [int]$pgMar.GetAttribute("w:left")
$marRight = [int]$pgMar.GetAttribute("w:right")

Assert-Test -TestName "Ukuran Kertas A4 (Lebar ~11906 dxa, Tinggi ~16838 dxa)" `
            -Condition ($pageW -ge 11800 -and $pageW -le 12000 -and $pageH -ge 16700 -and $pageH -le 16900) `
            -Detail "Aktual: Lebar=$pageW dxa, Tinggi=$pageH dxa"

Assert-Test -TestName "Margin Atas & Bawah Presisi (28pt - 36pt = 560 - 720 dxa)" `
            -Condition ($marTop -ge 500 -and $marTop -le 750 -and $marBottom -ge 500 -and $marBottom -le 750) `
            -Detail "Aktual: Top=$marTop dxa, Bottom=$marBottom dxa"

Assert-Test -TestName "Margin Kiri & Kanan Presisi (39.5pt - 48.6pt = 790 - 972 dxa)" `
            -Condition ($marLeft -ge 750 -and $marLeft -le 1000 -and $marRight -ge 750 -and $marRight -le 1000) `
            -Detail "Aktual: Left=$marLeft dxa, Right=$marRight dxa"

# ========================================================
# UJI 2: TIPOGRAFI & HEADER UTAMA
# ========================================================
Write-Host "`n[2/4] Menguji Tipografi & Header Utama..." -ForegroundColor Yellow

$allParagraphs = $xmlDoc.SelectNodes("//w:body/w:p", $ns)
$firstP = $allParagraphs[0]
$nameFont = $firstP.SelectSingleNode(".//w:rFonts", $ns)
$nameSz = $firstP.SelectSingleNode(".//w:sz", $ns)
$nameBold = $firstP.SelectSingleNode(".//w:b", $ns)

$fontNameVal = $nameFont.GetAttribute("w:ascii")
$szVal = [int]$nameSz.GetAttribute("w:val")

Assert-Test -TestName "Font Utama Adalah Times New Roman" `
            -Condition ($fontNameVal -eq "Times New Roman") `
            -Detail "Aktual: $fontNameVal"

Assert-Test -TestName "Judul Nama Berukuran Proporsional (16pt - 22pt) & Bold" `
            -Condition ($szVal -ge 32 -and $szVal -le 44 -and $null -ne $nameBold) `
            -Detail "Aktual: sz=$szVal dxa (=$($szVal/2) pt), Bold=$($null -ne $nameBold)"

# Uji Garis Bawah Pemisah Kontak (Contact Bar Bottom Border)
$contactBorder = $xmlDoc.SelectSingleNode("//w:body/w:p[position() <= 4]/w:pPr/w:pBdr/w:bottom", $ns)
Assert-Test -TestName "Garis Border Horizontal Pemisah Kontak Ada" `
            -Condition ($null -ne $contactBorder) `
            -Detail "Border bottom pada baris kontak ditemukan"

# ========================================================
# UJI 3: SECTION HEADINGS & STYLING
# ========================================================
Write-Host "`n[3/4] Menguji Section Headings & Bottom Borders..." -ForegroundColor Yellow

$headingNodes = $xmlDoc.SelectNodes("//w:body/w:p[w:pPr/w:pBdr/w:bottom]", $ns)
Assert-Test -TestName "Ditemukan Section Headings Dengan Garis Bawah" `
            -Condition ($headingNodes.Count -ge 5) `
            -Detail "Ditemukan $($headingNodes.Count) Section Headings dengan bottom border"

# Periksa Tab Stop Right-Aligned untuk Tanggal
$tabStopNodes = $xmlDoc.SelectNodes("//w:body/w:p[w:pPr/w:tabs/w:tab[@w:val='right']]", $ns)
Assert-Test -TestName "Tab Stop Tanggal Rata Kanan (Right Aligned)" `
            -Condition ($tabStopNodes.Count -gt 0) `
            -Detail "Ditemukan $($tabStopNodes.Count) paragraf judul dengan tab stop tanggal"

# ========================================================
# UJI 4: KONTEN & DATA SPESIFIK (SESUAI MODE)
# ========================================================
if ($Mode -eq "VerifyTemplate") {
    Write-Host "`n[4/4] Verifikasi Struktur Template Fauzi..." -ForegroundColor Yellow
    $allText = $xmlDoc.DocumentElement.InnerText
    Assert-Test -TestName "Nama Pemilik Template: FAUZI NOORSYABANI" `
                -Condition ($allText -match "FAUZI NOORSYABANI")
    Assert-Test -TestName "Section 'PROFESSIONAL SUMMARY' Ada" `
                -Condition ($allText -match "PROFESSIONAL SUMMARY")
    Assert-Test -TestName "Section 'EXPERIENCE' Ada" `
                -Condition ($allText -match "EXPERIENCE")
    Assert-Test -TestName "Section 'PROJECTS' Ada" `
                -Condition ($allText -match "PROJECTS")
    Assert-Test -TestName "Section 'EDUCATION' Ada" `
                -Condition ($allText -match "EDUCATION")
    Assert-Test -TestName "Section 'TECHNICAL SKILLS' Ada" `
                -Condition ($allText -match "TECHNICAL SKILLS")
}
elseif ($Mode -eq "VerifyRizkyCV") {
    Write-Host "`n[4/4] Verifikasi Kelengkapan Data Rizky Maulana Harahap (Apple Academy & HGM Logistic)..." -ForegroundColor Yellow
    $allText = $xmlDoc.DocumentElement.InnerText

    Assert-Test -TestName "Nama: RIZKY MAULANA HARAHAP" `
                -Condition ($allText -match "RIZKY MAULANA HARAHAP")

    Assert-Test -TestName "Lokasi & Kontak: Bekasi, Unsil email, Phone, LinkedIn" `
                -Condition ($allText -match "Bekasi" -and $allText -match "student\.unsil" -and $allText -match "linkedin\.com/in/rizky-maulana-harahap")

    Assert-Test -TestName "Pendidikan Univ: Universitas Siliwangi (IPK: 3.74 / 4.00)" `
                -Condition ($allText -match "Universitas Siliwangi" -and $allText -match "3\.74") `
                -Detail "IPK 3.74 terverifikasi"

    Assert-Test -TestName "Pendidikan SMK: SMK Karya Guna Bhakti 1 (Nilai Akhir: 83.21)" `
                -Condition ($allText -match "Karya Guna Bhakti" -and $allText -match "83\.21") `
                -Detail "Nilai SMK 83.21 terverifikasi"

    Assert-Test -TestName "Proyek Unggulan Skripsi S1: PT Humala Giat Mandiri (HGM Logistic & Haversine)" `
                -Condition ($allText -match "Humala Giat Mandiri" -and $allText -match "Haversine" -and $allText -match "Geofencing") `
                -Detail "HGM Logistic & Algoritma Haversine terverifikasi"

    Assert-Test -TestName "Target Fokus: AI Engineer & Software Developer (Tanpa Apple/IoT)" `
                -Condition ($allText -match "AI" -and $allText -match "Software" -and ($allText -notmatch "Apple") -and ($allText -notmatch "IoT")) `
                -Detail "Fokus AI & Software Developer, 0 Apple, 0 IoT terverifikasi"

    Assert-Test -TestName "Periode PT Humala Giat Mandiri: Mei 2026 – Nov 2026 (Tanpa 23)" `
                -Condition ($allText -match "Mei 2026 – Nov 2026" -and ($allText -notmatch "23 Nov")) `
                -Detail "Periode Humala Mei 2026 – Nov 2026 terverifikasi"

    Assert-Test -TestName "Penghargaan Brighton Real Estate (Skor 97.86 & Rekomendasi)" `
                -Condition ($allText -match "Brighton" -and $allText -match "97\.86") `
                -Detail "Brighton Real Estate 97.86 terverifikasi"

    Assert-Test -TestName "Metodologi RAD (Rapid Application Development)" `
                -Condition ($allText -match "Rapid Application Development" -or $allText -match "RAD") `
                -Detail "Metodologi RAD terverifikasi"

    Assert-Test -TestName "Keahlian Keamanan Jaringan & Sysadmin (IDN Networkers)" `
                -Condition ($allText -match "Wireshark" -and $allText -match "Burp Suite" -and $allText -match "Proxmox") `
                -Detail "Tools Sysadmin & Cybersecurity terverifikasi"

    Assert-Test -TestName "Proyek Unggulan 2: PlantCare Mobile App (React Native & Gemini AI)" `
                -Condition ($allText -match "PlantCare" -and $allText -match "React Native")

    Assert-Test -TestName "Proyek Unggulan 3: Autonomous Multi-Agent Deep Research & RAG Analytics" `
                -Condition ($allText -match "Deep Research" -and $allText -match "Qdrant" -and $allText -match "Pinecone") `
                -Detail "Proyek Multi-Agent Deep Research & RAG terverifikasi"

    Assert-Test -TestName "Proyek Unggulan 4: Enterprise AI Office & Business Workflow Automation" `
                -Condition ($allText -match "LlamaParse" -and $allText -match "Google Drive" -and $allText -match "BambooHR") `
                -Detail "Proyek AI Office & Business Automation terverifikasi"

    Assert-Test -TestName "Keahlian AI Business Automation (n8n, OpenClaw, Hermes, Obsidian, Ponytail)" `
                -Condition ($allText -match "n8n" -and $allText -match "OpenClaw" -and $allText -match "Hermes" -and $allText -match "Obsidian" -and $allText -match "Ponytail") `
                -Detail "Keahlian AI Automation & Agentic Tools lengkap terverifikasi"

    Assert-Test -TestName "Keahlian Multi-CLI & Protocol (Claude Code CLI, Aider, OpenHands, Goose, MCP)" `
                -Condition ($allText -match "Claude Code" -and $allText -match "Aider" -and $allText -match "OpenHands" -and $allText -match "Goose" -and $allText -match "MCP") `
                -Detail "Keahlian Multi-CLI Agents & Model Context Protocol terverifikasi"

    Assert-Test -TestName "Keahlian Autonomous Web Automation (Browser-Use, Stagehand, Playwright AI)" `
                -Condition ($allText -match "Browser-Use" -and $allText -match "Stagehand" -and $allText -match "Playwright") `
                -Detail "Keahlian Browser-Use & Stagehand terverifikasi"

    Assert-Test -TestName "Keahlian Reverse Engineering & Mobile Decompilation (JADX & Apktool)" `
                -Condition ($allText -match "Reverse Engineering" -and $allText -match "JADX" -and $allText -match "Apktool") `
                -Detail "Keahlian Reverse Engineering terverifikasi"

    Assert-Test -TestName "Proyek Unggulan 4: Enterprise AI Office & Business Workflow Automation" `
                -Condition ($allText -match "LlamaParse" -and $allText -match "Google Drive" -and $allText -match "BambooHR") `
                -Detail "Proyek AI Office & Business Automation terverifikasi"

    Assert-Test -TestName "Keahlian AI Business Automation (n8n, OpenClaw, Hermes, Obsidian, Ponytail)" `
                -Condition ($allText -match "n8n" -and $allText -match "OpenClaw" -and $allText -match "Hermes" -and $allText -match "Obsidian" -and $allText -match "Ponytail") `
                -Detail "Keahlian AI Automation & Agentic Tools lengkap terverifikasi"

    Assert-Test -TestName "Keahlian Reverse Engineering & Mobile Decompilation (JADX & Apktool)" `
                -Condition ($allText -match "Reverse Engineering" -and $allText -match "JADX" -and $allText -match "Apktool") `
                -Detail "Keahlian Reverse Engineering terverifikasi"

    Assert-Test -TestName "Pengalaman: PT Humala Giat Mandiri, Samsung Innovation Campus & Pijak x IBM" `
                -Condition ($allText -match "Samsung Innovation Campus" -and $allText -match "IBM" -and $allText -match "Humala Giat Mandiri")

    Assert-Test -TestName "Prestasi: Digitalisasi Logistik PT Humala Giat Mandiri & Jurnal JITER" `
                -Condition ($allText -match "Humala Giat Mandiri" -and ($allText -match "JITER" -or $allText -match "Universitas Lampung"))

    Assert-Test -TestName "Keahlian Teknis: Laravel 12, Filament, Algoritma Haversine, React Native, AI/ML" `
                -Condition ($allText -match "Laravel" -and $allText -match "Haversine" -and $allText -match "React Native")

    Assert-Test -TestName "Sertifikasi: Samsung Innovation Campus, AI Engineer IBM, AWS re/Start" `
                -Condition ($allText -match "Samsung Innovation Campus" -and $allText -match "IBM" -and $allText -match "AWS")
}

Write-Host "`n==========================================================" -ForegroundColor Cyan
Write-Host " HASIL AKHIR: $passCount LULUS (PASS), $failCount GAGAL (FAIL)" -ForegroundColor $(if ($failCount -eq 0) { "Green" } else { "Red" })
Write-Host "==========================================================" -ForegroundColor Cyan

if ($failCount -gt 0) {
    exit 1
} else {
    exit 0
}
