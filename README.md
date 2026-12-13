# Yakob Tariku — Personal Portfolio

A fast, dependency-free personal portfolio for **Yakob Tariku**, a Computer Science
student at Ambo University focused on AI engineering, backend systems, and full-stack
development.

The design uses an editorial cream + deep green palette with an amber accent, a serif
display typeface, and a project list that is rendered from a plain data array — ready to
be connected to a database or CMS later.

## Features

- Semantic, accessible HTML5 structure
- Responsive layout from small phones up to large desktops
- Project cards rendered from `js/projects-data.js`
- Sticky navigation with scroll-spy, mobile menu, and smooth anchor scrolling
- Subtle scroll-reveal animations that respect `prefers-reduced-motion`
- Portrait fallback if `assets/my_photo.jpeg` is missing
- No build step or framework; the optional hero depth scene loads Three.js on demand

## Structure

```
my-portfolio/
├── index.html              # Structure only (semantic HTML5)
├── css/
│   └── styles.css          # Colours, spacing & responsive layout
├── js/
│   ├── projects-data.js    # Static project array (DB-ready)
│   └── main.js             # Renders cards & handles interactions
├── assets/                 # Photo, project images, CV PDF
│   ├── my_photo.jpeg       # Profile portrait
│   ├── Yakob-Tariku-CV.pdf # Placeholder CV — replace with your own
│   └── projects/           # Optional project cover images
├── .gitignore
└── README.md
```

## Run locally

No installation is required. From the project folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

You can also open `index.html` directly in a browser, but serving it locally makes
relative asset paths and anchor navigation behave like production.

## Customize

### 1. Add your portrait

The hero uses `assets/my_photo.jpeg`. Replace that file to update the portrait. If it
is missing, the hero automatically falls back to a monogram.

### 2. Add your CV

Replace `assets/Yakob-Tariku-CV.pdf` with your real CV. The download links in the
About section and footer already point to this path. Remove those links if you do not
want to publish a CV.

### 3. Edit projects

Open `js/projects-data.js` and update the array. Each project supports:

| Field         | Required | Description                                              |
| ------------- | :------: | -------------------------------------------------------- |
| `id`          |   yes    | Unique slug used for accessible headings                 |
| `title`       |   yes    | Project name                                             |
| `description` |   yes    | Short summary shown in the right-hand column             |
| `tags`        |    no    | Array of labels, e.g. `["Python", "FastAPI"]`            |
| `url`         |    no    | Live or repository URL — makes the title a link          |
| `image`       |    no    | Optional cover path, e.g. `assets/projects/ethiomind.jpg`|
| `year`        |    no    | Reserved for future layouts                              |

Because the data is just an array, it can later be fetched from an API or database
without touching the render logic in `main.js`.

### 4. Update contact details and social links

Search `index.html` for:

- `yakob.tariku.official@gmail.com` — used in the footer heading and email link
- `github.com/tarikuyakob02` — GitHub URL
- `linkedin.com/in/yakob-tariku` — LinkedIn URL

### 5. Change colours and fonts

The palette and sizing tokens live at the top of `css/styles.css`:

```css
:root {
  --cream: #fbf5e7;
  --green: #003a24;
  --amber: #ffac00;
  --sage: #415d50;
  --font-display: "Instrument Serif", Georgia, serif;
  --font-body: "Inter", ...;
}
```

Fonts are loaded from Google Fonts in `index.html`. To work fully offline, download the
font files into `assets/fonts/` and replace the `<link>` tags with local `@font-face`
rules.

## Deploy

The site is static, so it can be hosted anywhere:

- **GitHub Pages** — push the folder to a repository, then enable Pages on the `main`
  branch (root).
- **Netlify / Vercel** — drag and drop the folder or connect the repository; no build
  command is required.
- **Any web server** — upload the contents of this folder.

## Notes

- `assets/Yakob-Tariku-CV.pdf` is a placeholder included so the layout looks complete
  out of the box. Replace it before publishing. The 3D orbit is decorative and hides
  itself if Three.js or WebGL is unavailable.
- The project titles intentionally have no external links yet. Add a `url` in
  `projects-data.js` when a project has a live demo or repository.
- The `.gitignore` excludes environment files, OS metadata, and local tooling folders.
