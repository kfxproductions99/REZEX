const fs = require('fs');
const html = fs.readFileSync('C:/Users/khurr/.gemini/antigravity/brain/b6da256e-5960-46ed-ae8e-df81d830b0ba/.system_generated/steps/58/content.md', 'utf8');

const title = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
console.log('Title:', title ? title[1].replace(/<[^>]+>/g, '').trim() : 'none');

// Find JSON of product
const jsonMatch = html.match(/<script type="application\/json" id="ProductJson-[^"]*">([\s\S]*?)<\/script>/i) ||
                  html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
if (jsonMatch) {
  const p = JSON.parse(jsonMatch[1]);
  console.log('Product Title:', p.title);
  console.log('Options:', p.options);
  console.log('Variants:', p.variants.map(v => ({ id: v.id, title: v.title, price: v.price / 100, compare_at_price: v.compare_at_price ? v.compare_at_price / 100 : null, available: v.available })));
  console.log('Images:', p.images);
  console.log('Description text:', p.description);
}

