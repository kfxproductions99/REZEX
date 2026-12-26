const fs = require('fs');

const products = JSON.parse(fs.readFileSync('clean_products.json', 'utf8'));

// Filter curated collections matching reference website
const latestHandles = [
  'symbiote-hood-compression',
  'inferno-zipper-compression',
  'batman-full-compression',
  'batman-half-compression',
  'ragnarok-compression-shirt',
  'reaper-hood-compression'
];

const hoodieHandles = [
  'batman-washed-hoodie',
  'leopard-zip-up-hoodie',
  'project-phantom-07-hoodie',
  'spider-washed-hoodie',
  'rexez-pullover-hoodie',
  'project-spectre-x-09-hoodie',
  'forest-veil-hoodie',
  'premium-fleece-hoodie'
];

const bottomHandles = [
  'toji-oversized-sweatpants',
  'premium-fleece-sweatpants',
  'suede-straight-trousers'
];

const tshirtHandles = [
  'rex-abstract-tee',
  'smoke-flow-oversized-tee',
  'ghost-fade-oversized-shirt',
  'rexez-sunfaded-tee',
  'venom-oversized-tee-washed',
  'venom-oversized-tee'
];

const categories = [
  {
    slug: 'compression-shirts',
    name: 'Compression Shirts',
    description: 'Engineered for support, comfort, and performance, our compression shirts offer a secure fit for workouts, training, and activewear.',
    image: 'https://cdn.shopify.com/s/files/1/0618/1906/0339/files/D7899264-0747-4AB2-9731-6BFEB9F661B5.png?v=1791541231&width=720',
    itemCount: products.filter(p => p.categorySlug === 'compression-shirts').length
  },
  {
    slug: 'hoodies-jackets',
    name: 'Hoodies & Jackets',
    description: 'Heavyweight and mid-weight fleece tailored for comfort, structure, and cold training days. Crafted in Sialkot with streetwear proportions.',
    image: 'https://cdn.shopify.com/s/files/1/0618/1906/0339/files/HeatherGreyCrackedXHoodie_1.png?v=1795259079',
    itemCount: products.filter(p => p.categorySlug === 'hoodies-jackets').length
  }
];

const reviews = [
  {
    id: 1,
    name: "Hamza Tariq",
    city: "Karachi",
    rating: 5,
    verified: true,
    date: "November 14, 2026",
    product: "Symbiote Hood Compression",
    title: "Insane quality for the price",
    comment: "Karachi humidity usually destroys activewear in 2 weeks. This compression hoodie keeps its shape, wicks sweat instantly, and the silicone print feels indestructible. Looks crazy good in photos too."
  },
  {
    id: 2,
    name: "Daniyal Sheikh",
    city: "Lahore",
    rating: 5,
    verified: true,
    date: "November 10, 2026",
    product: "Toji Oversized Sweatpants",
    title: "Best sweatpants in Pakistan hands down",
    comment: "The drape on these sweatpants is perfection. Thick GSM fleece, perfect boxy streetwear cut, and the cuffs sit cleanly on my Jordan 4s. Truly no need to buy imported labels anymore."
  },
  {
    id: 3,
    name: "Bilal Ahmed",
    city: "Islamabad",
    rating: 5,
    verified: true,
    date: "November 05, 2026",
    product: "Batman Washed Hoodie",
    title: "Heavyweight and proper boxy fit",
    comment: "The wash on this hoodie is top tier. Drop shoulder looks natural without looking sloppy. Took my true size as recommended in the size guide and it fits like a glove. Arrived in Islamabad in 2 days."
  },
  {
    id: 4,
    name: "Usman Ghani",
    city: "Sialkot",
    rating: 5,
    verified: true,
    date: "October 29, 2026",
    product: "Inferno Zipper Compression",
    title: "Silicone print and zipper are flawless",
    comment: "Zipper is completely smooth, doesn't catch during bench press. The shoulder panelling is genuine gym engineering — sleeves stay locked in place during heavy shoulder presses."
  },
  {
    id: 5,
    name: "Saad Farooqi",
    city: "Rawalpindi",
    rating: 4,
    verified: true,
    date: "October 21, 2026",
    product: "Rex Abstract Tee",
    title: "Great heavy cotton, slow reply sorted on WhatsApp",
    comment: "Shirt is a 10/10 heavy cotton drape. Customer service took a few hours to reply initially, but when I messaged their WhatsApp team, they handled my query in 5 minutes. Honest brand."
  },
  {
    id: 6,
    name: "Zoraiz Khan",
    city: "Peshawar",
    rating: 5,
    verified: true,
    date: "October 16, 2026",
    product: "Spider Washed Hoodie",
    title: "One piece handles gym and evening plans",
    comment: "Went straight from heavy squats to a cafe in Peshawar without changing. Nobody even knew it was gymwear. Will definitely be ordering the full co-ord set next."
  }
];

