# The Kaffee Nation — Website v1.0

> A world-class, production-ready, fully animated multi-branch cafe website for **The Kaffee Nation** — a premium cafe brand with 3 locations across Maharashtra.

---

## 🚀 Quick Deploy

### Netlify (Recommended — Zero Config)
1. Drag & drop the project folder onto [netlify.com/drop](https://app.netlify.com/drop)
2. Your site is live instantly ✓

### Vercel
```bash
npx vercel --prod
```

### GitHub Pages
1. Push to a GitHub repository
2. Go to Settings → Pages → Source: `main` branch, root `/`
3. Live in 2 minutes ✓

### cPanel (Shared Hosting)
1. Zip the entire folder
2. Upload via File Manager to `public_html/`
3. Extract — done ✓

---

## 📂 File Structure

```
TheKaffeeNation_Website_v1/
├── index.html                    ← Main landing page
├── 404.html                      ← Custom 404 page
├── manifest.json                 ← PWA manifest
├── service-worker.js             ← Offline caching
├── netlify.toml                  ← Netlify config + redirects
├── README.md                     ← This file
│
├── branches/
│   ├── sai-chowk.html           ← Kalyan Sai Chowk branch
│   ├── birla-college.html       ← Kalyan Birla College branch
│   └── ambernath.html           ← Ambernath branch (Coming Soon)
│
└── assets/
    ├── css/
    │   ├── global.css            ← Design tokens, reset, utilities
    │   ├── animations.css        ← All keyframes + scroll animations
    │   ├── components.css        ← Navbar, cards, footer, etc.
    │   ├── darkmode.css          ← Dark theme overrides
    │   └── branch.css            ← Branch page specific styles
    │
    ├── js/
    │   ├── main.js               ← Core: preloader, navbar, cursor, etc.
    │   ├── animations.js         ← Scroll reveal, slider, menu filter
    │   ├── lightbox.js           ← Image lightbox component
    │   ├── darkmode.js           ← Theme toggle + localStorage
    │   ├── reservation.js        ← Table reservation system
    │   └── branch.js             ← Branch-specific features
    │
    └── images/
        ├── brand/                ← Logo, favicon, OG images, PWA icons
        ├── branches/             ← Branch photography
        ├── menu/                 ← Menu item photography
        └── gallery/              ← Cafe gallery photos
```

---

## ✨ Features

| Feature | Status |
|---------|--------|
| Animated Preloader (SVG coffee fill) | ✅ |
| Dark Mode Toggle (system auto-detect) | ✅ |
| Custom Cursor + ripple effects | ✅ |
| PWA (installable, offline cache) | ✅ |
| Sticky glassmorphism navbar | ✅ |
| Mobile hamburger menu | ✅ |
| WhatsApp floating button | ✅ |
| Cookie consent banner | ✅ |
| Cinematic hero with parallax | ✅ |
| Infinite marquee strip (dual-row) | ✅ |
| Branch selection cards | ✅ |
| Bento grid layout | ✅ |
| Menu filter with animation | ✅ |
| Loyalty stamp card | ✅ |
| Testimonial slider (auto + touch) | ✅ |
| Instagram feed wall | ✅ |
| Newsletter signup | ✅ |
| Email capture modal | ✅ |
| Table reservation system | ✅ |
| Menu gallery with tabs | ✅ |
| Masonry gallery with lightbox | ✅ |
| Rating bars with animation | ✅ |
| Review cards with expand | ✅ |
| Google Maps embed | ✅ |
| Click-to-call & WhatsApp | ✅ |
| Copy address button | ✅ |
| Countdown timer (Ambernath) | ✅ |
| Page transition curtain | ✅ |
| Scroll reveal animations | ✅ |
| WCAG 2.1 AA accessibility | ✅ |
| SEO meta tags + Schema.org | ✅ |
| Responsive (320px → 1440px+) | ✅ |

---

## 🎨 Design System

### Colors
```css
--color-primary:    #1A0F0A  /* Deep Espresso */
--color-secondary:  #3D1F0D  /* Rich Roast Brown */
--color-accent:     #C8A97E  /* Warm Caramel Gold */
--color-highlight:  #F0E6D3  /* Cream Ivory */
--color-bg:         #FAF7F2  /* Soft Linen White */
```

### Fonts
- **Playfair Display** — Cinematic headings
- **Inter** — Clean UI text
- **Cormorant Garamond** — Elegant italic quotes
- **DM Mono** — Prices, labels, badges

---

## 📞 Branch Contacts

| Branch | Address | Phone |
|--------|---------|-------|
| Sai Chowk | Sai Chowk, Barave Road, Kalyan | +91 85308 54844 |
| Birla College | Birla College Road, Kalyan | +91 87671 74400 |
| Ambernath | Ambernath, Maharashtra | TBD |

---

## 🔧 Customization

### Replacing Images
All images use **Unsplash** CDN URLs. Replace with your own by:
1. Uploading images to `/assets/images/`
2. Updating `src` attributes in HTML files

### Adding Your Phone Number
Search for the phone number in HTML files and replace globally.

### WhatsApp Numbers
Update `data-phone` attributes on `.whatsapp-btn` elements:
```html
<a ... data-phone="91XXXXXXXXXX" ...>
```

### Google Analytics
Add your GA4 tag in the `<head>` of each HTML file:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
```

### Google Maps
Replace the `iframe src` in each branch's contact section with your actual Google Maps embed URL.

---

## 📱 PWA Setup

To complete PWA setup:
1. Create PNG icons at these sizes: 72, 96, 128, 192, 512px
2. Place them in `/assets/images/brand/`
3. Name them: `icon-72.png`, `icon-96.png`, etc.

---

## ⚡ Performance Tips

- Images are loaded lazily (below the fold)
- Hero images use `loading="eager"` for fast LCP
- Fonts are preconnected via `<link rel="preconnect">`
- CSS is split by concern (no unused styles blocking render)
- Service worker caches all static assets after first visit

---

## 🔒 Security

- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `X-Content-Type-Options: nosniff`
- No external tracking scripts
- localStorage used only for user preferences

---

## 📄 License

© 2025 The Kaffee Nation. All rights reserved.
This website was custom-built for The Kaffee Nation brand.

---

*Made with ☕ in Kalyan*
