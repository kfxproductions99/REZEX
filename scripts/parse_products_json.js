const fs = require('fs');

const raw = fs.readFileSync('C:/Users/khurr/.gemini/antigravity/brain/b6da256e-5960-46ed-ae8e-df81d830b0ba/.system_generated/steps/72/content.md', 'utf8');

// The file might contain headers or markdown wrapper before the JSON
let jsonStr = raw;
const jsonStart = raw.indexOf('{"products":');
if (jsonStart !== -1) {
  jsonStr = raw.substring(jsonStart);
}

try {
  const data = JSON.parse(jsonStr);
  console.log('Total official products:', data.products.length);
  const categories = {};
  data.products.forEach(p => {
    const type = p.product_type || 'Uncategorized';
    categories[type] = (categories[type] || 0) + 1;
  });
  console.log('Product types:', categories);
  
  // Save as clean json
  fs.writeFileSync('rexez_products.json', JSON.stringify(data.products, null, 2));
  console.log('Saved rexez_products.json successfully!');
} catch (e) {
  console.error('JSON parse error:', e.message);
}
