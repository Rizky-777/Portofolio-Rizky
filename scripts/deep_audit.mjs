import fs from 'fs';
import path from 'path';

// Load portfolio.ts, creator.ts, documentation.ts
const portfolioPath = path.resolve('client/src/data/portfolio.ts');
const creatorPath = path.resolve('client/src/data/creator.ts');
const docPath = path.resolve('client/src/data/documentation.ts');
const awardsPath = path.resolve('client/src/components/AwardsGrid.tsx');

const filesToScan = [portfolioPath, creatorPath, docPath, awardsPath];

const urlRegex = /https?:\/\/[^\s"'`<>]+/g;
const imageRegex = /["'](\/(?:certificates|documentation|creator|assets)?[^"']+\.(?:webp|jpg|jpeg|png|svg|pdf))["']/g;

console.log('================ AUDIT LINKS & IMAGES ================');

const allUrls = new Set();
const allImages = new Set();

for (const f of filesToScan) {
  const content = fs.readFileSync(f, 'utf-8');
  let match;
  while ((match = urlRegex.exec(content)) !== null) {
    allUrls.add({ file: path.basename(f), url: match[0] });
  }
  while ((match = imageRegex.exec(content)) !== null) {
    allImages.add({ file: path.basename(f), image: match[1] });
  }
}

console.log('\n--- ALL FOUND URLS ---');
for (const item of allUrls) {
  console.log(`[${item.file}] ${item.url}`);
}

console.log('\n--- ALL FOUND IMAGE PATHS (Check Physical Existence) ---');
for (const item of allImages) {
  const publicPath = path.resolve('client/public', item.image.startsWith('/') ? item.image.slice(1) : item.image);
  const exists = fs.existsSync(publicPath);
  console.log(`[${item.file}] ${item.image} -> Exists: ${exists} (${publicPath})`);
}
