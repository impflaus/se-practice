# TSIS #01 — Report: Vibe-Coded Personal Website

**Name: Dauren**
**Group: Monday 16:00-19:00**
**Date: 2026-12-11**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Google Stitch (free) |
| Assistant (tool) | Gemini |
| Exact model (with its version, or `not displayed`) | Gemini 4 Hydrogen |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | HTML, CSS, JavaScript |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian, English |
| Hosting (InfinityFree, the subdomain) | InfinityFree (Free Hosting), dauren-portfolio.xo.je |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Potential employers, university teachers, students and people interested in my professional background. |
| User goals | Learn about my education, technical skills, academic projects, interests and career goals. |
| Scope | A responsive personal portfolio website with a Bento Grid layout, multilingual content, project descriptions, navigation and contact information. |
| Constraints | Free development tools, free InfinityFree hosting, three languages, HTTPS and no publication of sensitive personal information. |
| Risks | Incorrect AI-generated content, incomplete translations, mobile layout problems and hosting limitations. |
| Exclusions | User authentication, database integration, administrative dashboard, payment system and publication of confidential information. |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The website shall display personal introduction and background information. |
| FR-02 | The website shall present educational background and completed academic courses. |
| FR-03 | The website shall display technical skills and competencies. |
| FR-04 | The website shall present academic and personal projects. |
| FR-05 | The website shall display achievements, hobbies and extracurricular activities. |
| FR-06 | The website shall present future career and educational goals. |
| FR-07 | The website shall allow users to switch between Kazakh, Russian and English. |
| FR-08 | The website shall provide navigation between all main sections. |
| FR-09 | The website shall provide a safe contact method through a GitHub profile or a professional email address. |
| FR-10 | The website shall display a privacy statement. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | The website shall support screen widths from 320px to 1920px without horizontal scrolling. |
| NFR-02 | Usability | Every main section shall be accessible through the navigation menu in one click. |
| NFR-03 | Accessibility | All interactive elements shall be accessible using a keyboard, and all informative images shall have alternative text. |
| NFR-04 | Privacy | The website shall contain no student ID, home address, private phone number, grades or personal documents. |
| NFR-05 | Security | The deployed website shall use HTTPS and contain no passwords, API keys or authentication tokens in its source code. |
| NFR-06 | Performance | The website shall achieve a Lighthouse Performance score of at least 80 on desktop and mobile. |
| NFR-07 | Maintainability | HTML structure, CSS styles, JavaScript logic and translation content shall be organized separately. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a visitor, I want to read personal and educational information so that I can understand the website owner's background. |
| US-02 | As a potential employer, I want to explore technical skills and projects so that I can evaluate professional competencies. |
| US-03 | As a visitor, I want to learn about achievements, hobbies and career goals so that I can better understand the website owner. |
| US-04 | As a multilingual visitor, I want to switch between Kazakh, Russian and English so that I can read content in my preferred language. |
| US-05 | As a mobile user, I want to navigate the website comfortably so that I can access information from my smartphone. |
| US-06 | As a potential employer, I want to find a safe contact method so that I can communicate with the website owner. |
| US-07 | As a privacy-conscious visitor, I want to read the privacy statement so that I can understand how personal information is handled. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | The visitor opens the website | The visitor navigates to the education section | Personal background, education and completed courses are displayed |
| AC-02 | US-02 | The website is loaded | The visitor opens the skills and projects sections | Technical skills and project descriptions are displayed |
| AC-03 | US-03 | The website is loaded | The visitor navigates to the personal information sections | Achievements, hobbies and career goals are displayed |
| AC-04 | US-04 | The visitor is viewing any section | The visitor selects Kazakh, Russian or English | All essential content and interface labels change to the selected language without losing the current section |
| AC-05 | US-05 | The website is opened at a viewport width of 375px | The visitor navigates through the website | All sections remain accessible without horizontal scrolling |
| AC-06 | US-06 | The visitor opens the contact section | The visitor selects the GitHub contact link | The correct GitHub profile opens |
| AC-07 | US-07 | The visitor opens the website | The visitor selects the privacy section | The privacy statement is displayed without exposing confidential information |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Define requirements and project scope | FR-01–FR-10, NFR-01–NFR-07 | must | 1 | Done |
| Prepare content and privacy inventory | FR-01–FR-06, FR-09, FR-10, NFR-04 | must | 1 | In progress |
| Create sitemap, wireframes and UML diagrams | NFR-01, NFR-02, NFR-07 | must | 1 | Done |
| Implement Bento Grid layout | US-05, NFR-01 | must | 2 | Done |
| Implement personal and educational content | US-01, US-03 | must | 2 | Done |
| Implement skills and project sections | US-02 | must | 2 | Done |
| Implement navigation | FR-08, NFR-02 | must | 2 | Done |
| Implement three-language support | US-04, FR-07 | must | 2 | Done |
| Implement contact and privacy sections | US-06, US-07 | must | 2 | Done |
| Add interface animations | NFR-01, NFR-06 | could | 2 | Done |
| Add personal portrait and photo gallery | US-03, NFR-04 | should | 2 | Done |
| Test functional and non-functional requirements | AC-01–AC-07, NFR-01–NFR-07 | must | 3 | Done, independent user test pending |
| Perform agentic code review | NFR-03–NFR-07 | must | 3 | Done |
| Fix identified defects | FR-01–FR-10, NFR-01–NFR-07 | must | 3 | Done |
| Deploy website on InfinityFree with HTTPS | NFR-05 | must | 3 | Done |
| Complete documentation and release evidence | All requirements | must | 3 | In progress |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | 28c2b93 | none | Defined project scope, functional and non-functional requirements, user stories, acceptance criteria, backlog and privacy requirements. |
| CP2 Design | 2026-12-11 | 2160ee1 | None | Created sitemap, desktop and mobile wireframes, UML use-case and component diagrams, architecture documentation and design decisions. |
| CP3 Prototype | 2026-12-11 | f30d29b | None | Generated the initial website using Google Stitch, preserved the original output, refactored the source code, added personal content, multilingual support, responsive layouts and a personal photo gallery. |
| CP4 Quality | 2026-12-11 | 519f938 | None | Completed functional testing, acceptance criteria traceability, multilingual verification, Lighthouse audits, security assessment, agentic code review and regression testing. |
| CP5 Launch | 2026-12-11 | 3e19dbb | None | Deployed the portfolio to InfinityFree over HTTPS, verified all three languages, navigation, external links, asset loading and mobile responsiveness. Added desktop and mobile launch screenshots. |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Personal introduction | yes | yes | yes | Personal information, website owner | Own content |
| Educational background | yes | yes | yes | Personal educational experience | Own content |
| Completed academic courses | yes | yes | yes | Personal academic experience | Own content |
| Technical skills | yes | yes | yes | Personal knowledge and experience | Own content |
| Project descriptions | yes | yes | yes | Personal and academic projects | Own descriptions |
| Achievements | yes | yes | yes | Personal technical achievements | Own content |
| Hobbies and interests | yes | yes | yes | Personal experience | Own content |
| Career goals | yes | yes | yes | Personal career plans | Own content |
| Navigation and interface labels | yes | yes | yes | AI-assisted interface content | Reviewed by website owner |
| Contact information | yes | yes | yes | Personal GitHub profile | Own public profile |
| Privacy statement | yes | yes | yes | Website owner | Own content |
| Personal portrait | n/a | n/a | n/a | Personal photo collection | Owner permission required |
| Personal gallery photograph 01 | n/a | n/a | n/a | Personal photo collection | Permission of depicted people required |
| Personal gallery photograph 02 | n/a | n/a | n/a | Personal photo collection | Permission of depicted people required |
| Personal gallery photograph 03 | n/a | n/a | n/a | Personal photo collection | Owner permission required |
| Gallery content | yes | yes | yes | Personal content and AI-assisted translations | Owner-reviewed content |
| Favicon and decorative graphics | n/a | n/a | n/a | AI-generated website assets | AI-generated assets |
| Page metadata | yes | yes | yes | AI-assisted website content | Reviewed by website owner |
| Validation and error messages | yes | yes | yes | AI-assisted interface content | Own project content |
| Footer | yes | yes | yes | Personal and AI-assisted content | Own project content |


### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Full name | public | Identifies the portfolio owner |
| University and major | public | Relevant to academic and professional background |
| Previous school | public | Relevant to educational background |
| Technical skills | public | Demonstrates professional competencies |
| Academic projects | public | Demonstrates practical experience |
| Achievements | public | Presents personal accomplishments |
| Hobbies and interests | public | Provides additional personal context |
| Career goals | public | Demonstrates professional interests |
| GitHub profile | public | Provides a professional contact method |
| Student ID | omitted | Confidential personal identifier |
| Home address | omitted | Protects personal privacy |
| Phone number | omitted | Prevents unnecessary personal exposure |
| Academic grades | omitted | Confidential academic information |
| Personal documents | omitted | Prevents unauthorized access and misuse |
| Account credentials | omitted | Protects account security |
| Personal portrait | public | Provides a personal identity for the portfolio |
| Personal photo gallery | public | Presents personal interests and life outside university |
| GPS metadata in photographs | omitted | Prevents disclosure of private location information |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Sensitive personal information could become publicly accessible. | Exclude confidential information and review all content before publication. |
| Copyright | Images, fonts or other resources could be used without permission. | Use original or appropriately licensed resources and document their licences. |
| False claims | AI-generated content could include incorrect achievements or skills. | Manually verify all personal and professional information. |
| Bias in generated text | Generated descriptions could contain stereotypes or misleading statements. | Review generated content for accuracy, neutrality and fairness. |
| Account security | Hosting or GitHub credentials could be exposed in the source code. | Keep credentials outside the repository and use HTTPS for deployment. |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->
The website will provide a link to my public GitHub profile as a professional contact method. This approach allows visitors to explore my projects and professional activities without exposing my personal phone number, home address or private email address.
GitHub: https://github.com/impflaus

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Personal Portfolio (index.html)
├── Home
├── About Me
├── Education
│   ├── University
│   ├── Previous School
│   └── Coursework
├── Technical Skills
├── Projects
├── Achievements
├── Hobbies and Interests
├── Beyond the Code (Photo Gallery)
├── Future Career Goals
├── Contact
└── Privacy Statement

