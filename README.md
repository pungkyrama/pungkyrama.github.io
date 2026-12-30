# pungkyrama.github.io

Static engineering portfolio of **Pungky Rama** (Full-Stack Programmer), published with **GitHub Pages** at <https://pungkyrama.github.io>.

## What's Inside

- `index.html`, `styles.css`, `script.js` — Zero-dependency responsive site with system-aware light/dark mode toggle, accessible `<dialog>` screenshot lightbox, and inline SVG architecture diagrams.
- `assets/larashop/` and `assets/warticket/` — WebP captures of the live **LaraShop** and **Warticket (TiketEvent)** sites, taken on 30 December 2026 with sample data. Files ending in `-thumb` are for the gallery, the others open in the lightbox.
- `assets/og-preview.png` — 1200x630 social share preview banner (used by Threads, LinkedIn, X, and WhatsApp).
- `cv/CV_Pungky_Rama_EN.pdf` — 1-page ATS-friendly English CV.
- `.nojekyll` — Tells GitHub Pages to serve static files directly without Jekyll processing.

## Publish to GitHub Pages (2 Minutes)

1. Create a **public** repository on GitHub named **`pungkyrama.github.io`** (under account `pungkyrama`, leave README/gitignore unchecked).
2. Inside this folder, run:

   ```bash
   git init -b main
   git add .
   git commit -m "Initial portfolio site with Warticket case study and English CV"
   git remote add origin https://github.com/pungkyrama/pungkyrama.github.io.git
   git push -u origin main
   ```

3. Open **Settings → Pages** in that repo:
   - Source: **Deploy from a branch**
   - Branch: **`main`** / **`/ (root)`** → **Save**.
4. Wait ~1–2 minutes, then visit `https://pungkyrama.github.io`.

## After Publishing

- Confirm `https://pungkyrama.github.io/cv/CV_Pungky_Rama_EN.pdf` downloads cleanly.
- Update your GitHub Website field to `https://pungkyrama.github.io`, update the Warticket link in your GitHub profile README, and paste your English bio/links into Threads.
