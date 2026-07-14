# OK Restaurant — Website

A dark, premium one-page website for **OK Restaurant** (Jampur, Punjab), built with plain HTML/CSS/JS — no build step required.

## Folder structure

```
ok-restaurant/
├── index.html          Main page (all sections)
├── css/
│   └── style.css       Design tokens + all styling
├── js/
│   ├── menu-data.js     All menu items, deals & featured dishes (edit this to update prices)
│   └── script.js        Nav, scroll reveals, menu filtering, gallery lightbox, forms
├── assets/
│   └── images/
│       └── logo.png     Your real OK Restaurant logo
└── README.md
```

## Running it

No build tools needed. Just open `index.html` in a browser, or serve the folder:

```bash
cd ok-restaurant
python3 -m http.server 8000
# then visit http://localhost:8000
```

## What's real vs. placeholder

**Real content already in the site:**
- Logo (`assets/images/logo.png`) — used in the nav, hero, footer, About watermark, and a repeating brand marquee band
- Manager photo (`assets/images/manager.jpg`) — Ibrahim Khan, Managing Director, large photo card in the About section
- Real restaurant photography in `assets/images/gallery/` — dining hall, meeting/training hall, team lineup, signature platter, private dining event, happy guests — used in the Hero background, About section, Reservation panel, and Gallery
- Full menu — every item and price from your printed menu boards (`js/menu-data.js`)
- All 21 combo deals
- Address, phone (0604-568777 / 0334-4683344), WhatsApp, email, TikTok
- Tagline "Aap OK Krein Buss!"
- Google Maps embed pointed at "Shell Petroleum, Jampur, Dera Chungi" (verify the pin and swap for an exact Google Maps share link once you have one)

**Still placeholder — replace when ready:**
- Opening hours (search "Hours placeholder" in `index.html`)
- Restaurant story / mission copy in the About section
- 5 of the 6 "Signature Dishes" photos near the top are still stock (search `menu-data.js`'s `FEATURED` array) — swap in real dish photography when you have it; one (Mutton Siji + Afghani Pulao) already uses your real platter photo
- Customer testimonials (currently marked "Placeholder Guest")
- Facebook page URL (search currently links to a Facebook search; drop in the real page link once you have it)

## Editing the menu

Everything menu-related lives in `js/menu-data.js`:
- `MENU_ITEMS` — the full categorized menu (id + full/half price, or large/medium/small for pizza)
- `DEALS` — the 21 combo deals
- `FEATURED` — the 6 "Signature Dishes" shown near the top (these do carry real food photos, since only a handful are shown)

Add, remove, or reprice items there — the page re-renders itself from this file, no HTML editing required.

## Design notes

- Palette is pulled from your own brand materials (deep teal + gold + warm cream) rather than a generic black-and-gold restaurant template.
- The full menu is intentionally text-forward (no photo per line item) — with 120+ real items, a photo-per-dish approach either forces mismatched stock photos or huge load times. A dotted-leader "printed menu board" treatment (matching your own menu boards) reads as more premium at this scale, with real photography reserved for the six signature dishes and the gallery.
- Fonts: Fraunces (display), Manrope (body), Barlow Condensed (prices/labels/eyebrows) — loaded from Google Fonts.
- Fully responsive (mobile hamburger menu, stacking grids), keyboard-focus visible, and respects `prefers-reduced-motion`.

## Next steps for a real launch

1. Swap placeholder photography for real shots of the restaurant, dishes, and owner.
2. Fill in real opening hours and the About-section story.
3. Point the reservation form and newsletter form at a real backend or a service like Formspree if you want submissions emailed to you (currently frontend-only — it shows a success message but doesn't send anywhere).
4. Get a proper Google Maps share link for the exact building and swap the `src` on the `<iframe>` in the Contact section.
