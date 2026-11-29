import { getTechSvg } from '../client/src/components/TechIcon';
import { techStackCategories } from '../client/src/data/portfolio';

const allSkills: { skill: string; category: string }[] = [];
for (const cat of techStackCategories) {
  for (const skill of cat.skills) {
    allSkills.push({ skill, category: cat.title });
  }
}

console.log('Total skills in portfolio:', allSkills.length);
const missing: { skill: string; category: string }[] = [];
const seen = new Set<string>();
for (const item of allSkills) {
  seen.add(item.skill);
  const svg = getTechSvg(item.skill);
  if (!svg) {
    missing.push(item);
  }
}

console.log('Unique skills:', seen.size);
console.log('Missing icons count:', missing.length);
if (missing.length > 0) {
  console.log('Missing items:', missing);
} else {
  console.log('SUCCESS! Every single skill has a valid SVG icon!');
}
