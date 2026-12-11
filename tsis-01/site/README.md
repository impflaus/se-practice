# Dauren Kaztay — Personal Portfolio (`site/`)

## Project Overview

This directory contains the static personal portfolio website for **Dauren Kaztay**, a third-year Information Systems student at Kazakh-British Technical University (KBTU). The site presents verified educational background, programming languages, projects, achievements, personal interests, career goals, public GitHub contact information, and a privacy statement in **English (`en`)**, **Russian (`ru`)**, and **Kazakh (`kk`)** using a dark Bento Grid layout.

## Technology Stack

- **Markup:** Semantic HTML5 (`index.html`)
- **Styling:** Vanilla CSS3 (`styles.css`) using CSS Grid, Flexbox, CSS custom properties, system fonts, and `prefers-reduced-motion` support
- **Logic:** Vanilla ES5-compatible JavaScript (`app.js`) for safe DOM translation updates, query-parameter validation, `localStorage` persistence with graceful fallback, and accessible mobile navigation
- **Internationalization:** Centralized translation dictionary (`translations.js`) supporting `en`, `ru`, and `kk`
- **Assets:** Local inline-free SVG graphics (`assets/favicon.svg`, `assets/trajectory.svg`) and personal JPEG photographs placed in `assets/images/` (`portrait.jpg`, `photo-01.jpg`, `photo-02.jpg`, `photo-03.jpg`) with graceful missing-image fallback handling in JavaScript

No build step, package manager, framework, backend server, or database is required.

## File Structure

```text
site/
├── index.html                           # Single-page semantic HTML structure
├── styles.css                           # Dark Bento Grid styles and responsive breakpoints
├── app.js                               # Language switching, storage fallback, and mobile nav controller
├── translations.js                      # Complete EN, RU, and KK translation dictionaries
├── assets/
│   ├── favicon.svg                      # Site favicon and header monogram mark
│   ├── monogram.svg                     # Legacy geometric monogram SVG asset
│   ├── trajectory.svg                   # Career trajectory graphic
│   └── images/
│       ├── portrait.jpg                 # Personal portrait in Hero profile card (owner-supplied)
│       ├── photo-01.jpg                 # Featured photo in "Beyond the Code" gallery (owner-supplied)
│       ├── photo-02.jpg                 # Second photo in "Beyond the Code" gallery (owner-supplied)
│       └── photo-03.jpg                 # Third photo in "Beyond the Code" gallery (owner-supplied)
├── README.md                            # Project documentation and deployment guide
├── AGENTS.md                            # Agent instructions, conventions, and acceptance criteria
├── dauren_kaztay_portfolio_desktop/     # Original baseline Stitch desktop export (kept unchanged)
└── dauren_kaztay_portfolio_mobile/      # Original baseline Stitch mobile export (kept unchanged)
```

## Local Startup Instructions

You can serve `site/` locally with any static HTTP server from the `tsis-01/` directory:

```bash
cd tsis-01
python3 -m http.server 8080 --directory site
```

Then open `http://localhost:8080` in a browser.

To test unsupported-language fallback handling locally, open `http://localhost:8080/?lang=fr` or switch languages using the header `KK / RU / EN` controls.

## InfinityFree Deployment Instructions

1. Log in to the InfinityFree Client Area and open **File Manager** (or connect via FTP using the account credentials in the InfinityFree dashboard — never store credentials in Git).
2. Navigate to your domain's `htdocs/` directory (for example, `dauren-portfolio.xo.je/htdocs/`).
3. Upload the deployable runtime files from `site/` while preserving the folder structure:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `translations.js`
   - `assets/favicon.svg`
   - `assets/trajectory.svg`
   - `assets/images/portrait.jpg`
   - `assets/images/photo-01.jpg`
   - `assets/images/photo-02.jpg`
   - `assets/images/photo-03.jpg`
   *(The `dauren_kaztay_portfolio_desktop/` and `dauren_kaztay_portfolio_mobile/` baseline archive folders, `README.md`, and `AGENTS.md` do not need to be uploaded to `htdocs/`.)*
4. Enable **HTTPS** for your subdomain in the InfinityFree dashboard (Free SSL Certificate / Cloudflare or InfinityFree SSL) and verify that `https://` loads cleanly without mixed-content warnings.
5. Test all three languages (`KK`, `RU`, `EN`), internal anchor links, external GitHub links, and mobile responsiveness (`320px`–`1920px`) on the live URL.

## Dependencies and Reused Component Licences

- **Runtime dependencies:** None (`none`). No npm packages, CSS frameworks, external font CDNs, icon libraries, or tracking scripts are loaded.
- **Fonts:** Native OS system font stacks (`system-ui`, `-apple-system`, `Segoe UI`, `Roboto`, `ui-monospace`, etc.) are used instead of third-party web fonts.
- **Visual assets:** Custom SVG graphics (`assets/*.svg`) created for this portfolio; personal photographs in `assets/images/` (`portrait.jpg`, `photo-01.jpg`, `photo-02.jpg`, `photo-03.jpg`) owned by the student; baseline HTML/CSS layout derived from the student's Google Stitch prototype in commit `33013dc`.

## Known Limitations

- **Client-side translation:** Language switching relies on JavaScript (`translations.js` + `app.js`). When JavaScript is disabled, the page remains readable in its default English (`en`) HTML markup.
- **Static contact model:** Contact is provided via the public GitHub profile (`https://github.com/impflaus`) rather than an interactive contact form, so direct on-site messaging is intentionally omitted to avoid backend requirements and visitor data collection.
- **Browser storage scope:** Language preference is saved per browser via `localStorage`; in private browsing modes or environments that block `localStorage`, the selected language applies only to the current session.
- **No dynamic project feed:** Project cards are static entries rather than fetched dynamically from the GitHub API, avoiding external API rate limits and third-party network requests.
- **Owner-supplied personal photos:** Personal photographs (`assets/images/portrait.jpg`, `photo-01.jpg`, `photo-02.jpg`, `photo-03.jpg`) must be provided locally by the portfolio owner before deployment; if any image is absent or fails to load, a localized fallback card is shown instead of a broken image icon.
