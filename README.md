# UKRC — UK Recruitment Consultants website

Revamped website for [ukrcx.com](https://ukrcx.com/): **Connecting Education, Talent & Opportunities.**

A fast, responsive, single-page static site. It needs no build step: plain HTML, CSS and JavaScript.

## Structure

```
index.html          Page markup (hero, services, international students, about, approach, contact)
css/styles.css      All styling (brand tokens at the top)
js/main.js          Menu, preloader, scroll reveals, parallax, progress bar, 3D tilt, magnetic buttons, form → WhatsApp
assets/
  logo.svg          Full logo (mark + wordmark), for light backgrounds
  logo-white.svg    Full logo for dark backgrounds
  logo-mark.svg     Icon only
  mark-white.svg    Icon only, light version
  favicon.svg       Browser tab icon
```

## Brand colours

| Token     | Hex       | Use                     |
|-----------|-----------|-------------------------|
| Teal 900  | `#073B3E` | Footer, deep backgrounds |
| Teal 800  | `#0A4F52` | Headings, wordmark      |
| Teal 600  | `#0E7F7D` | Primary accents         |
| Teal 500  | `#1A9E9A` | Highlights              |
| Teal 50   | `#ECF8F7` | Soft backgrounds        |

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Any static host works (GitHub Pages, Netlify, Vercel, or uploading the files to your hosting).
