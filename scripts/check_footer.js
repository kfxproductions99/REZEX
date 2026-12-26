const fs = require('fs');
const html = fs.readFileSync('C:/Users/khurr/.gemini/antigravity/brain/b6da256e-5960-46ed-ae8e-df81d830b0ba/.system_generated/steps/12/content.md', 'utf8');

const footerIdx = html.indexOf('<footer');
if (footerIdx !== -1) {
  console.log('Footer snippet:');
  console.log(html.substring(footerIdx, footerIdx + 4000).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
}
