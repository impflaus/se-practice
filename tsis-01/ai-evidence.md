# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Google Stitch; model not displayed |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Original design brief and initial generation. Response transcribed from screenshots; linked screen labels were truncated in the interface. |

### Prompt

```text
Create a modern, premium personal portfolio website for Dauren Kaztay, a university student at KBTU.
PROJECT OBJECTIVE
Build a professional personal portfolio that presents the student's educational background, technical skills, academic projects, achievements, interests and future career goals.
DESIGN DIRECTION


Use a modern Bento Grid layout with cards of different sizes.

Dark, minimalist and professional visual style.

Background color: #101114.

Card background: #22252B.

Accent color: #B7F397.

Primary text color: #F4F4F5.

Modern sans-serif typography with strong visual hierarchy.

Rounded cards, subtle borders and generous spacing.

Smooth hover effects and subtle animations.

Avoid excessive gradients, visual clutter and unnecessary decorations.

Make the website visually distinctive rather than using a generic portfolio template.
WEBSITE STRUCTURE
Create a single-page website containing the following sections:


Home / Hero — name, short professional introduction and a View Projects button.

About Me — personal background and interests.

Education — university, major, previous school and completed academic courses.

Technical Skills — programming languages, tools and technologies.

Selected Projects — cards containing project titles, descriptions and technologies.

Achievements — verified academic and personal accomplishments.

Hobbies and Interests.

Future Career Goals.

Contact — link to GitHub: https://github.com/impflaus.

Privacy Statement.

Footer.
MULTILINGUAL SUPPORT
Support three complete languages:


Kazakh (kk)

Russian (ru)

English (en)
Include a visible language switch in the header. Switching languages must preserve the current section and update all visible content, navigation labels, buttons, metadata and the HTML lang attribute.
Store translations separately from the HTML layout. Save the selected language preference using localStorage, with graceful fallback if storage is unavailable.
RESPONSIVE DESIGN


Desktop: multi-column Bento Grid.

Tablet: adaptive two-column layout.

Mobile: single-column card layout.

Support viewport widths from 320px to 1920px.

No horizontal scrolling.

Accessible mobile navigation.

Keep all content available on smaller screens.
TECHNICAL REQUIREMENTS
Use vanilla HTML5, CSS3 and JavaScript.
Organize the implementation into:


index.html

styles.css

app.js

translations.js

assets/
Use semantic HTML, accessible navigation, keyboard-friendly controls, visible focus states, sufficient color contrast, UTF-8 encoding and alternative text for informative images.
Include graceful error handling for unsupported language values and unavailable browser storage.
Respect prefers-reduced-motion.
Avoid unnecessary external dependencies.
The website must work on static InfinityFree hosting over HTTPS without a backend, database or build process.
PRIVACY AND SECURITY
Do not publish student IDs, home addresses, private phone numbers, academic grades, certificates, personal documents or credentials.
Do not invent personal achievements, skills, educational details or projects.
Only use the provided verified personal information. Leave unknown personal content clearly marked for the owner to complete during the subsequent review.
Do not include authentication, tracking scripts or a contact form that collects personal information.
Use original graphical elements or appropriately licensed resources.
DELIVERABLE
Generate a complete functional website with desktop and mobile layouts, consistent visual design and maintainable source code.
Include all required sections and functional language switching, not just a visual mockup.
```

### Response

```text
I have built the responsive Bento Grid portfolio for Dauren Kaztay in @Dauren Kaztay — Portfol... and @Dauren Kaztay — Portfol... with full Kazakh (kk), Russian (ru), and English (en) language switching, dark minimalist styling (#101114 / #22252B / #B7F397 / #F4F4F5), and all eleven requested sections using only verified details (KBTU and GitHub @impflaus) with unverified sections clearly marked for owner review.

Next, you can replace the owner-review placeholders in the separate translations file with your verified degree program, coursework, technical skills, projects, and achievements.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

Draft evaluation for student confirmation: The initial design provided a useful foundation for the portfolio. The owner-review placeholders and generated code still required further work before the website could be released.

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | Antigravity — Gemini 4 Hydrogen High |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Original Stitch baseline, commit 33013dc, project requirements and verified personal content. |

### Prompt

```text
Act as a frontend developer working on my TSIS #01 Personal Portfolio assignment.

