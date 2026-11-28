import fs from 'fs';
import path from 'path';

const publicDir = path.resolve('client/public');
const filesToCheck = [
  'client/src/data/portfolio.ts',
  'client/src/data/creator.ts',
  'client/src/data/documentation.ts',
  'client/src/components/CertificateCoverflow.tsx',
  'client/src/pages/Home.tsx',
  'client/src/pages/Creator.tsx',
  'client/src/pages/CreatorDetail.tsx'
];

let missingAssets = [];
let allAssetMatches = new Set();
let allExternalUrls = new Set();

filesToCheck.forEach(f => {
  if (!fs.existsSync(f)) return;
  const content = fs.readFileSync(f, 'utf8');
  
  // Local assets
  const assetRegex = /['"](\/(?:certificates|documentation|assets)?\/?[a-zA-Z0-9_\-\.]+\.(?:png|jpg|jpeg|webp|svg|pdf))['"]/g;
  let match;
  while ((match = assetRegex.exec(content)) !== null) {
    const relPath = match[1];
    allAssetMatches.add(relPath);
    const fullPath = path.join(publicDir, relPath);
    if (!fs.existsSync(fullPath)) {
      missingAssets.push({ file: f, asset: relPath });
    }
  }

  // External URLs
  const urlRegex = /https?:\/\/[^\s'"<>`]+/g;
  let urlMatch;
  while ((urlMatch = urlRegex.exec(content)) !== null) {
    allExternalUrls.add(urlMatch[0]);
  }
});

console.log('--- ASSET AUDIT REPORT ---');
console.log('Total unique local assets referenced:', allAssetMatches.size);
if (missingAssets.length > 0) {
  console.log('WARNING: Missing local assets:', missingAssets);
} else {
  console.log('SUCCESS: All referenced local assets exist in client/public/! (0 missing)');
}

console.log('\n--- EXTERNAL URL AUDIT REPORT ---');
console.log('Total unique external URLs referenced:', allExternalUrls.size);
console.log(Array.from(allExternalUrls).sort().join('\n'));
