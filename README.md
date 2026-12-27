# Tvishas Fashion — React JS (Vite)

Handmade crochet shop website for @tvishas.fashion, rebuilt in React from the Muse HTML export.
Sections: Home, Shop Crochet (145 designs: Noolu wearables, Chinni toys & teddies, Sanchi bags, Gruha blankets, lippan art, mandala, paintings & home decor, little things), Seregu saree kucchu (custom on your saree or ready-made),
Chini mini keychains & clips (6), Reshme silk thread jewellery (86), Custom Order, Tips to Buy, Reviews & Testimonials, About.
Buy Now buttons open WhatsApp +91 821 753 2531 with the item and size (kids: age up to 14 years; adults: S–3XL). Every product also has Order by email (tvishasfashion@gmail.com) and SMS / iMessage (+91 821 753 2531, for iPhone / no-WhatsApp customers) with the same prefilled message; footer and Custom Order page carry the same three options. Customer-focused home: no top announcement banner, short hero (sizes S–3XL, kids up to 14 years, **Shipping available in India**, **Corporate orders will be taken** (hero, Custom Order page and footer)), all collections listed once, featured pieces, simple 4-step ordering.

Collection taglines: Chinni (dolls) “A little friend, handmade to hug.” · Noolu (wearables) “Thread of radiance.” ·
Sanchi (bags) “Carry handmade, carry your story.” · Chini mini “Small things, big smiles.” ·
Reshme (silk thread jewellery) “Silk thread, festive shine.” · Seregu (saree kucchu) “Your saree, finished with grace.” ·
Gruha (blankets, lippan art, mandala & paintings) “Handmade warmth for your home.”
Category names are shown without “by tvishas”.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build   # output in dist/
```

## Deploy free on Vercel
1. Create a free account at vercel.com (sign in with GitHub/Google/email).
2. Easiest: push this folder to a GitHub repo, then in Vercel choose **Add New → Project**, import the repo.
   Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
3. Click **Deploy**. You get a link like `tvishas-fashion.vercel.app`.
4. Optional: Project → Settings → Domains to add your own domain later.

## Deploy free on Netlify
1. Create a free account at netlify.com.
2. Option A (drag & drop, easiest): go to app.netlify.com/drop and drag in
   `tvishas-fashion-netlify.zip` (production build, `index.html` at zip root),
   or run `npm install && npm run build` and drag the `dist` folder.
3. Option B (Git): push to GitHub, **Add new site → Import an existing project**, build command
   `npm run build`, publish directory `dist`.
4. You get a link like `tvishas-fashion.netlify.app`. Rename it in Site settings, or add a custom domain.

## Reviews & testimonials
- The review form (home page + `#/reviews`) collects name, product, star rating and review,
  then opens WhatsApp to +91 821 753 2531 for Tvishas to approve. Nothing is published automatically.
- Approved reviews live in `src/data/testimonials.js` (currently empty — no invented reviews).
  Add a customer's exact approved words there and they appear on home and the Reviews page.

## Editing products
- Product data: `src/data/products.json` (title, category, size shown, Instagram link, image paths; product list is images only).
- Photos: `public/assets/ig/`, Chini mini: `public/assets/chini/`,
  hero/about images: `public/assets/static/`.
- Page copy: `src/data/staticHtml.json` (original page text). Logic: `src/lib/shop.js`,
  components in `src/components/`, pages in `src/pages/Pages.jsx`.
- WhatsApp number is in `src/lib/shop.js` (`WA` constant) and in header/footer copy.

Note: routing uses hash links (`#/shop` etc.), so no server rewrites are needed on either host.

## Logo & colours
- Logo: Instagram @tvishas.fashion profile picture, saved at `public/assets/logo.jpg`
  (header, footer, `public/favicon.png`, `public/apple-touch-icon.png`).
- Mobile browser tab: viewport + `viewport-fit=cover`, light/dark `theme-color`,
  `public/manifest.webmanifest` (standalone, 192/512 + maskable icons), iOS
  home-screen meta, safe-area padding, no iOS input zoom.
- Palette from logo: near-black #121110, gold #BFA45D (accent #A8842C), ivory #FFFDF8 / #F7F0DF.

- WhatsApp in-app browser: internal navigation is handled in-app (click interception + state routing, not hashchange alone), so menu taps work when the site link is opened inside WhatsApp.
- Order links on Netlify (normal website, no sandbox): Buy Now is a standard `https://wa.me/918217532531?text=…` link with `target="_blank"`; Instagram also opens in a new tab. Call (`tel:+918217532531`, footer Contact), Email (`mailto:tvishasfashion@gmail.com`) and SMS/iMessage (`sms:+918217532531?&body=…`) are direct anchors with no target/interception.
- Deploy-ready zip: `tvishas-fashion-netlify.zip` contains the production `dist/` contents at the zip root (`index.html` at top level) — upload/drag that zip (or its unzipped contents) to Netlify Drop. Source zip: `tvishas-fashion-react.zip` (no `node_modules`/`dist`).