Repository: impflaus/se-practice
Branch: tsis-01
Working directory: tsis-01/site/

The original Google Stitch output has already been committed unchanged in commit 33013dc.

Read the requirements and architecture from tsis-01/report.md and the design files in tsis-01/design/.

Use the existing desktop code.html as the implementation baseline. Preserve the original dark Bento Grid design. Do not redesign the website from scratch.

## Task 1. Refactoring

Create the following structure:

- site/index.html
- site/styles.css
- site/app.js
- site/translations.js
- site/assets/favicon.svg
- site/README.md
- site/AGENTS.md

Extract the existing inline CSS and JavaScript into separate files. Preserve the existing functionality and responsive layout.

Use vanilla HTML, CSS and JavaScript. Do not introduce React, Tailwind, npm, a backend or a database.

## Task 2. Personal content

Use only the following verified personal information:

- Full name: Dauren Kaztay
- University: Kazakh-British Technical University (KBTU)
- Major: Information Systems
- Year: Third-year student
- Previous school: Khodzhikov Lyceum No. 39
- Completed coursework: Software Engineering
- Programming languages: Python, Java, C++
- Interests: Football, video games and game development
- Career interests: Backend Development, Full-Stack Development and Game Development
- GitHub: https://github.com/impflaus

About Me:
I am a third-year Information Systems student at KBTU. I am interested in software development, particularly backend technologies and game development. Outside university, I enjoy football and video games.

Project 1 — Scrawl:
A social networking and messaging platform inspired by Threads, designed for communication and interaction between KBTU students.

Project 2 — Telegram Notification Bot:
A Telegram bot designed to automatically deliver important notifications from email and other platforms, helping users stay informed without constantly checking multiple services.

Achievements:
- Web application development: Experience developing Scrawl, a social networking and messaging platform.
- Notification automation: Development of a Telegram bot for delivering important notifications.

Do not invent awards, certificates, work experience, project metrics, additional skills or project technology stacks.

Remove the third placeholder project card.

## Task 3. Multilingual functionality

Provide complete and consistent translations in English, Russian and Kazakh.

Translate all personal content, section titles, navigation labels, buttons, accessibility labels, informative image alt text, page title, metadata and applicable validation or error messages.

Maintain the current section when switching languages.

Preserve localStorage language preferences and graceful fallback when storage is unavailable.

## Task 4. Quality improvements

- Remove all Owner review badges.
- Remove all placeholder text and unused placeholder-related styles and translation keys.
- Remove unnecessary duplicated code.
- Fix the missing favicon.
- Ensure every main section is accessible through navigation.
- Use system fonts instead of external Google Fonts to avoid unnecessary third-party requests.
- Preserve keyboard accessibility and visible focus indicators.
- Support screen widths from 320px to 1920px.
- Ensure navigation does not overflow on smaller screens or with longer Russian and Kazakh labels.
- Preserve prefers-reduced-motion support.
- Use safe DOM textContent updates instead of inserting untrusted HTML.
- Ensure the privacy statement accurately describes localStorage, external links and the absence of application-level visitor data collection.
- Do not introduce analytics, authentication or personal-data collection forms.

## Task 5. Documentation

Create site/README.md describing:

- Project overview
- Technology stack
- File structure
- Local startup instructions
- InfinityFree deployment instructions
- Dependencies and reused component licences
- Known limitations

Create site/AGENTS.md describing:

- Project scope
- Repository structure
- Development and testing commands
- Coding conventions
- Functional and non-functional requirements
- Acceptance criteria
- Privacy and security constraints

## Restrictions

- Work only inside tsis-01/site/.
- Do not change the original commit history.
- Do not modify the provided checker scripts.
- Do not write the student's personal reflection.
- Do not fabricate test results, AI exchanges or review decisions.
- Do not commit or push automatically.
- Do not deploy the website yet.
- Do not modify unrelated laboratory assignments.

