const fs = require('fs');
const html = fs.readFileSync('C:/Users/khurr/.gemini/antigravity/brain/b6da256e-5960-46ed-ae8e-df81d830b0ba/.system_generated/steps/12/content.md', 'utf8');

// Find Announcement bar
console.log('--- Announcement Bar Search ---');
const annMatch = html.match(/class="[^"]*announcement[^"]*"[^>]*>([\s\S]*?)<\/div>/gi);
if (annMatch) {
  annMatch.forEach((m, i) => console.log(`Ann ${i}:`, m.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')));
}

// Find Brand Intro section
const introIdx = html.indexOf('Buy Premium Gym wear');
if (introIdx !== -1) {
  console.log('\n--- Brand Intro ---');
  console.log(html.substring(introIdx - 100, introIdx + 2000).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
}

// Find "Start with what you actually need" section
const guideIdx = html.indexOf('Start with what you actually need');
if (guideIdx !== -1) {
  console.log('\n--- Product Guide ---');
  console.log(html.substring(guideIdx - 100, guideIdx + 2500).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
}

// Find "Your kit is one click away"
const ctaIdx = html.indexOf('Your kit is one click away');
if (ctaIdx !== -1) {
  console.log('\n--- Final CTA ---');
  console.log(html.substring(ctaIdx - 100, ctaIdx + 1000).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
}

// Find Products JSON or product cards
console.log('\n--- Products Scan ---');
const productMatches = [...html.matchAll(/\/products\/([a-zA-Z0-9_-]+)/g)];
const uniqueProducts = [...new Set(productMatches.map(m => m[1]))];
console.log('Found product handles:', uniqueProducts.length, uniqueProducts.slice(0, 30));
