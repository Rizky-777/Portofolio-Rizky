const fs = require('fs');

const portText = fs.readFileSync('client/src/data/portfolio.ts', 'utf8');
const iconText = fs.readFileSync('client/src/components/TechIcon.tsx', 'utf8');

const matchCats = portText.match(/techStackCategories: readonly TechCategory\[\] = \[([\s\S]*?)\] as const;/);
if (!matchCats) {
  console.log('Could not find techStackCategories');
  process.exit(1);
}

const skills = [];
const arrMatches = matchCats[1].matchAll(/skills:\s*\[([\s\S]*?)\]/g);
for (const am of arrMatches) {
  const skList = am[1].match(/"([^"]+)"/g);
  if (skList) {
    for (const s of skList) {
      skills.push(s.replace(/"/g, ''));
    }
  }
}
console.log('Total skills in portfolio.ts:', skills.length);

const iconKeys = [];
const keyMatches = iconText.matchAll(/"([^"]+)":\s*\{/g);
for (const km of keyMatches) {
  iconKeys.push(km[1]);
}
console.log('Total icon keys in TechIcon.tsx:', iconKeys.length);

function norm(s) {
  return s.toLowerCase().trim();
}

const missing = [];
for (const skill of skills) {
  const n = norm(skill);
  let found = iconKeys.includes(n);
  if (!found) {
    // Check if resolved by custom switch or alias in TechIcon.tsx
    if (iconText.includes(`case "${n}":`) || iconText.includes(`case '${n}':`) || iconText.includes(`name.toLowerCase().includes("${n}")`)) {
      found = true;
    }
  }
  if (!found) {
    missing.push(skill);
  }
}

console.log('Skills needing check in TechIcon.tsx (' + missing.length + '):', missing);