After implementation, provide a summary of changed files, actual improvements, remaining issues and any checks actually performed.

Keep the result ready to run locally and deploy on static InfinityFree hosting.
```

### Response

```text
Refactored and populated the static portfolio in `tsis-01/site/` from the baseline in code.html while keeping the dark Bento Grid layout (`#101114` / `#22252B` / `#B7F397` / `#F4F4F5`) and leaving all files outside `tsis-01/site/` untouched.

### **Files Created in `tsis-01/site/`**

- index.html — Semantic single-page HTML5 markup referencing local styles, scripts, and SVG assets.
- styles.css — Extracted Bento Grid CSS with system font stacks, responsive breakpoints (`320px`–`1920px`), visible `:focus-visible` states, and `prefers-reduced-motion` support.
- translations.js — Complete `en`, `ru`, and `kk` translations for personal details, sections, navigation, buttons, `aria-label`s, image `alt` texts, metadata, and validation/status messages.
- app.js — Safe `textContent`/`setAttribute` DOM updater, `?lang=` query validation notice, `localStorage` persistence with graceful fallback, screen-reader live announcement, and accessible mobile drawer controls.
- favicon.svg, monogram.svg, trajectory.svg — Extracted local SVG assets replacing inline `data:image/svg+xml;base64,...` strings and fixing the missing favicon.
- README.md — Overview, stack, file structure, local server startup, InfinityFree deployment guide, dependencies/licences, and known limitations.
- AGENTS.md — Scope, repository structure, commands, coding conventions, FR/NFR summary, acceptance criteria, and privacy/security rules.

### **Improvements Applied**

- **Verified content only:** Added Dauren Kaztay's verified details (KBTU, Information Systems, third-year student, Khodzhikov Lyceum No. 39, Software Engineering coursework, `Python`, `Java`, `C++`, Scrawl, Telegram Notification Bot, achievements, hobbies, career interests, and `https://github.com/impflaus`) without inventing metrics, tech stacks, awards, or certificates.
- **Placeholder & badge cleanup:** Removed all `Owner review` badges, `[To be completed by owner...]` placeholders, the third placeholder project card, `.owner-badge`, `.placeholder-box`, and `.edu-value-muted`.
- **Full navigation & overflow protection:** Added all 10 main sections (`#hero`, `#about`, `#education`, `#skills`, `#projects`, `#achievements`, `#hobbies`, `#goals`, `#contact`, `#privacy`) to both `.primary-nav` and `#mobile-nav`, with flex-wrapping on desktop, 2-column drawer grid at `>= 480px`, and tightened header spacing below `380px` for `en`, `ru`, and `kk`.
- **Privacy & zero external requests:** Removed Google Fonts links so no third-party requests are made on load, and updated the Privacy Statement to accurately cover local-only `localStorage`, external GitHub links, and zero application-level visitor data collection.

### **Checks Performed**

- `node --check site/translations.js && node --check site/app.js`: passed with exit code `0` after the final edit.
- `python3 tests/check_tsis.py`: ran after the final edit; all website checks **`W1`–`W6` passed** (`W1` entry + README, `W2` clean & 0.2 MB, `W3` no student ID/phone leak, `W4` `AGENTS.md` topics, `W5` `en`/`kk`/`ru`, `W6` UTF-8/`<title>`/`alt`). Checks `E1`–`E2`, `A1`, `L4`, and `L7`–`L15` failed as expected because evidence screenshots, AI exchanges, and report sections outside `site/` were intentionally left untouched.
- Node translation/DOM validation scripts: passed `98` translation keys across `en`/`ru`/`kk`, `91` HTML `data-i18n*` bindings, `7` local asset checks, and `6` mocked DOM scenarios (default `en`, switching to `kk` and restoring from `localStorage`, invalid `?lang=fr` fallback notice + re-translation + dismissal, `localStorage` exception fallback, and mobile menu `Escape` focus return). Note: the mocked DOM test ran just before adding notice cleanup in `#runtime-notice-close`, after which `node --check` and `check_tsis.py` were re-run.

### **Remaining Issues / Next Steps**

