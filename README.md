# Sprout & Brew Café — QR Menu Website

A fast, mobile-first, **view-only QR menu website** designed for **Sprout & Brew Café**. Customers scan a QR code on their phone to browse your menu and prices, then order physically at the counter. No backend, database, or paid hosting needed.

## Files Included
- `index.html` — The customer-facing QR menu page (search, Veg Only filter, category tabs, optional "My Counter List" reminder).
- `qr.html` — Printable QR poster generator for tables and your counter.
- `menu-data.js` — Single easy-to-edit file containing all menu categories, items, variants, and prices.
- `styles.css` — Warm kraft-paper, cream, espresso & sprout-green theme matching your PDF menu.
- `app.js` — Filtering, search, and local counter shortlist logic.

## How to Use
1. **Preview Locally:** Double-click `index.html` to open the menu in your browser.
2. **Edit Menu or Prices:** Open `menu-data.js` in any text editor. You can change prices, add items, or set `available: false` to mark an item as **Sold Out**.
3. **Host Online for Free:** Drag and drop this entire folder onto **Netlify Drop** (`https://app.netlify.com/drop`) or deploy to **Vercel** / **GitHub Pages** to get a live `https://` link.
4. **Create Your Printable QR Code:** Open `qr.html`, paste your live menu link, optionally add a table label (like `Table 1` or `Counter`), and click **Print Poster** or **Download QR PNG**.
