const fs = require('fs');
const html = fs.readFileSync('C:/Users/khurr/.gemini/antigravity/brain/b6da256e-5960-46ed-ae8e-df81d830b0ba/.system_generated/steps/12/content.md', 'utf8');

// Logo search
const logoMatches = [...html.matchAll(/<img[^>]*class="[^"]*logo[^"]*"[^>]*>/gi)];
console.log('Logo matches:', logoMatches.length);
if (logoMatches.length > 0) {
  logoMatches.forEach(m => console.log(m[0]));
} else {
  // Check header-logo or header__heading-link
  const headerMatches = [...html.matchAll(/class="[^"]*(?:logo|brand|header__heading)[^"]*"[^>]*>([\s\S]*?)<\/(?:a|div|h1)>/gi)];
  headerMatches.slice(0, 10).forEach(m => console.log(m[0]));
}