- **Live browser & HTTP verification:** Local socket binding (`127.0.0.1:18080`) was blocked by the sandbox (`PermissionError: [Errno 1] Operation not permitted`), so rendered pixel widths, scroll-position preservation, and `320px`–`1920px` overflow were not inspected in a live browser yet. Run `python3 -m http.server 8080 --directory site` locally and verify desktop/mobile rendering across `KK`, `RU`, and `EN`.
- **Deployment & report tasks:** Capture screenshots into `evidence/`, fill `report.md`, `ai-evidence.md`, and `submission.yml`, deploy runtime files to InfinityFree over HTTPS, and commit/push when ready.
```

### My evaluation

<!-- Write below this line -->

Draft evaluation for student confirmation: The proposed refactoring preserved the original design and improved source code organization. I reviewed the personal content, tested the website locally, verified multilingual functionality and checked the responsive layout before deployment.

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Antigravity — Gemini 4 Hydrogen High |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Existing portfolio, local photo paths, multilingual requirements and the unchanged Selected Projects section. |

### Prompt

```text
Improve the existing personal portfolio by integrating personal photographs into the current dark Bento Grid design.

Preserve the existing visual identity, colors, typography, content and functionality.

Requirements:

1. Replace the abstract monogram in the Hero profile card with a large personal portrait.
2. Add a new Bento Grid section titled "Beyond the Code" after the Hobbies & Interests section.
3. Display three personal photographs in an asymmetric, visually attractive photo gallery.
4. Use the following local images:
   - assets/images/portrait.jpg
   - assets/images/photo-01.jpg
   - assets/images/photo-02.jpg
   - assets/images/photo-03.jpg
5. Use rounded corners, object-fit: cover and subtle hover animations.
6. Make the gallery fully responsive on desktop, tablet and mobile.
7. Translate the gallery title and image accessibility labels into English, Russian and Kazakh.
8. Implement graceful fallback for missing images.
9. Preserve the existing language switcher, navigation and accessibility features.
10. Add the new gallery to the navigation menu.
11. Do not use external photographs or generate artificial personal images.
12. Keep the Selected Projects section unchanged. Do not add project screenshots.
13. Do not modify existing project descriptions or personal information.
14. Update the site documentation to reflect the new image assets.

The gallery should feel like a natural part of the existing premium Bento Grid design, not a separate photo album.

Work only inside tsis-01/site/.

Do not commit, push or deploy automatically.
```

### Response

```text
Integrated the Hero portrait and the **Beyond the Code** asymmetric Bento photo gallery inside `tsis-01/site/`, preserving the existing dark Bento Grid identity, personal details, and `Selected Projects` section.

### **Changed Files**

- index.html — Replaced the Hero monogram with `.portrait-frame` referencing `./assets/images/portrait.jpg`, added the `#gallery` (**Beyond the Code**) section after `#hobbies` with `./assets/images/photo-01.jpg`, `./assets/images/photo-02.jpg`, and `./assets/images/photo-03.jpg`, added `#gallery` to both desktop and mobile navigation, and left `#projects` unchanged.
- styles.css — Added shared `.media-frame` / `.media-img` / `.media-fallback` styling (`border-radius: var(--radius-inner)`, `object-fit: cover`, subtle hover zoom disabled under `prefers-reduced-motion`), `.portrait-frame` (`4 / 3`, `object-position: center top`), and responsive `.gallery-bento` rules (1-column mobile, 2-column tablet with featured top span, 12-column desktop with `7`-column 2-row featured photo + two `5`-column stacked photos).
- translations.js — Added complete `en`, `ru`, and `kk` translations for `nav.gallery`, `hero.portraitLabel`, `hero.portraitAlt`, `hero.portraitFallback`, and `gallery.*` (`title`, `subtitle`, `regionLabel`, `photo1Alt`–`photo3Alt`, `photoFallback`).
- app.js — Added `initMediaFallbacks()` to detect image load failures (`error` events and `img.complete && img.naturalWidth === 0`) and toggle `.is-missing` with accessible localized fallback UI instead of broken image icons.
- site/assets/images/.gitkeep — Created the `assets/images/` directory ready for your real photographs (`portrait.jpg`, `photo-01.jpg`, `photo-02.jpg`, `photo-03.jpg`) without generating artificial images.
- README.md & AGENTS.md — Updated file structure, deployment instructions, known limitations, and conventions to reflect the new image assets and fallback behaviour.

