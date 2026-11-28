import fs from 'fs';
import path from 'path';

const homePath = path.resolve('client/src/pages/Home.tsx');
const content = fs.readFileSync(homePath, 'utf-8');

const urlRegex = /https?:\/\/[^\s"'`<>]+/g;
const imageRegex = /["'](\/(?:certificates|documentation|creator|assets)?[^"']+\.(?:webp|jpg|jpeg|png|svg|pdf))["']/g;

console.log('=== HOME.TSX URLS ===');
let match;
while ((match = urlRegex.exec(content)) !== null) {
  console.log(match[0]);
}

console.log('\n=== HOME.TSX IMAGES ===');
while ((match = imageRegex.exec(content)) !== null) {
  const p = path.resolve('client/public', match[1].startsWith('/') ? match[1].slice(1) : match[1]);
  console.log(`${match[1]} -> Exists: ${fs.existsSync(p)}`);
}
