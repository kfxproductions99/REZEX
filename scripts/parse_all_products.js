const fs = require('fs');
const html = fs.readFileSync('C:/Users/khurr/.gemini/antigravity/brain/b6da256e-5960-46ed-ae8e-df81d830b0ba/.system_generated/steps/12/content.md', 'utf8');

// Find all product card blocks
const regex = /<div class="product-card js-product-card[^"]*"[^>]*data-price="(\d+)"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/gi;

// Or let's parse all product cards systematically
const matches = [...html.matchAll(/<div class="product-card js-product-card[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/gi)];
console.log('Total product cards found in HTML:', matches.length);

const products = [];
matches.forEach((m, i) => {
  const cardHtml = m[0];
  const titleMatch = cardHtml.match(/class="[^"]*product-card__name[^"]*"[^>]*>([\s\S]*?)<\/a>/i);
  const hrefMatch = cardHtml.match(/href="(\/products\/[^"]+)"/i);
  const priceMatch = cardHtml.match(/data-price="(\d+)"/i);
  const regularPriceMatch = cardHtml.match(/class="[^"]*price-regular[^"]*"[^>]*>([\s\S]*?)<\/span>/i);
  const comparePriceMatch = cardHtml.match(/class="[^"]*compare-at-price[^"]*"[^>]*>([\s\S]*?)<\/span>/i);
  
  // Images
  const imgMatches = [...cardHtml.matchAll(/src="([^"]+)"/gi)].map(img => img[1].startsWith('//') ? 'https:' + img[1] : img[1]);
  
  // Reviews
  const ratingMatch = cardHtml.match(/data-average-rating='([\d\.]+)'/i);
  const reviewsCountMatch = cardHtml.match(/data-number-of-reviews='(\d+)'/i);
  
  // Sale label
  const saleMatch = cardHtml.match(/class="[^"]*product-label[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
  const saleText = saleMatch ? saleMatch[1].replace(/<[^>]+>/g, '').trim() : '';

  if (titleMatch && hrefMatch) {
    const title = titleMatch[1].replace(/<[^>]+>/g, '').trim();
    products.push({
      id: i + 1,
      title,
      handle: hrefMatch[1].replace('/products/', ''),
      price: priceMatch ? parseInt(priceMatch[1], 10) / 100 : 0,
      comparePrice: comparePriceMatch ? comparePriceMatch[1].replace(/<[^>]+>/g, '').trim() : null,
      rating: ratingMatch ? parseFloat(ratingMatch[1]) : 5.0,
      reviewCount: reviewsCountMatch ? parseInt(reviewsCountMatch[1], 10) : 5,
      images: imgMatches.filter(src => !src.includes('data:image')),
      saleBadge: saleText || null
    });
  }
});

console.log('Parsed products:', products.length);
fs.writeFileSync('all_products.json', JSON.stringify(products, null, 2));

// Let's print out distinct titles
const distinct = [...new Map(products.map(p => [p.title, p])).values()];
console.log('Distinct products:', distinct.length);
distinct.forEach(p => console.log(`- ${p.title} | Rs. ${p.price} | ${p.images.length} images`));