### **Checks Performed**

- `node --check site/translations.js && node --check site/app.js`: passed with exit code `0`.
- Node verification script: passed across `108` translation keys in `en`/`ru`/`kk`, verified all 4 `./assets/images/*.jpg` bindings, confirmed `#projects` contains no screenshots or changes, and verified `initMediaFallbacks()` transitions in a mocked DOM (`complete && naturalWidth === 0`, `error`, and `load` recovery).
- `python3 tests/check_tsis.py`: passed all website checks **`W1`–`W6`** (`site/index.html`, `site/README.md`, `site/AGENTS.md`, `0.2 MB` clean directory, `en`/`kk`/`ru`, UTF-8, `<title>`, and `alt` attributes on all images).

### **Next Steps**

- Place your actual JPEG photographs at `site/assets/images/portrait.jpg`, `site/assets/images/photo-01.jpg`, `site/assets/images/photo-02.jpg`, and `site/assets/images/photo-03.jpg`, then verify the live layout and missing-image fallback in a browser via `python3 -m http.server 8080 --directory site`.
```

### My evaluation

<!-- Write below this line -->

Draft evaluation for student confirmation: The gallery implementation preserved the existing visual identity and project descriptions. I added my own photographs, tested the responsive layout and verified image loading and multilingual accessibility labels in the browser.

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | ChatGPT — GPT-6.2 |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Retrospective consultation prepared on 2026-12-11; the question below is a reconstructed topic, not a recovered original prompt. The answer is from the later consultation in this chat. |

### Prompt

```text
Evaluate my portfolio testing results: 31 executed tests, 30 passed, nine testing categories and Lighthouse performance scores of 99 desktop and 86 mobile.
```

### Response

```text
The reported results cover nine testing categories with 31 executed tests and 30 successful outcomes. The historical logo failure should remain documented because it demonstrates the debugging process. The Lighthouse results satisfy the performance target, but independent usability testing remains incomplete.
```

### My evaluation

<!-- Write below this line -->

Draft evaluation for student confirmation: The reported results provide useful evidence of functional coverage and performance, while the missing independent usability test remains a limitation that should be disclosed.

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | ChatGPT — GPT-6.2 |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Retrospective consultation prepared on 2026-12-11 using T-22 and T-24; reconstructed question, not a recovered original prompt. Answer from the later consultation in this chat. |

### Prompt

```text
Explain why the header logo displayed a broken image indicator when loading failed and how an error event listener and CSS can resolve this problem.
```

### Response

```text
The existing media fallback function handles portrait and gallery containers but does not cover the header logo. Adding an image error listener and hiding the failed logo through CSS prevents a broken image indicator. Regression test T-24 confirmed the correction according to the reported results.
```

### My evaluation

<!-- Write below this line -->

Draft evaluation for student confirmation: The proposed explanation matches the recorded defect and correction. The historical failed test and later successful regression test provide evidence of the specific improvement.

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | ChatGPT — GPT-6.2 |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Retrospective consultation prepared on 2026-12-11 using the deployed portfolio and recorded limitations; reconstructed question, not a recovered original prompt. Answer from the later consultation in this chat. |

### Prompt

```text
Review the security, accessibility, responsiveness and maintainability decisions of my deployed static portfolio website and identify remaining limitations.
```

### Response

```text
The static architecture is appropriate for the portfolio requirements. Separate translation files improve maintainability, HTTPS protects transmitted information, and the absence of authentication and collection forms reduces application complexity. Remaining limitations include JavaScript-dependent navigation and incomplete independent usability testing.
```

### My evaluation

<!-- Write below this line -->

Draft evaluation for student confirmation: The review highlights appropriate architectural choices without claiming the website has no remaining risks. Independent testing and accessibility improvements remain useful future work.
