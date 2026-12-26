const fs = require('fs');

const products = JSON.parse(fs.readFileSync('rexez_products.json', 'utf8'));

const allTags = new Set();
products.forEach(p => {
  if (Array.isArray(p.tags)) {
    p.tags.forEach(t => allTags.add(t));
  } else if (typeof p.tags === 'string') {
    p.tags.split(',').forEach(t => allTags.add(t.trim()));
  }
});

console.log('Sample tags:', [...allTags].slice(0, 50));

// Check our 6 required categories:
// 1. Compression Shirts
// 2. Hoodies & Jackets
// 3. T-Shirts
// 4. Trousers
// 5. Tank Tops
// 6. Shorts

function categorize(p) {
  const title = (p.title || '').toLowerCase();
  const tags = (Array.isArray(p.tags) ? p.tags.join(' ') : (p.tags || '')).toLowerCase();
  const handle = (p.handle || '').toLowerCase();
  const str = `${title} ${tags} ${handle}`;

  if (str.includes('compression') || str.includes('rashguard')) return 'Compression Shirts';
  if (str.includes('hoodie') || str.includes('jacket') || str.includes('pullover') || str.includes('zip-up') || str.includes('fleece')) return 'Hoodies & Jackets';
  if (str.includes('trouser') || str.includes('sweatpant') || str.includes('pant') || str.includes('cargo') || str.includes('bottom')) return 'Trousers';
  if (str.includes('tank') || str.includes('sleeveless') || str.includes('stringer')) return 'Tank Tops';
  if (str.includes('short')) return 'Shorts';
  if (str.includes('tee') || str.includes('t-shirt') || str.includes('shirt') || str.includes('oversized')) return 'T-Shirts';
  return 'Other';
}

const catCounts = {};
products.forEach(p => {
  const cat = categorize(p);
  catCounts[cat] = (catCounts[cat] || 0) + 1;
});

console.log('Category breakdown:', catCounts);
