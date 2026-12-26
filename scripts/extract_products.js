const fs = require('fs');
const html = fs.readFileSync('C:/Users/khurr/.gemini/antigravity/brain/b6da256e-5960-46ed-ae8e-df81d830b0ba/.system_generated/steps/12/content.md', 'utf8');

// Look for product card markup or JSON
// In Shopify themes, there is often product data or product grid cards
const productCardRegex = /<div[^>]*class="[^"]*product-card[a-zA-Z0-9_-]*[^"]*"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/gi;
console.log('Product cards regex test...');

// Let's find all images from cdn.shopify.com/s/files or rexez.co
const imgRegex = /https?:\/\/(?:rexez\.co\/cdn\/shop\/files|cdn\.shopify\.com\/s\/files)[^"'\s\)]+/g;
const allImgs = [...new Set(html.match(imgRegex) || [])];
console.log('Total Shopify CDN images found:', allImgs.length);
fs.writeFileSync('images_found.json', JSON.stringify(allImgs.slice(0, 100), null, 2));

// Let's search for product json
const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)];
console.log('Total scripts found:', scripts.length);
for (const s of scripts) {
  const content = s[1];
  if (content.includes('"price"') && (content.includes('"title"') || content.includes('products'))) {
    console.log('Script snippet with products:', content.substring(0, 300));
  }
}

// Let's extract product sections (Latest Collection, Hoodies & Jackets, Bottoms, T-Shirts)
const sections = ['Latest Collection', 'Hoodies & Jackets', 'Bottoms', 'T-Shirts'];
sections.forEach(sec => {
  const idx = html.indexOf(sec);
  if (idx !== -1) {
    const chunk = html.substring(idx, idx + 4000);
    // Find products in this chunk
    const prodTitles = [...chunk.matchAll(/class="[^"]*product-title[^"]*"[^>]*>([\s\S]*?)<\/a>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
    console.log(`\nSection: ${sec}, Titles:`, prodTitles);
    
    // Also look for prices
    const prices = [...chunk.matchAll(/Rs\.\s*[\d,]+/g)].map(m => m[0]);
    console.log(`Prices snippet:`, prices.slice(0, 8));
  }
});
