<p align="center">
  <img src="assets/logo-source.png" width="150" alt="Freestyle Forum logo">
</p>

<h1 align="center">Freestyle Forum</h1>

<p align="center">
  A learning community for competitive programming, math olympiads and the joy of solving hard problems.
</p>

<p align="center">
  <a href="https://nightwatchman17.github.io/freestyleforum/"><strong>Live website</strong></a>
</p>

---

## About

Freestyle Forum is a learning community and structured training platform for people who like difficult problems. It brings together competitive programmers, math olympiad students, and curious beginners to train together — with structured courses, weekly problem sets, live sessions, proof clinics, and mentor guidance.

## Live Website

**https://nightwatchman17.github.io/freestyleforum/**

## What's Included

Separate, clean pages (each nav button opens its own page):

- **Home** (`index.html`) — hero, community stats, and quick links to every section
- **Courses** (`training.html`) — two available courses: Code Camp 1.0 (C++, problem solving, data structures) and Math Olympiad BaseCamp (math olympiad preparation)
- **Mentors** (`mentors.html`) — Mahmud Hasan (ICT Lecturer, Asia West finalist, three-time ICPC Dhaka Regional finalist, Codeforces Specialist)
- **Math notes** (`math-notes.html`) — four original long-form essays
- **Why us** (`why-us.html`) — the community philosophy and testimonials
- **FAQ** (`faq.html`) — common questions (FAQ schema-ready content)
- **Enroll** (`join.html`) — enrollment form with course selection and mailto handoff

### Math notes essays

1. **The Collatz Conjecture** — a two-line rule with no proof (number theory)
2. **Goldbach's Conjecture** — the oldest promise about even numbers (number theory)
3. **P vs NP** — the question that decides what computers can do (complexity)
4. **The Riemann Hypothesis, without the tears** (analysis)

The page includes a sticky table of contents, reading times, bylines, code examples, formulas, and `Blog`/`BlogPosting` structured data.

## Design

- **Lighter, professional dark-slate theme** — clean layered surfaces, restrained cyan/indigo accents, and strong readability
- **Dotted world map** — generated from Natural Earth public-domain land data, made clearly visible behind the page
- **Separate pages per section** — focused navigation with active states
- **Professional typography** — Space Grotesk for headings, Inter for body copy
- **Motion with restraint** — scroll reveals and animated counters; disabled under `prefers-reduced-motion`
- **Responsive & accessible** — mobile menu, skip link, focus styles, semantic landmarks, labelled forms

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
├── articles.html             # redirect to math-notes.html
├── faq.html                  # frequently asked questions
├── index.html                # homepage, hero, and overview
├── join.html                 # enrollment form and mailto handoff
├── math-notes.html           # math notes / conjectures
├── mentors.html              # mentor profile
├── script.js                 # navigation, reveals, counters, form, TOC
├── styles.css                # dark theme and responsive layout
├── training.html             # Code Camp 1.0 & Math Olympiad BaseCamp
├── why-us.html               # community philosophy and testimonials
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

- **Email:** `munmahmud99@gmail.com` in `index.html`, `articles.html` and `script.js`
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

For training, mentorship or problem-setting enquiries: [munmahmud99@gmail.com](mailto:munmahmud99@gmail.com)
