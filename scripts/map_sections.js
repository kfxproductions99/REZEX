const fs = require('fs');
const html = fs.readFileSync('C:/Users/khurr/.gemini/antigravity/brain/b6da256e-5960-46ed-ae8e-df81d830b0ba/.system_generated/steps/12/content.md', 'utf8');

const sections = [
  'Latest Collection',
  'Hoodies & Jackets',
  'Bottoms',
  'T-Shirts'
];

sections.forEach((sec, idx) => {
  const start = html.indexOf(sec, 400000);
  const nextSec = sections[idx + 1] ? html.indexOf(sections[idx + 1], start + 100) : html.indexOf('Customers are saying', start);
  const block = html.substring(start, nextSec !== -1 ? nextSec : start + 30000);
  
  const titles = [...block.matchAll(/class="[^"]*product-card__name[^"]*"[^>]*>([\s\S]*?)<\/a>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  const desc = block.match(/<div class="[^"]*txt-body-70[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
  
  console.log(`\n=== SECTION: ${sec} ===`);
  console.log('Description:', desc ? desc[1].trim() : '');
  console.log('Products:', [...new Set(titles)]);
});
