# FlowPro Plumbing Co. — Website

A complete, modern plumbing company website built with plain **HTML, CSS and JavaScript**. No frameworks, no build step — just open it in a browser.

## Pages

| File | Description |
|------|-------------|
| `index.html` | Home — hero, services, why-us, process, cost estimator, recent work, reviews slider, FAQ |
| `services.html` | All 9 services with category filtering + transparent pricing table |
| `about.html` | Company story, values, team, certifications |
| `contact.html` | Booking form with validation, contact details, service areas |

## Folder structure

```
plumber-website/
├── index.html
├── services.html
├── about.html
├── contact.html
├── css/
│   └── style.css      ← all styling (responsive, mobile-first breakpoints)
├── js/
│   └── main.js        ← menu, slider, FAQ, estimator, form validation, etc.
└── README.md
```

## How to run

1. Unzip the folder.
2. Double-click `index.html` — or for best results, serve it locally:
   - VS Code: install the **Live Server** extension, right-click `index.html` → *Open with Live Server*.
   - Or in a terminal: `npx serve .` / `python -m http.server`

## Features

- Fully responsive (desktop, tablet, mobile) with a slide-down mobile menu and sticky "Call Now" button on phones
- Interactive cost estimator on the home page
- Auto-playing review slider with arrows, dots and touch swipe
- FAQ accordion, animated stat counters, scroll-reveal animations
- Service category filtering on the services page
- Booking form with inline validation and a success state
- SEO meta descriptions, semantic HTML, ARIA labels

## Customising

- **Business name / phone / email / address:** search-and-replace `FlowPro`, `(555) 014-2860`, `hello@flowproplumbing.com` across the HTML files.
- **Colours:** edit the CSS variables at the top of `css/style.css` (`--navy`, `--blue`, `--accent`).
- **Prices:** update the service cards in the HTML and the `basePrices` object in `js/main.js` (estimator).
- **Images:** photos are loaded from Unsplash. Replace the `images.unsplash.com` URLs with your own photos for a real business.
- **Booking form:** submissions are simulated in `js/main.js`. Connect it to a form service (Formspree, Netlify Forms) or your own backend where marked in the code.

## Deploying

Drag the folder into Netlify, Vercel, GitHub Pages or any web host — it is a static site, so it works anywhere.
