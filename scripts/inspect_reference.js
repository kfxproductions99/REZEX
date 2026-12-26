const fs = require('fs');

const html = fs.readFileSync('C:/Users/khurr/.gemini/antigravity/brain/b6da256e-5960-46ed-ae8e-df81d830b0ba/.system_generated/steps/12/content.md', 'utf8');

console.log('--- Checking Announcement Bar ---');
const annIdx = html.indexOf('announcement');
if (annIdx !== -1) {
  console.log(html.substring(annIdx - 100, annIdx + 1500).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
}

console.log('\n--- Checking FAQs ---');
const faqIdx = html.indexOf('FAQs');
if (faqIdx !== -1) {
  console.log(html.substring(faqIdx - 100, faqIdx + 3000).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
}

console.log('\n--- Checking Reviews ---');
const revIdx = html.indexOf('Customers are saying');
if (revIdx !== -1) {
  console.log(html.substring(revIdx - 100, revIdx + 2000).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
}

console.log('\n--- Checking Three reasons people come back ---');
const reasonsIdx = html.indexOf('Three reasons people come back');
if (reasonsIdx !== -1) {
  console.log(html.substring(reasonsIdx - 100, reasonsIdx + 3000).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
}

console.log('\n--- Checking Not sure about size ---');
const sizeIdx = html.indexOf('Not sure about size');
if (sizeIdx !== -1) {
  console.log(html.substring(sizeIdx - 100, sizeIdx + 2000).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
}

console.log('\n--- Checking The honest bit ---');
const honestIdx = html.indexOf('The honest bit');
if (honestIdx !== -1) {
  console.log(html.substring(honestIdx - 100, honestIdx + 2000).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
}
