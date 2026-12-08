# SkillSpark — Modern Glassmorphism Landing Page Template

A sleek, responsive, dark-mode glassmorphism multi-page website template built with semantic HTML5, modern CSS3 custom properties, Tailwind utility helpers, and vanilla JavaScript. Designed for freelancing marketplaces, edtech startups, youth talent platforms, and SaaS landing pages.

---

## Key Features

- **Two Complete Pages:** Company landing page (`index.html`) and Talent / Teen page (`teen.html`).
- **Instant Rebranding:** All primary colors, surfaces, fonts, and 3D dimensions live in `:root` CSS variables at the top of `style.css`.
- **Zero Copyright Risks:** 100% original inline SVG placeholder logos for the brand, partner marquee, and press carousel — no third-party trademarks or external hotlinked images.
- **Interactive UI Components:**
  - Floating liquid-glass navbar with scroll shrink & mobile overlay menu
  - Infinite pause-on-hover partner logo marquee
  - 3D tilt-and-glow Mission & Vision cards
  - Scroll-reactive vertical progress timeline
  - Animated metric counters
  - Slide-up hover category grid
  - 3D perspective press carousel with auto-advance
  - Draggable & touch-enabled 3D showcase cuboid (`teen.html`)
- **Zero Build Step:** Open directly in any browser or deploy statically in seconds.

---

## Folder Structure

```text
├── index.html          # Main landing page (Company / Overview)
├── teen.html           # Secondary landing page (Talent / Teenlancers)
├── style.css           # Master stylesheet with :root theme variables
├── main.js             # Shared interactive scripts (navbar, timeline, counters, carousel, 3D cube)
├── images/
│   └── heroback.webp   # Full-page background texture (optional, easily swappable)
└── README.md           # Buyer documentation & deployment guide
```

> **Note:** If you are packaging this template for distribution, you only need `index.html`, `teen.html`, `style.css`, `main.js`, `README.md`, and `images/heroback.webp`. Any legacy unused logo subfolders inside `images/` are no longer referenced by the template and can be safely deleted before publishing.

---

## Quick Start (Local Preview)

1. Download and unzip the template folder.
2. Double-click `index.html` to open it in your browser, **or** open the folder in VS Code and run the **Live Server** extension for hot reload.

---

## Customization Guide

Every major section in `index.html` and `teen.html` is labeled with a `<!-- CUSTOMIZE: ... -->` HTML comment so you can find and edit content quickly using `Ctrl + F` / `Cmd + F`.

### 1. Change Theme Colors

Open `style.css` and edit the `:root` block at the very top of the file:

```css
:root {
    /* Brand & Accent Colors */
    --color-primary: #4ade80;          /* Main accent green */
    --color-primary-dark: #10b981;     /* Hover solid fill */
    --color-cta-start: #2bdc9c;        /* Primary button gradient start */
    --color-cta-end: #1fa2ff;          /* Primary button gradient end */

    /* Background & Surfaces */
    --color-bg-dark: #0b1120;
    --hero-bg-image: url('images/heroback.webp'); /* Set to 'none' for solid color */
}
```

### 2. Change Fonts

1. Replace the Google Fonts `<link>` in the `<head>` of `index.html` and `teen.html` with your chosen font (e.g., `Plus Jakarta Sans` or `Outfit`).
2. Update the font variables in `style.css`:

```css
:root {
    --font-primary: 'Plus Jakarta Sans', sans-serif;
    --font-heading: 'Plus Jakarta Sans', sans-serif;
}
```

### 3. Change Brand Name & Logo

- **Brand Name:** Use Find & Replace across `index.html` and `teen.html` to replace `SkillSpark` with your brand name.
- **Logo:** Inside `<nav id="navbar">`, either edit the inline `<svg>` inside `.brand-logo` or replace it with your own image:

```html
<a href="./index.html" class="brand-logo flex-shrink-0">
    <img src="images/your-logo.png" alt="Your Brand" class="h-10 w-auto">
</a>
```

### 4. Replace Partner & Press Logos

- **Partner Marquee (`.marquee-track`):** Replace the inline `<svg class="partner-logo-svg">` items with your own SVGs or `<img>` tags. Remember to mirror your changes in **both Set 1 and Set 2** so the infinite scroll loop stays seamless.
- **Featured In Carousel (`.carousel-container`):** Replace the inline `<svg>` badges inside each `.carousel-item` with your own press logos or `<img>` elements.

### 5. Update Counters & Showcase Cube

- **Animated Counters:** Change the `data-target` attribute on any `<h3 class="counter" data-target="4000">0</h3>` element.
- **3D Showcase Cube (`teen.html`):** Edit the `.cube-face` blocks (`front`, `right`, `back`, `left`) to insert product screenshots (`<img src="...">`) or your own video embed.

---

## Free Deployment Guide

### Option A: Deploy on Netlify (Fastest — 30 Seconds)

1. Create a free account at [netlify.com](https://www.netlify.com).
2. From your Netlify dashboard, click **Add new site** → **Deploy manually**.
3. Drag and drop your project folder directly onto the upload area.
4. Netlify immediately publishes your site with a free HTTPS URL (and lets you connect a custom domain for free).

### Option B: Deploy on GitHub Pages

1. Create a new public repository on [github.com](https://github.com).
2. Upload all template files (`index.html`, `teen.html`, `style.css`, `main.js`, and `images/`) to the repository root.
3. Go to **Settings** → **Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
5. Wait ~1 minute and visit `https://<your-username>.github.io/<your-repo-name>/`.

---

## Browser Support

Tested on modern Chrome, Edge, Firefox, and Safari (desktop and mobile). Uses standard CSS `backdrop-filter`, CSS Grid, Flexbox, and `IntersectionObserver`.
