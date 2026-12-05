<p align="center">
  <img src="assets/logo-source.png" width="150" alt="Freestyle Forum logo">
</p>

<h1 align="center">Freestyle Forum</h1>

<p align="center">
  Practical programming courses, mentor feedback, and free math notes on the conjectures that shape computer science.
</p>

<p align="center">
  <a href="https://nightwatchman17.github.io/freestyleforum/"><strong>Live website</strong></a>
</p>

---

## About

Freestyle Forum is a course-selling website for people who want to learn programming properly — by building real projects and getting feedback from working developers — without pretending that mathematics is irrelevant to the craft.

The site pairs three focused programming tracks with a free library of plain-language essays on famous open problems: the Collatz conjecture, Goldbach's conjecture, P vs NP, and the Riemann hypothesis. The goal is a professional, calm, dark-themed experience that sells courses honestly and gives visitors something valuable whether or not they enroll.

## Live Website

After publishing with GitHub Pages:

**https://nightwatchman17.github.io/freestyleforum/**

## What's Included

### Course landing page (`index.html`)

- **Hero** with a dotted world-map background, live code window, and key stats
- **Courses** — three tracks with levels, durations, outcomes, and pricing:
  - Web Development Fundamentals — $49
  - Python Programming — $59 *(most popular)*
  - JavaScript Mastery — $59
- **Every course includes** strip — mentor feedback, portfolio projects, lifetime access, certificate
- **Why us** — the teaching method, in four honest points
- **Mentors** — six mentor profiles with specialties and office hours
- **Math notes** — previews of four essays linking to the full articles page
- **Testimonials** — three learner quotes
- **FAQ** — five common questions, marked up with `FAQPage` structured data
- **Enrollment form** — course pre-selection, client-side validation, and a `mailto:` fallback
- **Footer** — full navigation, contact details, and GitHub link

### Math notes page (`articles.html`)

Four original, long-form essays:

1. **The Collatz Conjecture** — a two-line rule with no proof (number theory)
2. **Goldbach's Conjecture** — the oldest promise about even numbers (number theory)
3. **P vs NP** — the question that decides what computers can do (complexity)
4. **The Riemann Hypothesis, without the tears** (analysis)

The page includes a sticky table of contents, reading times, bylines, code examples, formulas, and `Blog`/`BlogPosting` structured data.

## Design

- **Dark, meaningful theme** — near-black navy surfaces, layered depth, and restrained cyan/indigo accents
- **Dotted world map** — generated from Natural Earth public-domain land data and set at low opacity behind the page
- **Professional typography** — Space Grotesk for headings, Inter for body copy
- **Motion with restraint** — scroll reveals, floating cards, animated counters; all disabled under `prefers-reduced-motion`
- **Responsive** — desktop, tablet, and mobile layouts, with an accessible mobile menu
- **Accessible** — skip link, visible focus styles, semantic landmarks, labelled forms, `aria-*` attributes, and high-contrast text

## SEO

- Unique titles, meta descriptions, and keywords on both pages
- Canonical URLs and Open Graph / Twitter cards (with a generated 1200×630 image)
- JSON-LD structured data: `Organization`, `WebSite`, `Course` list, `FAQPage`, `Blog`, `BlogPosting`
- Semantic HTML with a clear heading hierarchy
- `robots.txt` and `sitemap.xml`
- Descriptive alt text and crawlable content
- Self-hosted visual assets under `assets/`

## Project Structure

```text
.
├── assets/
│   ├── apple-touch-icon.png
│   ├── favicon.png
│   ├── logo-emblem.png       # white emblem, transparent background
│   ├── logo-full.png         # full stacked lockup, transparent background
│   ├── logo-source.png       # original uploaded logo
│   ├── og-image.png          # 1200×630 social preview
│   └── world-map.svg         # dotted world map background
├── articles.html             # math notes / conjectures
├── index.html                # course landing page
├── script.js                 # navigation, reveals, counters, form, TOC
├── styles.css                # dark theme and responsive layout
├── robots.txt
├── sitemap.xml
└── README.md
```

## Technologies

- HTML5
- CSS3 (custom properties, grid, clamp, masks)
- Vanilla JavaScript (no framework, no build step)
- Google Fonts: Inter & Space Grotesk

## Run Locally

```bash
git clone https://github.com/nightwatchman17/freestyleforum.git
cd freestyleforum
```

Then open `index.html` in a browser, or serve the folder locally:

```bash
python -m http.server 8000
```

Visit <http://localhost:8000>.

## Publish on GitHub Pages

1. Push the repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose:
   - **Source:** Deploy from a branch
   - **Branch:** `main`, folder `/ (root)`
4. Save. The site will be available at **https://nightwatchman17.github.io/freestyleforum/**.

## Customisation Checklist

Before going live, update these placeholders:

- **Email:** `hello@freestyleforum.com` in `index.html`, `articles.html`, and `script.js`
- **Mentors:** names, roles, bios, specialties, and office hours in the Mentors section
- **Courses:** prices, durations, and course descriptions (update the `Course` JSON-LD offers too)
- **Testimonials:** replace with real learner quotes once available
- **Canonical/OG/sitemap URLs:** only if you move to a custom domain
- **Social links:** the GitHub link is real; add LinkedIn/YouTube if desired
- **Logo:** replace `assets/logo-source.png` and regenerate `logo-emblem.png`, `logo-full.png`, `favicon.png`, and `og-image.png` if the brand changes

## Credits

- **Logo:** Freestyle Forum (uploaded brand asset)
- **World map:** derived from [Natural Earth](https://www.naturalearthdata.com/) land data (public domain), rendered as a dotted SVG
- **Fonts:** [Inter](https://fonts.google.com/specimen/Inter) and [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), licensed under the SIL Open Font License
- **Content:** original text written for this project

## Contact

For course enrollment or mentor enquiries: [hello@freestyleforum.com](mailto:hello@freestyleforum.com)
