# Project 1 — Responsive Frontend Interface (Arché Studio)

A responsive frontend for a small design studio, built with pure HTML5, CSS3 and vanilla JavaScript — no frameworks — matching the DecodeLabs Project 1 brief.

## Files
- `index.html` — semantic markup (header/nav/main/article/footer landmarks)
- `style.css` — mobile-first styling with CSS Grid + Flexbox
- `script.js` — interactivity and simple state management

## How the brief's requirements are met

| Requirement | Where |
|---|---|
| Semantic HTML5 landmarks | `<header>`, `<nav>`, `<main>`, `<article>` (project cards), `<footer>` |
| Mobile-first strategy | Base CSS targets mobile; `min-width` media queries expand at 768px (tablet) and 1024px (desktop) |
| CSS Grid for macro layout | `.hero-grid`, `.project-grid`, `.process-grid`, `.about-grid`, `.contact-grid` |
| Flexbox for micro components | Nav list, buttons, hero actions, footer nav |
| Fluid typography | `clamp()` on `h1`, `h2`, `h3` |
| 2025 palette (Mocha Mousse / Ethereal Blue / Moonlit Grey) | CSS custom properties in `:root` |
| Max 2 font families, 3 weights | Montserrat (600/700/800) for headings, Roboto (400/500/700) for body |
| JS state & interactivity | Mobile nav toggle, project category filter, scroll-based header shadow, form validation |
| Accessibility (WCAG-leaning) | Skip link, visible focus states, `aria-expanded`/`aria-live`, reduced-motion support, labelled form fields |

## Run it
Just open `index.html` in a browser — no build step or server required.

## Ideas to extend it further
- Swap the placeholder gradient thumbnails for real project images
- Wire the contact form to an actual backend/email service
- Add a dark-mode toggle using the same CSS custom properties
