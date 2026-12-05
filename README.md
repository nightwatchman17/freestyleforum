<p align="center">
  <img src="assets/logo-source.png" width="150" alt="Freestyle Forum logo">
</p>

<h1 align="center">Freestyle Forum</h1>

<p align="center">
  A free community for competitive programming, math olympiads and the joy of solving hard problems.
</p>

<p align="center">
  <a href="https://nightwatchman17.github.io/freestyleforum/"><strong>Live website</strong></a>
</p>

---

## About

Freestyle Forum is a community site for people who like difficult problems. It brings together competitive programmers, math olympiad students and curious beginners to train together — with weekly problem sets, live sessions, proof clinics and mentors who still compete.

The site is deliberately not a course catalogue. There are no prices, no checkout and no paywall. It exists to encourage consistent practice in competitive programming, mathematics and other olympiads, and to make the ideas behind the problems easier to reach.

## Live Website

**https://nightwatchman17.github.io/freestyleforum/**

## What's Included

### Home page (`index.html`)

- **Hero** with a dotted world-map background, a fast-power code window and key community stats
- **Training tracks** — three free paths:
  - Competitive Programming Foundations
  - Math Olympiad Problem Solving
  - Contest & Team Practice
- **What every track includes** — free access, weekly problem sets, live sessions and mentor feedback
- **Why Freestyle Forum** — practice with purpose, feedback that teaches, math and code together, a community that shows up
- **Mentors** — Mahmud Hasan, Asia West finalist and three-time ICPC Dhaka Regional finalist, and a Codeforces Specialist
- **Math notes** — previews of four essays linking to the full articles page
- **Community notes** — three short quotes from students and competitors
- **FAQ** — five common questions, marked up with `FAQPage` structured data
- **Join form** — track pre-selection, client-side validation and a `mailto:` handoff
- **Footer** — full navigation, contact details and GitHub link

### Math notes page (`articles.html`)

Four original, long-form essays:

1. **The Collatz Conjecture** — a two-line rule with no proof (number theory)
2. **Goldbach's Conjecture** — the oldest promise about even numbers (number theory)
3. **P vs NP** — the question that decides what computers can do (complexity)
4. **The Riemann Hypothesis, without the tears** (analysis)

The page includes a sticky table of contents, reading times, bylines, code examples, formulas, and `Blog`/`BlogPosting` structured data.

## Design

- **Dark, meaningful theme** — near-black navy surfaces, layered depth and restrained cyan/indigo accents
- **Dotted world map** — generated from Natural Earth public-domain land data and set at low opacity behind the page
- **Professional typography** — Space Grotesk for headings, Inter for body copy
- **Motion with restraint** — scroll reveals, floating cards and animated counters; all disabled under `prefers-reduced-motion`
- **Responsive** — desktop, tablet and mobile layouts, with an accessible mobile menu
- **Accessible** — skip link, visible focus styles, semantic landmarks, labelled forms, `aria-*` attributes and high-contrast text

## SEO

- Unique titles, meta descriptions and keywords on both pages
- Canonical URLs and Open Graph / Twitter cards (with a generated 1200×630 image)
- JSON-LD structured data: `Organization`/`EducationalOrganization`, `WebSite`, `Course` list with `isAccessibleForFree`, `FAQPage`, `Blog` and `BlogPosting`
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
│   ├── mentor-mahmud.jpg     # mentor avatar, cropped and optimised
│   ├── mentor-mahmud-source.png # original uploaded mentor photo
│   ├── og-image.png          # 1200×630 social preview
│   └── world-map.svg         # dotted world map background
├── articles.html             # math notes / conjectures
├── index.html                # homepage and training tracks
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

Before promoting the site, update these placeholders:

- **Email:** `hello@freestyleforum.com` in `index.html`, `articles.html` and `script.js`
- **Mentor profile:** name, role, bio, achievements, session label and photo in the Mentors section (replace `assets/mentor-mahmud.jpg` and its source)
- **Training tracks:** titles, descriptions and weekly formats (update the `Course` JSON-LD too)
- **Community notes:** replace with real quotes once available
- **Canonical/OG/sitemap URLs:** only if you move to a custom domain
- **Social links:** the GitHub link is real; add Discord, LinkedIn or YouTube if desired
- **Logo:** replace `assets/logo-source.png` and regenerate `logo-emblem.png`, `logo-full.png`, `favicon.png` and `og-image.png` if the brand changes

## Credits

- **Logo:** Freestyle Forum (uploaded brand asset)
- **World map:** derived from [Natural Earth](https://www.naturalearthdata.com/) land data (public domain), rendered as a dotted SVG
- **Fonts:** [Inter](https://fonts.google.com/specimen/Inter) and [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), licensed under the SIL Open Font License
- **Content:** original text written for this project

## Contact

For training, mentorship or problem-setting enquiries: [hello@freestyleforum.com](mailto:hello@freestyleforum.com)
