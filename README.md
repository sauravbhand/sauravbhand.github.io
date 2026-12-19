# Saurav Bhand — Personal Website

A high-contrast, dark editorial personal website and web app portfolio for **Saurav Bhand** (`Physics Undergraduate · Entrepreneur · Builder`), engineered for clean performance and exact-match SEO on `"Saurav Bhand"`.

## Project Structure

```
saurav-bhand-website/
├── index.html             # Semantic HTML5, full SEO meta, Open Graph, JSON-LD Person schema
├── data/projects.json     # Single source of truth for your web app projects
├── assets/
│   ├── css/styles.css     # Dark monochromatic editorial design system
│   ├── js/main.js         # Filters, project enlistment drawer, mailto contact flow
│   └── images/            # Portrait and bespoke dark editorial visuals
├── robots.txt             # Search engine crawl rules + sitemap pointer
├── sitemap.xml            # Sitemap for Google Search Console & Bing
├── favicon.svg            # Monochrome "SB" serif monogram icon
└── site.webmanifest       # Web app metadata
```

## How to Enlist a New Web App Project (30 Seconds)

You have two easy options:

### Option 1 — Directly in the Website UI
1. Click **+ Enlist Project** in the **Personal Projects** section.
2. Fill in the app name, category (`Web Apps`, `AI`, `Ventures`, or `Experiments`), summary, live URL, GitHub URL, and tech stack.
3. Click **Add to Preview** — the project immediately appears in your grid (saved in your browser draft).
4. Click **Copy JSON** or **Download `projects.json`**, replace `data/projects.json` with it, and redeploy.

### Option 2 — Edit `data/projects.json` Directly
Add a new object inside the array in `data/projects.json`:

```json
{
  "id": "my-new-app",
  "title": "My New Web App",
  "category": "Web Apps",
  "status": "Live",
  "year": "2026",
  "featured": false,
  "summary": "Short explanation of what the app does and why you built it.",
  "tech": ["Next.js", "AI", "Tailwind"],
  "image": "",
  "monogram": "MNA",
  "liveUrl": "https://your-app.vercel.app",
  "repoUrl": "https://github.com/yourusername/my-new-app",
  "note": "Personal Build"
}
```

## How to Make "Saurav Bhand" Show Up First on Google

Currently, searching `"Saurav Bhand"` can autocorrect to `"Saurabh Bhand"`. Your site already includes exact-match `<title>`, `<h1>`, canonical URL, Open Graph tags, `sitemap.xml`, `robots.txt`, and `Person` JSON-LD `sameAs` links tying together your LinkedIn, Instagram, X, Substack, and Linktree.

To speed up indexing:
1. Open [Google Search Console](https://search.google.com/search-console) and add your live domain property.
2. Verify ownership (HTML meta tag or DNS/file).
3. Submit `/sitemap.xml` under **Sitemaps**.
4. Use **URL Inspection → Request Indexing** for your homepage URL.
5. Add your new website URL to your **LinkedIn**, **Linktree**, **X**, **Instagram**, and **Substack** bios so Google connects all profiles as one verified entity ("Saurav Bhand").