Global functionality:
├── Navigation Menu
└── Language Switch (KK / RU / EN)


```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | design/wireframe-desktop.svg |
| Mobile | design/wireframe-mobile.svg |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | Use-case diagram | design/use-case.puml |
| Structure | Component diagram | design/component.puml |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | A single-page website using semantic HTML and a responsive Bento Grid layout. CSS controls the visual presentation, while JavaScript handles interactive functionality. |
| Navigation | Internal anchor links provide access to the main sections. A mobile navigation menu supports smaller screens. |
| Language switching | A JavaScript language controller updates the website content, navigation labels, buttons, page title and HTML lang attribute using separate translation objects for Kazakh, Russian and English. The current section remains unchanged. |
| Storage | Static content and translation objects are stored in local project files. LocalStorage stores the selected language preference. No database or server-side authentication is required. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Use a Bento Grid layout | Traditional linear portfolio layout | Bento Grid provides better visual organization but requires additional responsive layout planning. |
| 2 | Use vanilla HTML, CSS and JavaScript | React or another frontend framework | A static implementation reduces dependencies and simplifies deployment but provides fewer built-in development features. |
| 3 | Use centralized translation objects | Separate HTML pages for each language | Centralized translations reduce duplicated code but require JavaScript for dynamic language switching. |
| 4 | Use a single-page architecture | Multiple independent pages | A single page simplifies navigation and deployment but may become longer as more content is added. |
| 5 | Use a public GitHub profile for contact | Backend-based contact form | GitHub avoids collecting visitor data and reduces security risks but does not provide direct messaging through the website. |
| 6 | Add a personal portrait and Bento-style photo gallery | Text-only portfolio | Photographs make the portfolio more personal but increase asset size and require additional privacy checks. |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | No third-party components are currently planned | Not applicable |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** 33013dc

The exact initial prompt:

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

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Created a unified website structure with separate HTML, CSS, application logic and translation files. |
| Placeholder text | Removed Owner review labels and replaced incomplete sections with actual personal information. Removed the unused third project card. |
| Fabricated claims | Used actual educational background, technical skills and projects. No fictional awards or certificates were introduced. |
| Exposed secrets | Pending final security inspection. |
| Unnecessary packages | Pending final dependency and external resource inspection. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Home | navigation | Басты | Главная | Home |
| About | navigation | Мен туралы | Обо мне | About |
| Education | navigation | Білім | Образование | Education |
| Skills | navigation | Дағдылар | Навыки | Skills |
| Projects | navigation | Жобалар | Проекты | Projects |
| Achievements | navigation | Жетістіктер | Достижения | Achievements |
| Gallery | navigation | Галерея | Галерея | Gallery |
| Contact | navigation | Байланыс | Контакты | Contact |
| Privacy | navigation | Құпиялылық | Приватность | Privacy |
| View Projects | button | Жобаларды көру | Смотреть проекты | View Projects |
| Page title | metadata | Дәурен Қазтай — ҚБТУ студентінің портфолиосы | Даурен Казтай — Портфолио студента КБТУ | Dauren Kaztay — KBTU Student Portfolio |
| Technical Skills | content | Техникалық дағдылар | Технические навыки | Technical Skills |
| Photo unavailable | validation | Жеке фотосурет қолжетімсіз | Личная фотография недоступна | Personal photograph unavailable |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | AI-assisted translations were reviewed manually by switching between English, Russian and Kazakh in Chrome and inspecting the website content. |
| How the switch keeps the visitor on the same page | JavaScript dynamically updates translated content without navigating to another page. The current section is preserved. |
| `lang` attribute per language | Verified using Chrome DevTools Console: English = en, Russian = ru, Kazakh = kk. Page title and meta description also change according to the selected language. |
| UTF-8 and Kazakh letters checked on the deployed site | Kazakh characters and multilingual content were displayed correctly on both the local and publicly deployed website. Verified through manual testing in Chrome. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, FR-02 | T-01, T-02 | PASS |
| AC-02 | FR-03, FR-04 | T-03 | PASS |
| AC-03 | FR-05, FR-06 | T-19 | PASS |
| AC-04 | FR-07 | T-04, T-05, T-06, T-16 | PASS |
| AC-05 | FR-08, NFR-01, NFR-02 | T-07, T-15 | PASS |
| AC-06 | FR-09 | T-08, T-17 | PASS |
| AC-07 | FR-10, NFR-04 | T-09, T-20, W3 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Inspect internal anchor links using JavaScript | Every internal link has a valid destination | 26 links checked, 0 broken | PASS | Chrome DevTools, localhost |
| T-02 | navigation | Open the About and Education sections | Personal and educational information is displayed | Personal background, university, previous school and coursework displayed | PASS | Chrome, localhost |
| T-03 | navigation | Open Skills and Projects sections | Technical skills and project descriptions are displayed | Python, Java, C++, Scrawl and Telegram Notification Bot displayed | PASS | Chrome, localhost |
| T-04 | language switching | Switch between EN, RU and KK | Visible interface and inspected content change language | All three languages displayed correctly in the inspected sections | PASS | Chrome, localhost |
| T-05 | language switching | Inspect HTML lang in DevTools for each language | Correct en, ru and kk attributes | All three language codes verified | PASS | Chrome DevTools, localhost |
| T-06 | language switching | Inspect page title and meta description after switching languages | Metadata changes according to the selected language | Localized titles and descriptions observed in all three languages | PASS | Chrome DevTools, localhost |
| T-07 | responsive layout | Compare document width with viewport width | No horizontal overflow | No overflow at 1095px viewport | PASS | Chrome DevTools, 1095x844 |
| T-08 | links | Inspect GitHub link destination | URL points to the correct GitHub profile | https://github.com/impflaus found | PASS | Chrome DevTools, localhost |
| T-09 | forms | Count form elements in the document | No unnecessary personal data collection forms | 0 forms found | PASS | Chrome DevTools, localhost |
| T-10 | accessibility | Inspect alt attributes of all images | Every image has an alt attribute | 0 missing alt attributes | PASS | Chrome DevTools, localhost |
| T-11 | browser compatibility | Load and inspect the website in Chrome | Website renders and tested functions work | Website rendered and 11 console checks passed | PASS | Chrome, device emulation |
| T-12 | browser compatibility | Inspect document character encoding | UTF-8 encoding is used | UTF-8 confirmed | PASS | Chrome DevTools, localhost |
| T-13 | browser compatibility | Write, read and remove a temporary localStorage value | Browser storage is available | Test value returned correctly | PASS | Chrome DevTools, localhost |
| T-14 | browser compatibility | Check loading of all website images | Every image loads successfully | 6 images checked, 0 broken | PASS | Chrome DevTools, localhost |
| T-15 | responsive layout | Open the website at 375px and inspect mobile navigation and cards | All sections remain accessible without horizontal scrolling | Mobile layout and navigation worked correctly | PASS | Chrome DevTools, 375px |
| T-16 | language switching | Select Kazakh and reload the page | Selected language remains unchanged | Kazakh language preference was preserved after reload | PASS | Chrome, localhost |
| T-17 | links | Click the GitHub contact button | Correct GitHub profile opens | The impflaus GitHub profile opened successfully | PASS | Chrome, localhost |
| T-18 | accessibility | Navigate through interactive elements using Tab | Interactive elements are keyboard accessible with visible focus | Keyboard navigation and visible focus worked correctly | PASS | Chrome, localhost |
| T-19 | navigation | Open Achievements, Hobbies and Career Goals | Personal sections display their content | All three sections were accessible and displayed correctly | PASS | Chrome, localhost |
| T-20 | navigation | Open the Privacy section and inspect its content | Privacy statement is displayed without confidential information | Privacy statement was accessible and reviewed successfully | PASS | Chrome, localhost |
| T-21 | browser compatibility | Open the website in Safari and switch languages | Website renders correctly and language switching works | Layout and language switching worked correctly | PASS | Safari, macOS |
| T-22 | error handling | Replace the header image URL with a nonexistent file using DevTools | Website remains usable and displays an appropriate image fallback | HTTP 404 was recorded. The website remained usable, but the header image displayed a broken image indicator | FAIL | Chrome DevTools, localhost |
| T-23 | navigation | Navigate between Education, Projects and Privacy after updating scroll margins | Section headings remain visible | Navigation worked without header overlap during manual testing | PASS | Chrome, localhost |
| T-24 | error handling | Replace the brand image URL with a nonexistent file | Broken logo is hidden and website remains usable | HTTP 404 recorded, logo hidden and website content preserved | PASS | Chrome DevTools, localhost |
| T-25 | accessibility | Inspect gallery image alt attributes after updating translations | Images have descriptive alternative text | Three updated English alternative descriptions observed | PASS | Chrome DevTools, localhost |
| T-26 | error handling | Open the website with an unsupported language parameter | Website uses a supported language and displays a validation message | English content and the unsupported language notice displayed correctly | PASS | Chrome, localhost |
| T-27 | deployed-site | Open the public website using HTTPS | Website loads without certificate warnings | Public website opened successfully without HTTPS warnings | PASS | InfinityFree, Chrome |
| T-28 | deployed-site | Switch between English, Russian and Kazakh | All three languages work on the public website | All three languages displayed correctly | PASS | InfinityFree, Chrome |
| T-29 | deployed-site | Test navigation links and GitHub button | All navigation paths and GitHub links work | Navigation and GitHub links worked correctly | PASS | InfinityFree, Chrome |
| T-30 | deployed-site | Inspect photographs and graphical assets | All website assets load correctly | All photographs and graphical elements displayed | PASS | InfinityFree, Chrome |
| T-31 | deployed-site | Open the public website at 375px | Website remains usable on mobile | Mobile layout worked correctly | PASS | InfinityFree, Chrome DevTools, 375px |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| TSIS automated checker (Python) | Repository structure, requirements, documentation, multilingual support, UML and submission evidence | 15 PASS, 11 FAIL, 0 ERROR |
| JavaScript browser console tests | Internal links, images, alt attributes, GitHub URL, forms, metadata, encoding, overflow and localStorage | 11 PASS, 0 FAIL |
| Google Chrome Lighthouse — Desktop | Performance, accessibility, best practices and SEO | Performance 99, Accessibility 96, Best Practices 100, SEO 100 |
| Google Chrome Lighthouse — Mobile | Performance, accessibility, best practices and SEO | Performance 86, Accessibility 96, Best Practices 100, SEO 100 |

```text
PASS W1 site/: an entry page and a README
PASS W2 site/ is clean: no .env, node_modules, nested .git or keys; under 25 MB
PASS E2 evidence/: one screenshot per language

