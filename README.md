# IMDAD — website

Static site for IMDAD (إمداد) — petroleum derivatives supply. No build step, no dependencies.

## Files
- `index.html` — all page content (bilingual EN/AR via `data-en` / `data-ar` attributes)
- `styles.css` — brand styles, responsive layout, RTL support
- `script.js` — language toggle, mobile nav, scroll reveal
- `favicon.svg` — gold oil-drop mark

## Brand
- Ink `#0E0E0C` · Gold `#C8902F` · Gold-light `#DDA94A` · Cream `#F4F0E6`
- Type: IBM Plex Sans (Latin) + IBM Plex Sans Arabic (loaded from Google Fonts)

## Run locally
Just open `index.html` in a browser. Or serve it:
```
python3 -m http.server 8000
```
then visit http://localhost:8000

## Editing content
All text lives in `index.html`. Each translatable element carries both languages:
```html
<h1 data-en="Reliable supply..." data-ar="إمداد موثوق...">Reliable supply...</h1>
```
Edit both attributes to change copy. The `data-en` value should match the visible text.

## Placeholders to replace
Numbers (1.2M MT, 15+ partners, ISO 9001), phone, email (`info@imdad.ae`) and the product
list are placeholders — swap in the real figures and your actual product mix.