const faqs = [
  {
    id: 1,
    question: "Is Rexez gym wear okay for our weather?",
    answer: "Yes. Training pieces use lightweight, moisture-wicking knits picked for humid summers, and our fleece weights are matched to Pakistani winters, not European ones."
  },
  {
    id: 2,
    question: "Do you deliver everywhere, and is COD available?",
    answer: "Nationwide, Karachi, Lahore, Islamabad, Peshawar, Quetta and smaller cities too. Cash on Delivery on every order."
  },
  {
    id: 3,
    question: "Compression shirt or normal tee, what's the difference?",
    answer: "A compression shirt sits tight against the skin to support the muscle, hold warmth during warm-ups and wick sweat fast. A normal tee sits loose and prioritises airflow. Most people keep both: compression for heavy days, oversized for everything else."
  },
  {
    id: 4,
    question: "I'm a beginner. Will compression feel weird?",
    answer: "It's just snug, not medical. If tight sleeves feel distracting in your first few sessions, start with dri fit shirts or tanks and add compression later."
  },
  {
    id: 5,
    question: "Can gym wear really be worn as everyday streetwear?",
    answer: "That's the whole design brief. Our cuts and colours read as streetwear first, so one piece covers the session and the rest of your day without looking out of place either time."
  },
  {
    id: 6,
    question: "Will the print crack after washing?",
    answer: "Not with the right care. Inside out, cold water, skip the dryer, and never iron directly over the print. Handled that way, the print outlasts the shirt."
  },
  {
    id: 7,
    question: "What makes you different from other gym wear brands in Pakistan?",
    answer: "We produce in Sialkot instead of importing and relabelling, and we design one wardrobe for both settings instead of two separate lines. That's the gap we saw in gym wear in Pakistan, and it's still the gap we're filling."
  },
  {
    id: 8,
    question: "What if the size doesn't fit?",
    answer: "Message us within the window on our exchange policy page, unworn, unwashed, tags attached, and we'll swap it. WhatsApp support is available at 0339 4133122."
  }
];

const reasons = [
  {
    number: "01",
    title: "Fabric that survives you",
    text: "Every base is worn through real sessions before we place a production order. Squats, pull-ups, a full week of Karachi humidity. If it clings, itches or loses shape, it doesn't make the line, no matter how good the artwork looks on it."
  },
  {
    number: "02",
    title: "One wardrobe, two lives",
    text: "Oversized cuts, muted colours, matched co-ord sets. Our gym wear for men reads as streetwear clothing first, so the same piece handles a heavy session and the rest of your day."
  },
  {
    number: "03",
    title: "Made here, not relabelled",
    text: "Plenty of streetwear brands in Pakistan import and relabel. We stitch in Sialkot and ship from our own stock; nothing drop-shipped. If it says in stock, it's sitting on our shelf right now."
  }
];

const productGuide = [
  {
    number: "01",
    title: "Lifting Heavy & Body Contouring?",
    recommendation: "Compression shirts with panelled shoulders and flatlock stitching, so sleeves stay locked mid-set.",
    categorySlug: "compression-shirts"
  },
  {
    number: "02",
    title: "Full-Zip Technical Coverage?",
    recommendation: "Symbiote & Inferno zip compression tops featuring waterproof zippers and integrated hoods.",
    categorySlug: "compression-shirts"
  },
  {
    number: "03",
    title: "Winter Training & Streetwear?",
    recommendation: "Hoodies for men in weights matched to Pakistani climate. High-density Sialkot fleece with drop shoulders.",
    categorySlug: "hoodies-jackets"
  },
  {
    number: "04",
    title: "Vintage Acid Wash & Graphics?",
    recommendation: "Batman Washed, Spider Washed and Project Phantom hoodies with durable non-cracking silicone prints.",
    categorySlug: "hoodies-jackets"
  }
];

const announcements = [
  "BUY 3 GET 10% OFF — USE CODE REX10",
  "FREE DELIVERY ON ORDERS ABOVE RS. 5,000/-",
  "EASY RETURNS AND EXCHANGES WITHIN 7 DAYS",
  "YOUR ORDER ARRIVES WITHIN 3–5 WORKING DAYS",
  "NEW DROP JUST LANDED — SHOP NOW"
];

// Write out storeData.js
const code = `// Rexez Store Data Module
export const products = ${JSON.stringify(products, null, 2)};

export const categories = ${JSON.stringify(categories, null, 2)};

export const reviews = ${JSON.stringify(reviews, null, 2)};

export const faqs = ${JSON.stringify(faqs, null, 2)};

export const reasons = ${JSON.stringify(reasons, null, 2)};

export const productGuide = ${JSON.stringify(productGuide, null, 2)};

export const announcements = ${JSON.stringify(announcements, null, 2)};

export const storeInfo = {
  name: "Rexez Fitwear",
  tagline: "Streetwear & Activewear Built to Perform",
  description: "Rexez is a premium Pakistani activewear and streetwear brand built for those who value style, comfort, and performance. Our apparel combines modern street aesthetics with durable, high-quality materials, designed to take you seamlessly from intense workouts to everyday urban life.",
  location: "Sialkot, Pakistan",
  whatsapp: "0335 5707010",
  whatsappUrl: "https://wa.me/923355707010",
  freeShippingThreshold: 5000,
  shippingRate: 250,
  currency: "Rs.",
  couponCode: "REX10",
  discountPercent: 10
};
`;

if (!fs.existsSync('src')) fs.mkdirSync('src');
if (!fs.existsSync('src/data')) fs.mkdirSync('src/data');
fs.writeFileSync('src/data/storeData.js', code);
console.log('src/data/storeData.js created successfully!');