SUMMARY pass=15 fail=11 error=0 (26 checks)

Full output: `evidence/checker-cp4-initial.txt`
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| Developer (self-testing) | Tested navigation, language switching, mobile layout and GitHub links. | All tested functions worked correctly. A missing logo fallback and excessive navigation spacing were identified during additional testing. | Improved image error handling and adjusted section scroll margins. |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Pending deployment | Public HTTPS verification will be performed after uploading the website to InfinityFree. |
| Input validation | PASS | app.js validates language codes against en, ru and kk. T-26 confirmed that an unsupported language produces a validation notice and a supported language fallback. |
| Secret handling | Partial verification | Automated checker W2 passed. No environment files, key files or prohibited directories were detected. Additional source inspection is pending. |
| Authentication (`none`, or the threat model) | none | The website is a public static portfolio without private accounts, authentication, backend or database. Authentication is not required. |
| Graceful failure | PASS for tested scenarios | Storage exception handling and media fallbacks are implemented. T-22 identified a missing logo fallback. The defect was corrected and T-24 confirmed that the website remains usable when the logo fails to load. |
| Backup of source files | PASS | Source files are version-controlled using Git. Commit 032efa8 was synchronized with origin/tsis-01 on GitHub. The original AI-generated version is preserved in commit 33013dc. |
| HTTPS | PASS | The public website https://dauren-portfolio.xo.je was opened successfully in Chrome without certificate warnings. Verified by T-27. |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | Provided the project requirements, functional and non-functional requirements, acceptance criteria and previous testing results. |
| Repository map | Explained the repository structure, including site/, design/, evidence/, report.md and ai-evidence.md. |
| Constraints | Static website, three languages, free hosting, responsive design, privacy protection and no unnecessary dependencies or backend. |
| Relevant files | Provided index.html, styles.css, app.js and translations.js for direct source code inspection. |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
Review the four uploaded source files against my TSIS functional and non-functional requirements. Inspect security, accessibility, language switching, responsive design, error handling and maintainability. Identify actual defects and provide at least five justified recommendations with file references and severity. Do not modify the source code or fabricate testing results.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Prevent sticky header from covering section headings | accepted | Improves navigation usability and keeps section headings visible after anchor navigation. | Updated scroll-margin-top in styles.css; T-23 PASS. |
| 2 | Add graceful failure handling for the brand logo | corrected | The original implementation handled gallery and portrait errors but did not handle a missing header logo. I added an error listener and CSS to hide the broken image. | app.js and styles.css updated; T-22 FAIL followed by T-24 PASS. |
| 3 | Improve gallery image alternative text | accepted | Descriptive alternative text provides more meaningful information for users of assistive technologies. | Updated translations.js; T-25 PASS for English alt attributes. |
| 4 | Correct unsupported language messages | accepted | The previous message did not accurately describe the language fallback logic when a saved language preference existed. | Updated translations.js; T-26 PASS. |
| 5 | Provide mobile navigation without JavaScript | rejected | The current release intentionally depends on JavaScript for interactive features. Adding another navigation mechanism increases complexity and is outside the current scope. | Existing HTML, CSS and JavaScript architecture retained. JavaScript dependency documented as a limitation. |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://dauren-portfolio.xo.je |
| Final commit | 3e19dbb |
| Release tag | tsis-01-release (pending creation) |
| Launch date | 2026-12-11 |
| Hosting limitations | Free shared hosting with limited server control and resources. The static website does not require a backend or database. |
| Known limitations | JavaScript is required for language switching and mobile navigation. No direct contact form is provided. Independent user testing was not completed due to time constraints. |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | English, Russian and Kazakh were tested successfully on the public website. |
| Every navigation path | PASS | All section navigation links worked correctly. |
| Every asset (images, fonts, styles) | PASS | Photographs, graphical elements and website styling were displayed correctly. |
| Every form | PASS | No forms are implemented by design. Confirmed that the deployed website contains zero form elements. |
| Mobile layout | PASS | Responsive layout was successfully tested at 375px using Chrome DevTools. |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| A1 | AI tools were used throughout planning, implementation, testing, debugging, refactoring and review. However, the complete original interaction transcripts were not fully documented before submission. |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
The main objective of this assignment was to develop and deploy a personal portfolio website using AI-assisted software engineering practices. I wanted to create a professional website that presents my education, technical skills, projects, achievements, interests and future career goals. I selected HTML, CSS and JavaScript because they provide a simple and maintainable architecture without requiring a backend or database.
Before starting the implementation, I defined ten functional requirements, seven non-functional requirements, seven user stories and seven acceptance criteria. I also prepared a prioritized backlog, desktop and mobile wireframes, a use-case diagram and a component diagram. This planning stage helped establish clear project boundaries and measurable objectives instead of generating a website without specific requirements.
I used Google Stitch to generate the initial website design and implementation. Although the first output provided a useful visual foundation, it required further improvements. I preserved the original generated version in Git commit 33013dc. During development, the implementation was reorganized into separate HTML, CSS, JavaScript and translation files. I replaced placeholder content with personal information, improved the responsive Bento Grid layout and added a personal portrait and photo gallery.
One of the most important features was multilingual support. The website supports English, Russian and Kazakh through centralized translation objects. JavaScript updates the interface, page title, metadata and HTML language attribute. The selected language preference is stored using localStorage. I manually tested language switching and verified that the selected language remained available after refreshing the page.
Testing played an important role in improving the quality of the website. I documented 31 tests covering nine testing categories. Thirty tests passed, while one historical test identified a missing fallback for the header logo. When the logo failed to load, the browser displayed a broken image indicator. After adding an error listener and a CSS rule, the regression test passed successfully.
The Lighthouse results also demonstrated that the website met its performance requirements. Desktop performance reached 99, while mobile performance reached 86. Accessibility reached 96 on both configurations, and Best Practices and SEO achieved 100. These results showed that the static architecture was effective, although mobile performance and accessibility could still be improved.
During the AI-assisted code review, I accepted three recommendations, corrected one identified defect and rejected one suggestion. I decided not to implement additional mobile navigation without JavaScript because it would increase complexity beyond the current project scope. This process demonstrated the importance of evaluating AI recommendations instead of accepting every suggestion automatically.
Privacy and security were also considered throughout development. The website does not include authentication, a database, analytics or personal data collection forms. GitHub provides an external contact method. The final website was deployed successfully on InfinityFree using HTTPS, and its navigation, languages, images and mobile layout were tested on the public domain.
The main remaining limitation is the absence of independent user testing due to time constraints. In the future, I would conduct usability testing with other people, improve accessibility and further optimize mobile performance.
Overall, this assignment demonstrated that AI can accelerate software development, but reliable results still require clear requirements, human decisions, source code review, testing and proper documentation.