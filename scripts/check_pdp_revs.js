const fs = require('fs');
const html = fs.readFileSync('C:/Users/khurr/.gemini/antigravity/brain/b6da256e-5960-46ed-ae8e-df81d830b0ba/.system_generated/steps/58/content.md', 'utf8');

const revIdx = html.indexOf('jdgm-rev');
console.log('Product page jdgm-rev idx:', revIdx);
if (revIdx !== -1) {
  console.log(html.substring(revIdx - 50, revIdx + 1500).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
}
