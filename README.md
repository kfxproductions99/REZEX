# Rexez Fitwear — Premium E-Commerce Website Recreation

A complete, high-fidelity recreation of **[Rexez.co](https://rexez.co/)**, Pakistan's premier streetwear and activewear brand built in Sialkot.

## 🚀 Live Development Server

To launch the development server:
```bash
npm run dev
```
Default URL: `http://localhost:3000` (or `http://localhost:3001` if port 3000 is occupied).

To create a production build:
```bash
npm run build
npm run preview
```

---

## 🏗️ Architecture & Sections Implemented

### Phase 1 — Complete Website Structure (18 Sections in Exact Order)
1. **Announcement / Promotional Bar**: Endless horizontal marquee with 5 promotional messages:
   - "BUY 3 GET 10% OFF — USE CODE REX10"
   - "FREE DELIVERY ON ORDERS ABOVE RS. 5,000/-"
   - "EASY RETURNS AND EXCHANGES WITHIN 7 DAYS"
   - "YOUR ORDER ARRIVES WITHIN 3–5 WORKING DAYS"
   - "NEW DROP JUST LANDED — SHOP NOW"
2. **Main Header**: Sticky navigation with official Rexez logo, search trigger, account access, live shopping cart counter, and mobile slide-out drawer.
3. **Product Category Navigation**: Six dedicated category cards: Compression Shirts, Hoodies & Jackets, T-Shirts, Trousers, Tank Tops, Shorts.
4. **Latest Collection**: Compression shirts featuring Symbiote Hood, Inferno Zipper, Batman Full & Half, Ragnarok, and Reaper Hood.
5. **Hoodies & Jackets**: Heavyweight Sialkot fleece collection featuring Batman Washed Hoodie, Leopard Zip-Up, Project Phantom 07, Spider Washed, Rexez Pullover, and Spectre X-09.
6. **Bottoms**: Toji Oversized Sweatpants, Suede Straight Trousers, and Premium Fleece Sweatpants.
7. **T-Shirts**: Complete T-shirt section featuring oversized, graphic, and sunfaded tees (Rex Abstract, Smoke Flow, Ghost Fade, Sunfaded, Venom).
8. **Customer Reviews**: "Customers are saying" carousel with 4.70/5.0 rating, 276 verified buyer reviews, and city badges.
9. **Brand Introduction**: Editorial section highlighting Sialkot activewear heritage, "Fabric first, hype later", and gym-to-street positioning.
10. **Three Reasons Customers Choose the Brand**:
    - `01` Fabric that survives you
    - `02` One wardrobe, two lives
    - `03` Made here, not relabelled
11. **Beyond the Gym**: Lifestyle storytelling section with drop-shoulder aesthetics, Murree roadtrip context, and Gen-Z silhouettes.
12. **Shopping Categories / Product Guide**: "Start with what you actually need" (01–06 guidance blocks).
13. **Size Guide**: "Not sure about size? Just ask." Includes sizing rules and WhatsApp assistance link (0339 4133122).
14. **Transparency / Trust Section**: "The honest bit" detailing 187 verified buyers and customer care.
15. **Frequently Asked Questions**: Expandable FAQ accordion with all 8 authentic questions.
16. **Final Shopping CTA**: "Your kit is one click away" with Shop Now, Best Sellers, and New Arrivals links.
17. **Delivery Benefits**: Free shipping above Rs. 5,000/-, 7-day returns/exchanges, and fast delivery from Sialkot.
18. **Footer**: Brand description, Information links (About Us, FAQs, Policies), Account links, Newsletter subscription with instant promo code reward, social links, and PKR currency selector.

---

### Phase 2 — Product Detail Pages (`/products/:handle`)
- High-resolution image gallery with thumbnail navigation.
- Interactive image zoom on hover for inspecting fabric texture and silicone prints.
- Color swatches and Size selector (S, M, L, XL, 2XL).
- Sizing Guide modal with exact measurement tables.
- Quantity adjuster, "Add to Cart" button (opens drawer), and direct "Buy Now" button.
- Comprehensive accordion with Features & Fabric, Care Instructions, Nationwide Delivery & Exchanges.
- Customer Reviews tab with star rating breakdown and a working "Write a Review" form.
- Related products recommendation carousel.

---

### Phase 3 — Shopping Cart & Checkout
- **Cart Drawer & Full Cart Page (`/cart`)**:
  - Live item count badge.
  - Interactive free shipping progress bar with real-time countdown to Rs. 5,000 threshold.
  - Promo code discounts (supports `REX10` for 10% off and `WELCOME5` for 5% off).
  - Shipping calculation (Free for Rs. 5,000+ orders, Rs. 250 flat fee otherwise).
  - `localStorage` persistence across page reloads.
- **Checkout Page (`/checkout`)**:
  - Pakistani customer form with name, phone number, delivery address, and city selector.
  - Cash on Delivery (COD) as standard with instant order submission.
  - Encrypted secure summary.
- **Order Confirmation Page (`/order-confirmation/:orderId`)**:
  - Displays generated order ID (e.g. `RX-912834`).
  - Itemized receipt with totals and print capability.
  - WhatsApp tracking button directly to support.

---

### Phase 4 — Animations & Interactions
- Seamless horizontal marquee with pause-on-hover.
- Two-state product card image flip on hover.
- Modal backdrop blur and slide-out drawers (Cart Drawer and Mobile Navigation).
- Real-time predictive search overlay.
- Accordion expand/collapse animations.
- Toast notifications for cart actions.
- Reduced-motion accessibility support.
