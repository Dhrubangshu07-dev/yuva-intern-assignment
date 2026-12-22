# Dhrubangshu Saha Portfolio

A responsive editorial-style personal portfolio built with HTML, CSS and JavaScript.

The visual system follows the supplied editorial portfolio brief. Project previews are lightweight local SVG concept art, not screenshots of deployed applications.

## Run locally

Open `Dhrubangshu_Saha_Portfolio.html` directly in a browser, or serve the project with VS Code Live Server:

```text
npx serve .
```

## Deploy with GitHub Pages

1. Push this project to the repository's default branch.
2. Open **Settings > Pages** in GitHub.
3. Select **Deploy from a branch**.
4. Choose the default branch and `/ (root)`.
5. Save and wait for GitHub Pages to publish the site.

## Implemented interactions

- Dark/light theme and ambient scene-lighting preset, both persisted locally
- Sticky navigation with active-section tracking and a keyboard-operable mobile menu
- Responsive, action-reactive Three.js hero sculpture; pointer, scroll velocity, section focus,
  project focus, theme, ambient mode and form feedback update its pose or material
- Masked editorial hero reveal, chapter-heading line draws, timeline progression, and restrained
  project-media parallax with fine-pointer-only spotlight/tilt
- A lightweight ribbon vertex deformation follows scroll velocity and form feedback; the hero
  stage pauses off-screen and preserves its static SVG fallback
- WebGL-unavailable, data-saver and reduced-motion fallbacks
- Intersection Observer reveals and a transform-based experience timeline
- Accessible contact-form validation, clipboard email action and the existing email-app submission
- Back-to-top control with a scroll-progress ring

Enhancements load pinned ES modules from CDN: GSAP 3.12.5, ScrollTrigger 3.12.5, Lenis 1.1.20, and Three.js 0.170.0. CSS/IntersectionObserver fallbacks keep the page complete if a CDN enhancement is unavailable.

The dark theme uses `#080D16`, `#101722`, and `#151E2B` surfaces with `#F1F5F8` text and restrained `#78DFC1` / `#9CB6FF` accents. Light mode uses high-contrast neutral surfaces with darkened accent equivalents. Motion uses the shared `--ease-out`, `--dur-fast`, `--dur-normal`, and `--dur-slow` tokens.

The fixed portrait uses the supplied `assets/dhrubangshu-profile.jpeg`. Project preview artwork is local illustrative artwork, not screenshots; MediPulse implementation details and public project links remain unverified and are intentionally not invented.

## Pinned enhancements

- `gsap@3.12.5`
- `gsap@3.12.5/ScrollTrigger`
- `lenis@1.1.20`
- `three@0.170.0`

## Verification

- Browser-tested at 1440px, 1280px, 1024px, 768px, 390px and 360px; no horizontal overflow.
- Normal load has a ready WebGL canvas and no uncaught JavaScript or console errors.
- Simulated Three.js CDN failure and reduced motion both leave the static SVG scene visible.
- Checked mobile menu/Escape behavior, theme and ambient preference persistence, invalid-form summary/focus, clipboard copy, and back-to-top progress/scroll.
- Verified all local image references and in-page anchor targets.

