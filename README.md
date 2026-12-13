# Portfolio — Enosh John Cooper

A single-page personal portfolio built with plain HTML, CSS and JavaScript. It presents the author as a "programmer-writer": longform essays, an interactive algorithm visualizer, project case studies, a bookshelf with notes, a digital garden, synthesized ambient audio, and a contact section, all in one page with three reading themes.

There is no build step, no package manager and no backend. Open `index.html` in a browser and it runs.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Objectives](#objectives)
3. [Key Features](#key-features)
4. [Technologies Used](#technologies-used)
5. [Folder Structure](#folder-structure)
6. [Installation and Setup](#installation-and-setup)
7. [Environment Variables and Configuration](#environment-variables-and-configuration)
8. [How to Run the Project](#how-to-run-the-project)
9. [Usage Instructions](#usage-instructions)
10. [Screenshots](#screenshots)
11. [Database Structure](#database-structure)
12. [API Documentation](#api-documentation)
13. [Customizing the Content](#customizing-the-content)
14. [Future Improvements](#future-improvements)
15. [Limitations](#limitations)
16. [Contributing](#contributing)
17. [License](#license)

---

## Project Overview

This repository contains the source of a personal portfolio website titled *"Enosh John Cooper — Software Engineer & Essayist"*. The page is divided into sections reachable from a sticky header:

| Nav label | Section id | Content |
|---|---|---|
| (hero) | `#hero` | Introduction, focus-audio player card, "currently reading" card, daily axiom card |
| Essays | `#essays` | Four essays with category filters and a full-screen reader |
| Algorithmic Lab | `#dsa-lab` | Step-by-step algorithm visualizer plus a LeetCode summary |
| Works | `#projects` | Four project case studies |
| The Library | `#bookshelf` | Six books with a notes drawer |
| Garden | `#digital-garden` | Four short "axiom" cards |
| Audio | `#music-lounge` | Ambient sound generator and listening lists |
| Correspondence | `#contact` | Email, visitor stamp, social links, contact form |

All page content (text, essays, book notes) is written directly into `index.html` and `script.js`.

## Objectives

Based on the page's own copy and structure, the site aims to:

- Present the author's work as a software engineer and writer in one place.
- Show algorithmic thinking through an interactive visualizer instead of only listing problems.
- Offer a distraction-free reading experience for longform essays.
- Stay dependency-free: vanilla HTML, CSS and JavaScript, with sound generated in the browser rather than streamed (the footer states it is "built with pure semantic HTML, vanilla CSS & Web Audio").

## Key Features

**Theming**
- Three themes: Obsidian (default, dark), Parchment (light) and Sepia Study (dark, warm).
- The chosen theme is saved in `localStorage` and restored on the next visit.

**Navigation and utilities**
- Sticky header with a mobile menu toggle and smooth scrolling between sections.
- Command palette opened with `Ctrl+K` / `⌘K` (also the `?` key, the header button, the hero button, or the footer "Shortcuts" button). It lists 15 commands that open essays, jump to sections, switch theme, copy the email, or stamp the guestbook. Arrow keys move, `Enter` runs, `Esc` closes.
- Live clock in Indian Standard Time (`Asia/Kolkata`); the hero date shows the current month and year in the same time zone.
- Toast notifications for actions such as copying the email or changing theme.
- Interactive dotted background drawn on a `<canvas>`: dots near the mouse pointer grow and change color.

**Essays**
- Four essays that can be filtered by category (All, Systems & Architecture, Algorithms & Math, Craft & Philosophy, Typography & Tools).
- Reader modal with a reading-progress bar, `A-` / `A+` font-size controls (0.9rem to 1.5rem), and "margin note" side boxes.

**Algorithmic Lab**
- Visualizer for four algorithms: Quick Sort, Binary Search, Two Pointers Partitioning (even numbers moved to the left, odd to the right) and Bubble Sort.
- Controls: Shuffle (new random array of 14 values), Step, and Run/Pause (one step every 280 ms).
- Live counters for comparisons and swaps, a status message per step, and a code panel showing the invariant and complexity for the selected algorithm.
- Each algorithm is implemented as a JavaScript generator that yields one visual state per step.
- Static LeetCode summary cards: 172 Easy, 295 Medium, 107 Hard (574 total).

**Library**
- Six book cards. Clicking a card (or the "On The Desk" hero card, which opens *Designing Data-Intensive Applications*) opens a drawer with a quote and three lessons.

**Daily Invariant card**
- A "Cycle" button steps through four stored quotes. The cards are cycled manually; they do not change by date.

**Audio (Web Audio API, no audio files)**
- Focus synthesizer: four triangle-wave oscillators forming an A-minor-7 chord, with a slow vibrato.
- Ambient soundboard with three independent toggles: Gentle Rain, Ocean Waves, Vinyl Static, generated from filtered noise.

**Contact section**
- Copy-email buttons (hero and contact section) using the Clipboard API.
- Visitor "Stamp Page" counter, stored in `localStorage` (starts at 142).
- Contact form with name, email, subject and message fields. See [Limitations](#limitations): the form does not send anything.

**Accessibility attributes present in the markup**
- `role="dialog"` / `aria-modal` / `aria-hidden` on the three modals, `aria-live` on the toast, and `aria-label` on icon-only buttons.

## Technologies Used

| Area | Technology |
|---|---|
| Markup | HTML5 (semantic elements) |
| Styling | CSS3 with custom properties (design tokens per theme), `@keyframes` animations, media queries at 1024 px and 768 px |
| Scripting | Vanilla JavaScript (ES6+: generators, template literals, spread, arrow functions) |
| Graphics | Canvas 2D API (background grid) |
| Audio | Web Audio API (oscillators, noise buffers, biquad filters, gain nodes) |
| Storage | Browser `localStorage` |
| Browser APIs | Clipboard API, `Intl.DateTimeFormat`, `requestAnimationFrame` |
| Fonts | Google Fonts: Newsreader, Plus Jakarta Sans, JetBrains Mono (loaded from the CDN in `index.html`) |

No frameworks, libraries, bundlers or package manifests are used.

## Folder Structure

```text
Portfolio/
├── index.html    # Page structure, all section content, modal containers (1,089 lines)
├── style.css     # Theme tokens, layout, components, responsive rules (2,601 lines)
├── script.js     # All behaviour, essay/book/axiom data, visualizer, audio (1,459 lines)
└── docs/
    └── screenshots/   # PNG images used in this README
```

How the pieces connect:

- `index.html` loads `style.css` in the `<head>` and `script.js` at the end of `<body>`.
- `script.js` runs on `DOMContentLoaded` and initializes, in order: theme engine, ambient canvas, live clock, essays, algorithm sandbox, bookshelf, axiom cycler, command palette, focus audio player, ambient soundboard, contact form and stamp, navigation.
- Essay bodies live in the `ESSAYS_DB` object and book notes in `BOOKS_DB`, both in `script.js`. The command palette entries are in `PALETTE_INDEX`.

## Installation and Setup

**Prerequisites**

- A modern web browser with support for ES6, Canvas and the Web Audio API.
- An internet connection if you want the Google Fonts to load. Without it the page falls back to Georgia (serif) and system sans-serif or generic monospace fonts.
- Optional: Git, to clone the repository. Optional: Python 3 (or any static file server) if you prefer to serve the files over HTTP.

**Get the code**

```bash
git clone https://github.com/Chromez12/Portfolio.git
cd Portfolio
```

There are no dependencies to install.

## Environment Variables and Configuration

None. The project has no `.env` file, configuration files or build settings.

Values that are hard-coded in the source if you want to change them:

| What | Where |
|---|---|
| Default theme (`obsidian`) and theme list | `THEMES` in `script.js`, `data-theme="obsidian"` on `<html>` in `index.html` |
| Clock / date time zone (`Asia/Kolkata`) | `initLiveClock()` in `script.js` |
| `localStorage` keys: `enosh_portfolio_theme`, `enosh_visitor_stamps_count` | `script.js` |
| Visualizer array size (14) and step delay (280 ms) | `generateArray(14)` and `playVisualizer()` in `script.js` |
| Contact email address | `index.html` (`mailto:` link) and `copyEmailDirect()` in `script.js` |

## How to Run the Project

**Option 1: open the file directly**

Double-click `index.html`, or open it from your browser's File > Open menu.

**Option 2: serve it locally (optional)**

From the project folder:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>. Any other static server works the same way.

## Usage Instructions

| Task | How |
|---|---|
| Switch theme | Click the theme button in the header (cycles Obsidian → Parchment → Sepia Study) |
| Open the command palette | `Ctrl+K` / `⌘K`, or press `?` when not typing in a field |
| Read an essay | Click an essay title or "Read Essay & Marginalia"; close with the X button or a click outside the reader |
| Filter essays | Click a filter tab above the essay grid |
| Run the visualizer | Choose an algorithm, click **Run Visualizer** (click again to pause), or click **Step** to advance one step. **Shuffle** creates a new array. Changing the algorithm also generates a new array |
| Read book notes | Click a book card or the "On The Desk" card |
| Cycle the daily axiom | Click **Cycle →** on the "Daily Invariant" card |
| Play sound | Use the play button in the hero card for the chord synthesizer, and the three toggle buttons in the Audio section for ambient sounds. Browsers only start audio after a user click, which is how the page works |
| Copy the email | Use the copy buttons in the hero or Correspondence section |

## Screenshots

### Hero (Obsidian theme)

![Hero section](docs/screenshots/01-hero.png)

### Essays

![Essays section](docs/screenshots/02-essays.png)

### Essay reader

![Essay reader modal](docs/screenshots/03-essay-reader.png)

### Algorithmic Lab

![Algorithm visualizer mid-run](docs/screenshots/04-algorithmic-lab.png)

### Library notes drawer

![Book notes drawer](docs/screenshots/05-library-notes.png)

### Command palette (`Ctrl+K` / `⌘K`)

![Command palette](docs/screenshots/06-command-palette.png)

### Parchment theme

![Parchment theme](docs/screenshots/07-parchment-theme.png)

### Mobile view (390 px wide)

<img src="docs/screenshots/08-mobile.png" alt="Mobile layout" width="300" />

> Screenshots were captured with headless Chrome without internet access, so the Google Fonts did not load and fallback fonts are shown. The page looks slightly different with the fonts loaded.

## Database Structure

Not applicable. The project has no database. The only persisted data is two `localStorage` entries in the visitor's browser:

| Key | Value |
|---|---|
| `enosh_portfolio_theme` | `obsidian`, `parchment` or `sepia` |
| `enosh_visitor_stamps_count` | Integer, defaults to 142 |

## API Documentation

Not applicable. The page makes no API calls of its own. The only external network request is the Google Fonts stylesheet.

## Customizing the Content

- **Essays:** add an entry to `ESSAYS_DB` in `script.js`, then add a matching `<article class="essay-card" data-essay-id="...">` in the `#essays` section of `index.html` (and, if you want it searchable, an item in `PALETTE_INDEX`). The `data-category` attribute drives the filter tabs.
- **Books:** add an entry to `BOOKS_DB` in `script.js` and a `.book-card` with a matching `data-book-id` in `index.html`.
- **Daily axioms:** edit the `DAILY_AXIOMS` array in `script.js`.
- **Themes:** edit the CSS custom properties in the `[data-theme="..."]` blocks at the top of `style.css`.
- **Projects, LeetCode numbers, contact details:** edit the corresponding sections of `index.html`.

## Future Improvements

The following are suggestions based on gaps visible in the current code, not planned features:

- Connect the contact form to a real service (email API or form backend).
- Link each project's "Source" button to its actual repository.
- Add a live-demo link and screenshots to this README once the site is deployed.
- Let `Esc` close the essay reader and book drawer (currently it only closes the command palette).
- Add `prefers-reduced-motion` handling for the canvas background and animations.
- Add keyboard focus management inside the modals.
- Move essay and book content out of `script.js` into separate data or Markdown files.

## Limitations

- **The contact form is simulated.** Submitting it only shows a confirmation message after a short delay; no message is sent or stored. Use the email address in the Correspondence section instead.
- **The visitor stamp counter is per browser.** It starts at 142 and increases only in the visitor's own `localStorage`; it is not a shared or real count.
- **Project "Source" buttons and the GitHub, LinkedIn and LeetCode links** point to the generic site home pages (`https://github.com`, `https://linkedin.com`, `https://leetcode.com`), not to specific profiles or repositories. The four project case studies (AlgoFlow, PulseData, Marginalia Engine, FocusMate) are descriptions only; their code is not part of this repository.
- The LeetCode counts, reading progress and the visitor counter's starting value are static text/values in the source.
- The Binary Search demo sorts the array first and picks its search target from the array automatically; it does not accept a target from the user.
- Google Fonts require an internet connection.
- Browser compatibility is not documented or tested in the repository. There are no automated tests.

## Contributing

This is a personal portfolio, so the content is specific to its owner. Fixes to bugs, typos or accessibility are welcome:

1. Fork the repository.
2. Create a branch: `git checkout -b fix/short-description`
3. Make your change and check it in at least one desktop and one mobile-width browser window.
4. Commit and push your branch, then open a pull request describing what changed and why.

There is no contribution guide, code style configuration or test suite in the repository.

## License

No license file is included in the repository, so no license is currently granted. Unless the owner adds one, all rights are reserved by the author. If you are the owner and want others to reuse the code, add a `LICENSE` file (for example MIT) and update this section.
