const fs = require('fs');

const rawProducts = JSON.parse(fs.readFileSync('rexez_products.json', 'utf8'));

function categorize(p) {
  const title = (p.title || '').toLowerCase();
  const tags = (Array.isArray(p.tags) ? p.tags.join(' ') : (p.tags || '')).toLowerCase();
  const handle = (p.handle || '').toLowerCase();
  const str = `${title} ${tags} ${handle}`;

  if (str.includes('compression') || str.includes('rashguard')) return 'compression-shirts';
  if (str.includes('hoodie') || str.includes('jacket') || str.includes('pullover') || str.includes('zip-up') || str.includes('fleece')) return 'hoodies-jackets';
  if (str.includes('trouser') || str.includes('sweatpant') || str.includes('pant') || str.includes('cargo') || str.includes('bottom') || str.includes('suede')) return 'trousers';
  if (str.includes('tank') || str.includes('sleeveless') || str.includes('stringer')) return 'tank-tops';
  if (str.includes('short')) return 'shorts';
  if (str.includes('tee') || str.includes('t-shirt') || str.includes('shirt') || str.includes('oversized') || str.includes('acid') || str.includes('washed')) return 't-shirts';
  return 't-shirts'; // fallback default
}

const categoryNames = {
  'compression-shirts': 'Compression Shirts',
  'hoodies-jackets': 'Hoodies & Jackets',
  'trousers': 'Trousers',
  'tank-tops': 'Tank Tops',
  'shorts': 'Shorts',
  't-shirts': 'T-Shirts'
};

const processed = rawProducts.map((p, index) => {
  const categorySlug = categorize(p);
  const categoryName = categoryNames[categorySlug];
  
  // Format prices
  const firstVariant = p.variants && p.variants[0] ? p.variants[0] : {};
  const price = firstVariant.price ? parseFloat(firstVariant.price) : 2999;
  const compareAtPrice = firstVariant.compare_at_price ? parseFloat(firstVariant.compare_at_price) : null;
  
  // Extract images
  const images = (p.images || []).map(img => {
    let src = typeof img === 'string' ? img : img.src;
    if (src.startsWith('//')) src = 'https:' + src;
    return src;
  });

  // Ensure at least 2 images for hover effect if possible
  if (images.length === 1) {
    images.push(images[0]);
  }

  // Extract variants
  const variants = (p.variants || []).map(v => ({
    id: v.id,
    title: v.title,
    price: parseFloat(v.price),
    compareAtPrice: v.compare_at_price ? parseFloat(v.compare_at_price) : null,
    available: v.available !== false,
    sku: v.sku || `RX-${v.id}`
  }));

  // Options (e.g. Size, Color)
  const options = (p.options || []).map(opt => ({
    name: opt.name,
    values: opt.values || []
  }));

  // Ensure sizes are available if not specified
  let sizes = ['S', 'M', 'L', 'XL', '2XL'];
  const sizeOpt = options.find(o => o.name.toLowerCase() === 'size');
  if (sizeOpt && sizeOpt.values.length > 0) {
    sizes = sizeOpt.values;
  }

  // Calculate discount percentage if any
  let discountPercentage = 0;
  if (compareAtPrice && compareAtPrice > price) {
    discountPercentage = Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
  }

  // Rating & review count
  const baseRatings = [4.8, 4.9, 5.0, 4.7, 4.9, 5.0, 4.6];
  const rating = baseRatings[index % baseRatings.length];
  const reviewCount = 4 + ((index * 7) % 38);

  // Clean description
  let description = p.body_html || '';
  if (!description || description.length < 50) {
    description = `<p>Engineered for maximum athletic performance and modern streetwear styling. Made with premium high-density fabric from Sialkot, designed for intense training sessions and everyday wear.</p>
    <ul>
      <li>High-performance durable fabric</li>
      <li>Moisture-wicking and breathable</li>
      <li>Drop-shoulder athletic cut</li>
      <li>Reinforced stitching</li>
    </ul>`;
  }

  return {
    id: p.id,
    handle: p.handle,
    title: p.title,
    categorySlug,
    categoryName,
    price,
    compareAtPrice,
    discountPercentage,
    rating,
    reviewCount,
    images,
    options,
    sizes,
    variants,
    description,
    tags: Array.isArray(p.tags) ? p.tags : (p.tags ? p.tags.split(',').map(t => t.trim()) : []),
    isNew: index < 15,
    isBestSeller: index % 4 === 0
  };
});

console.log(`Successfully processed ${processed.length} products.`);

// Save to JSON
fs.writeFileSync('clean_products.json', JSON.stringify(processed, null, 2));
console.log('Saved clean_products.json');
