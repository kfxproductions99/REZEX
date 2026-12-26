const fs = require('fs');
const html = fs.readFileSync('C:/Users/khurr/.gemini/antigravity/brain/b6da256e-5960-46ed-ae8e-df81d830b0ba/.system_generated/steps/12/content.md', 'utf8');

// Search for review widget or review text
const revMatches = [...html.matchAll(/jdgm-rev\b[\s\S]*?<\/div>\s*<\/div>/gi)];
console.log('jdgm-rev matches:', revMatches.length);

const revChunk = html.indexOf('Customers are saying', 400000);
if (revChunk !== -1) {
  console.log('Customer are saying chunk:');
  console.log(html.substring(revChunk, revChunk + 3000));
}
