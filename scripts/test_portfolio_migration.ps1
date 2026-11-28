# =============================================================================
# Automated Portfolio Migration QA and Zero-Leak Audit
# Rizky Maulana Harahap — Signal Ledger Architecture
# =============================================================================

$ErrorActionPreference = "Stop"
$root = Resolve-Path (Join-Path $PSScriptRoot "..")
Set-Location $root

Write-Host "=================================================================" -ForegroundColor Cyan
Write-Host "RUNNING PORTFOLIO MIGRATION QA AND ZERO-LEAK AUDIT" -ForegroundColor Cyan
Write-Host "Project Root: $root" -ForegroundColor Gray
Write-Host "=================================================================" -ForegroundColor Cyan

$passed = 0
$failed = 0

function Assert-Test([string]$name, [bool]$condition, [string]$detail = "") {
    if ($condition) {
        Write-Host " [PASS] $name" -ForegroundColor Green
        $global:passed++
    } else {
        Write-Host " [FAIL] $name - $detail" -ForegroundColor Red
        $global:failed++
    }
}

# 1. Audit Prohibited Leak Strings in client/src, server, and client/index.html
Write-Host "`n--- Phase 1: Prohibited Leak Strings Audit ---" -ForegroundColor Yellow

$auditFiles = Get-ChildItem -Path "client/src", "server" -Recurse -File
$auditFiles += Get-Item "client/index.html"

# Test 1.1: 0 occurrences of Fauzi / fauzinoorsyabani
$fauziMatches = $auditFiles | Select-String -Pattern "fauzi|fnoorsyabani|fauzinoorsyabani"
Assert-Test "Zero 'Fauzi' references in codebase" ($fauziMatches.Count -eq 0) "Found $($fauziMatches.Count) occurrences"

# Test 1.2: 0 occurrences of FN monogram
$fnMatches = $auditFiles | Select-String -Pattern "\bFN\b" -CaseSensitive
Assert-Test "Zero 'FN' monograms in codebase" ($fnMatches.Count -eq 0) "Found $($fnMatches.Count) occurrences"

# Test 1.3: 0 occurrences of old email ID 227006041
$oldEmailMatches = $auditFiles | Select-String -Pattern "227006041"
Assert-Test "Zero old student ID (227006041) references" ($oldEmailMatches.Count -eq 0) "Found $($oldEmailMatches.Count) occurrences"

# Test 1.4: 0 occurrences of Apple word
$appleMatches = $auditFiles | Select-String -Pattern "\bapple\b"
Assert-Test "Zero 'Apple' references in codebase" ($appleMatches.Count -eq 0) "Found $($appleMatches.Count) occurrences"

# Test 1.5: 0 occurrences of IoT word
$iotMatches = $auditFiles | Select-String -Pattern "\biot\b"
Assert-Test "Zero 'IoT' references in codebase" ($iotMatches.Count -eq 0) "Found $($iotMatches.Count) occurrences"

# Test 1.6: 0 occurrences of old/generic Drive folders
$driveOldMatches = $auditFiles | Select-String -Pattern "1Pb5FXg3xQDV6BdOLmOLV5B-sKIqR6W_v|170a4yW8Kk51E_w-5Nf_hXq3eTq71rD2f"
Assert-Test "Zero old/generic Drive folders in codebase" ($driveOldMatches.Count -eq 0) "Found $($driveOldMatches.Count) occurrences"

# Test 1.7: 0 occurrences of JITER or Gunadarma
$jiterMatches = $auditFiles | Select-String -Pattern "JITER|Gunadarma"
Assert-Test "Zero JITER / Gunadarma references in codebase" ($jiterMatches.Count -eq 0) "Found $($jiterMatches.Count) occurrences"

# 2. Audit Physical Asset Existence
Write-Host "`n--- Phase 2: Physical Assets Audit ---" -ForegroundColor Yellow

$requiredAssets = @(
    "client/public/CV_Rizky_Maulana_Harahap_Terbaru.pdf",
    "client/public/logo-thumb.webp",
    "client/public/certificates/brighton-internship.jpg",
    "client/public/certificates/cert-isc2-cybersecurity.webp",
    "client/public/certificates/cert-orbit-digital-transformation.webp",
    "client/public/documentation/evidence-brighton-logo.jpg",
    "client/public/documentation/evidence-perpustakaan.webp",
    "client/public/documentation/evidence-presensi.webp",
    "client/public/rizky-journal.webp",
    "client/public/rizky-hero.webp",
    "client/public/rizky-about.webp",
    "vercel.json",
    "wasmer.toml"
)

foreach ($asset in $requiredAssets) {
    $exists = Test-Path $asset
    Assert-Test "Physical file exists: $asset" $exists "File not found at $asset"
}

# 3. Audit Personal Data Integrity in portfolio.ts
Write-Host "`n--- Phase 3: Personal Data Integrity Audit ---" -ForegroundColor Yellow

$portfolioContent = Get-Content "client/src/data/portfolio.ts" -Raw

$hasRizkyName = $portfolioContent -match "Rizky Maulana Harahap"
Assert-Test "Portfolio contains 'Rizky Maulana Harahap'" $hasRizkyName

$hasCorrectEmail = $portfolioContent -match "227007098@student\.unsil\.ac\.id"
Assert-Test "Portfolio contains correct email '227007098@student.unsil.ac.id'" $hasCorrectEmail

$hasCorrectPhone = $portfolioContent -match "895-1985-1142"
Assert-Test "Portfolio contains WhatsApp phone '+62 895-1985-1142'" $hasCorrectPhone

$hasBrightonScore = $portfolioContent -match "97\.86"
Assert-Test "Portfolio contains Brighton Evaluation '97.86'" $hasBrightonScore

$hasHgmScore = $portfolioContent -match "98\.5"
Assert-Test "Portfolio contains PT Humala Giat Mandiri Evaluation '98.5'" $hasHgmScore

$hasMl = $portfolioContent -match "Machine Learning"
Assert-Test "Portfolio features 'Machine Learning' core track" $hasMl

$hasResumePath = $portfolioContent -match "/CV_Rizky_Maulana_Harahap_Terbaru\.pdf"
Assert-Test "Resume link targets '/CV_Rizky_Maulana_Harahap_Terbaru.pdf'" $hasResumePath

# 4. Summary & Exit Code
Write-Host "`n=================================================================" -ForegroundColor Cyan
Write-Host "AUDIT SUMMARY: $passed PASSED, $failed FAILED" -ForegroundColor $(if ($failed -eq 0) { "Green" } else { "Red" })
Write-Host "=================================================================" -ForegroundColor Cyan

if ($failed -gt 0) {
    exit 1
} else {
    Write-Host " All migration checks passed with 100% precision!`n" -ForegroundColor Green
    exit 0
}
