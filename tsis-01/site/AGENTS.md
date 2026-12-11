# AGENTS.md — `site/` Portfolio Guidelines

## Project Scope

This folder (`tsis-01/site/`) contains a static, multilingual (English, Russian, Kazakh) personal portfolio website for **Dauren Kaztay**, a third-year Information Systems student at Kazakh-British Technical University (KBTU).

The site is designed for static hosting on InfinityFree over HTTPS with zero backend services, zero databases, zero external runtime dependencies, and zero visitor tracking.

## Repository Structure

- `site/index.html` — Semantic single-page HTML5 document covering Hero (with personal portrait), About Me, Education, Technical Skills, Selected Projects, Achievements, Hobbies & Interests, Beyond the Code photo gallery, Future Career Goals, Contact, Privacy Statement, and Footer.
- `site/styles.css` — Dark Bento Grid layout (`#101114` background, `#22252B` cards, `#B7F397` accent, `#F4F4F5` primary text), responsive rules from `320px` to `1920px`, asymmetric photo gallery grid, visible focus states, and `prefers-reduced-motion` support.
- `site/translations.js` — Translation dictionary (`window.PORTFOLIO_TRANSLATIONS`) for `en`, `ru`, and `kk`.
- `site/app.js` — Language controller, `?lang=` validation notice handling, `localStorage` persistence with graceful fallback, accessible mobile navigation drawer controller, and graceful missing-image fallback handler.
- `site/assets/` — Local SVG assets (`favicon.svg`, `monogram.svg`, `trajectory.svg`) and `site/assets/images/` for owner-supplied personal photographs (`portrait.jpg`, `photo-01.jpg`, `photo-02.jpg`, `photo-03.jpg`).
- `site/dauren_kaztay_portfolio_desktop/` and `site/dauren_kaztay_portfolio_mobile/` — Unmodified initial Google Stitch baseline exports from commit `33013dc` (do not edit or delete).

## Development and Testing Commands

Run commands from `tsis-01/`:

```bash
# Serve the site locally for manual and responsive testing
python3 -m http.server 8080 --directory site

# Run the assignment structure and static checks (do not modify tests/)
python3 tests/check_tsis.py

# Validate submission metadata format (do not modify tests/)
python3 tests/validate_submission.py
```

## Coding Conventions

- **Vanilla stack only:** Use plain HTML5, CSS3, and ES5-compatible vanilla JavaScript inside an IIFE (`'use strict'`). Do not introduce npm, React, Tailwind, build tools, or third-party CDN scripts/fonts.
- **Safe DOM updates:** Always update translated text via `textContent` and attributes via `setAttribute`. Never use `innerHTML`, `outerHTML`, or `insertAdjacentHTML`.
- **Separation of concerns:** Keep markup in `index.html`, presentation in `styles.css`, behaviour in `app.js`, and all human-readable localized strings in `translations.js`.
- **System typography:** Use system sans-serif and monospace font stacks to eliminate external font requests.
- **Accessibility:** Maintain semantic landmarks, heading hierarchy (`h1` -> `h2` -> `h3`), skip link, `:focus-visible` outlines, keyboard `Escape` handling for the mobile drawer, `aria-pressed` on language buttons, `aria-expanded` on the menu button, and translated `alt` and `aria-label` attributes.
- **No placeholders or fabricated facts:** Never invent unverified skills, project tech stacks, metrics, certificates, awards, or placeholder text. Do not use external photographs or generate artificial personal images.
- **Image fallback & layout stability:** Personal photographs must use `object-fit: cover`, rounded corners, translated `alt` text, and graceful fallback states when an image file is unavailable.

## Functional and Non-Functional Requirements

- **FR-01 to FR-10:** Display personal background, KBTU education and Software Engineering coursework, programming languages (`Python`, `Java`, `C++`), verified projects (`Scrawl`, `Telegram Notification Bot`), achievements, hobbies (`Football`, `Video Games`, `Game Development`), career goals (`Backend Development`, `Full-Stack Development`, `Game Development`), `kk`/`ru`/`en` switching, one-click section navigation, GitHub contact (`https://github.com/impflaus`), and privacy statement.
- **NFR-01 (Responsiveness):** Support viewport widths from `320px` to `1920px` without horizontal overflow.
- **NFR-02 (Usability):** Every main section is reachable from navigation; switching language preserves the current section/scroll position.
- **NFR-03 (Accessibility):** Keyboard-operable controls, visible focus indicators, `prefers-reduced-motion`, and informative `alt` text on every `<img>`.
- **NFR-04 & NFR-05 (Privacy & Security):** HTTPS-ready static site; no student IDs, private phone numbers, home addresses, grades, passwords, API keys, analytics, or authentication.
- **NFR-06 & NFR-07 (Performance & Maintainability):** Zero third-party runtime requests and cleanly separated `HTML` / `CSS` / `JS` / `translations` files.

## Acceptance Criteria

- **AC-01:** Education section presents KBTU, Information Systems (third-year student), Khodzhikov Lyceum No. 39, and Software Engineering coursework.
- **AC-02:** Technical Skills and Selected Projects sections present verified languages (`Python`, `Java`, `C++`), focus areas, `Scrawl`, and `Telegram Notification Bot` without placeholder cards.
- **AC-03:** Achievements, Hobbies & Interests, and Future Career Goals sections display only verified personal details.
- **AC-04:** Selecting `KK`, `RU`, or `EN` updates all text, navigation labels, image `alt` text, `aria-label`s, `<title>`, `<meta name="description">`, and `<html lang>` in place while keeping the visitor's current section.
- **AC-05:** Layout renders without horizontal scrolling across `320px`–`1920px`, including longer Russian and Kazakh navigation labels.
- **AC-06:** Contact links open `https://github.com/impflaus` safely with `rel="noopener noreferrer"`.
- **AC-07:** Privacy Statement accurately explains local-only `localStorage` usage, external GitHub links, and absence of application-level visitor data collection.

## Privacy and Security Constraints

- Never commit `.env` files, hosting credentials, API keys, student IDs, private phone numbers, home addresses, or academic grades.
- Never add tracking pixels, third-party analytics, login forms, or personal-data collection forms.
- Handle unavailable `localStorage` and unsupported language query parameters gracefully without throwing uncaught exceptions.
