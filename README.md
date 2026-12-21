# PhotoFolio

A photography portfolio of **Arpit Gupta**: nature, wildlife, sunsets, mandala art and digital
edits, presented in a filterable masonry gallery with a fullscreen viewer and light and dark
themes. Built with plain HTML, CSS and JavaScript — no framework and no build step.

**Live site:** [er-photofolio.netlify.app](https://er-photofolio.netlify.app/) (Netlify)

---

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Adding photos](#adding-photos)
- [Deployment](#deployment)

---

## Features

| Feature | What it does | Implemented in |
| --- | --- | --- |
| Hero slideshow | Three featured photos that cross-fade every 6 s, with dot navigation; pauses when the tab is hidden or reduced motion is on | `index.html` (`.hero`), `index.js` (*Hero slideshow*), `style.css` |
| Category filters | Chips for All, Mandala, Sunset, Nature, Editing and Wildlife, with photo counts and `aria-pressed` states | `index.js` (`renderFilters`, `applyFilter`), `style.css` |
| Masonry gallery | 35 photos in a CSS-columns masonry grid (3 → 2 → 1 columns); lazy-loaded thumbnails with fixed dimensions to avoid layout shift | `index.js` (`PHOTOS`, `renderGallery`), `style.css`, `images/low_images/` |
| Fullscreen lightbox | Opens the full-size photo in a native `<dialog>` with caption; closes on Escape, backdrop click or the close button; fades in once loaded | `index.html` (`#popup`), `index.js` (*Lightbox*), `images/high_images/` |
| Light / dark theme | Follows the OS until toggled, remembered in `localStorage`, applied before the first paint, animated with the View Transitions API | `index.html` (inline script), `index.js` (*Theme*), `style.css` |
| Sticky header | Gains a blurred background once the page scrolls | `index.js` (`updateHeader`), `style.css` |
| Contact section | E-mail and social links | `index.html` (`#contact`) |
| Accessibility | Skip link, labelled buttons, keyboard-friendly dialog, `prefers-reduced-motion` support | `index.html`, `index.js`, `style.css` |
| Responsive layout | Breakpoints at 900, 720 and 420 px; touch devices get always-visible captions | `style.css` |
| Link previews | Open Graph and Twitter Card tags with a 1200×630 preview card | `index.html`, `images/og-image.jpg` |
| Icons | Favicon (SVG and PNG) and home-screen icon | `images/favicon.svg`, `images/favicon.png`, `images/apple-touch-icon.png` |

---

## Tech stack

| Area | Technology |
| --- | --- |
| Markup | HTML5 (semantic landmarks, native `<dialog>`) |
| Styling | CSS3 (custom properties, CSS columns, `backdrop-filter`, View Transitions) |
| Behaviour | Vanilla JavaScript (ES2020+, no dependencies) |
| Fonts | Fraunces and Manrope (Google Fonts) |
| Icons | [Bootstrap Icons](https://icons.getbootstrap.com/) web font (jsDelivr CDN) |
| Local dev server | [`serve`](https://www.npmjs.com/package/serve), run on demand through `npx` (no install) |
| Hosting | Netlify (static files, no build) |

### Libraries and what they are used for

| Library | Used for | Where |
| --- | --- | --- |
| Bootstrap Icons 1.11 (CDN) | Arrow, theme, close and social icons | `index.html` (`<link>` and `bi-*` classes), `style.css` |
| Google Fonts: Fraunces, Manrope | Display headings and body text | `index.html` |
| `serve` (via `npx`) | Local static server for `npm start` | `package.json` |

---

## Project structure

```
photofolio/
├── images/
│   ├── high_images/          35 full-size photos, opened in the lightbox and hero
│   ├── low_images/           35 thumbnails shown in the gallery
│   ├── og-image.jpg          1200×630 link-preview card (LinkedIn, X…)
│   ├── favicon.svg, favicon.png
│   └── apple-touch-icon.png
├── index.html                Page markup, meta and Open Graph tags, pre-paint theme script
├── index.js                  Theme, header, hero slideshow, filters, gallery and lightbox
├── style.css                 Design tokens, light/dark themes, layout and animations
└── package.json              `npm start` script only (no dependencies)
```

---

## Getting started

Requirements: **Node.js 18+** (only for the local server). Opening `index.html` directly in a
browser also works.

```bash
npm start            # serves the site at http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm start` | Serves the folder with `serve` (downloaded on first run by `npx`) |

No install or build step is needed. On Windows PowerShell with script execution disabled, use
`npm.cmd start`.

---

## Adding photos

1. Add the full-size image to `images/high_images/` and a smaller thumbnail with the **same file
   name** to `images/low_images/`. Name it `<category><number>.jpg`, e.g. `sunset7.jpg`.
2. Add `["sunset7", width, height]` (the thumbnail's size) to `PHOTOS` in `index.js`.
3. For a new category, also add it to `CATEGORIES` in `index.js`.

---

## Deployment

- **Live URL:** https://er-photofolio.netlify.app/
- Netlify publishes the repository root as-is (no build command).
- **Link previews:** the Open Graph tags in `index.html` point at
  `https://er-photofolio.netlify.app/images/og-image.jpg`, the project's light thumbnail from the
  portfolio (`er-arpitgupta.github.io/src/assets/images/photofolio.webp`) scaled to 1200×630. If
  the domain changes, update the tags. After changing the tags or the image, refresh LinkedIn's
  cache with the [Post Inspector](https://www.linkedin.com/post-inspector/).
