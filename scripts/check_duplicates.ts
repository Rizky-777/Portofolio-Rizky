import { getTechSvg } from '../client/src/components/TechIcon';
import { techStackCategories } from '../client/src/data/portfolio';

const seenInner = new Map<string, string[]>();

for (const cat of techStackCategories) {
  for (const skill of cat.skills) {
    const svg = getTechSvg(skill);
    if (svg) {
      const key = svg.inner.slice(0, 80); // first 80 chars of svg
      if (!seenInner.has(key)) {
        seenInner.set(key, []);
      }
      const list = seenInner.get(key)!;
      if (!list.includes(skill)) {
        list.push(skill);
      }
    }
  }
}

console.log('--- Duplicate SVG Inners across skills ---');
let duplicates = 0;
for (const [key, skills] of seenInner.entries()) {
  if (skills.length > 1) {
    duplicates++;
    console.log(`Shared by ${skills.length} skills:`, skills.join(', '));
  }
}
console.log('Total shared icon groups:', duplicates);
