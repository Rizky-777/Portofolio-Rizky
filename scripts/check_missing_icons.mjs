import fs from 'fs';
import { techStackCategories } from '../client/src/data/portfolio.ts';
import { getTechSvg } from '../client/src/components/TechIcon.tsx';

let total = 0;
let missing = [];

techStackCategories.forEach(cat => {
  cat.skills.forEach(skill => {
    total++;
    const icon = getTechSvg(skill);
    if (!icon) {
      missing.push({ category: cat.title, skill });
    }
  });
});

console.log(`Total skills: ${total}`);
console.log(`Missing icons: ${missing.length}`);
console.log('Breakdown by category:');
const byCat = {};
missing.forEach(m => {
  byCat[m.category] = byCat[m.category] || [];
  byCat[m.category].push(m.skill);
});
console.log(JSON.stringify(byCat, null, 2));
