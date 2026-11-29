const fs = require('fs');

const portText = fs.readFileSync('client/src/data/portfolio.ts', 'utf8');

// evaluate TechIcon module exports by running through node or simulating getTechSvg
const techIconModule = require('../client/src/components/TechIcon.tsx');
