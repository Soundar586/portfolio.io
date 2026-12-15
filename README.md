# Soundar's Portfolio

Personal portfolio website for **Soundira Ragavendiran S (Soundar)** — Aspiring AI & Machine Learning Engineer.

Built as a fast, accessible static site using plain HTML, CSS, and vanilla JavaScript.

## File Structure

```text
My_protfolio/
├── .github/
│   └── workflows/
│       └── pages.yml
├── assets/
│   ├── favicon.svg
│   ├── profile-placeholder1.svg
│   └── profile.svg
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── index.html
└── README.md
```

## Local Preview

Serve the folder over a local HTTP server from the repository root:

```bash
# Using Python 3
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

Alternatively, in VS Code, install the **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**.

## GitHub Pages Deployment

This repository is named `My_protfolio`, so GitHub Pages publishes it as a project site at:

`https://soundar586.github.io/My_protfolio/`

To enable deployment:

1. In the GitHub repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push changes to the `main` branch, or run the **Deploy static site to GitHub Pages** workflow from the **Actions** tab.
4. Once the workflow succeeds, open the URL above. Future pushes to `main` deploy automatically.

The workflow in `.github/workflows/pages.yml` publishes this static site directly; no build step is required.

## How to Update Projects

Projects live inside `#projects-grid` in `index.html`. To add or edit a project card:

1. Copy an existing `<article class="project-card" data-categories="...">` block in `index.html`.
2. Set `data-categories` using one or more space-separated filter keys:
   - `ml`
   - `computer-vision`
   - `nlp`
   - `web`
3. Update the title, 1–2 line description, `<ul class="tag-list">` tech tags, and the GitHub URL inside `.project-card__links`.
4. If the project has a live demo, add a second `<a class="card-link">` inside `.project-card__links`:

   ```html
   <a class="card-link" href="https://your-demo-url" target="_blank" rel="noopener noreferrer">
     Live Demo <span aria-hidden="true">&rarr;</span>
   </a>
   ```

## Placeholders to Replace

- **Profile Photo**: Replace `assets/profile-placeholder.svg` with your headshot (e.g., `assets/profile.jpg`), update the `<img src="...">` and `alt` in `index.html`, and remove `<span class="placeholder-tag">[ADD PROFILE PHOTO]</span>`.
- **Resume PDF**: Place your `resume.pdf` file in the root folder.
- **LinkedIn-only Experience Details**: Fill in `[ADD MONTH RANGE]` and `[ADD LINKEDIN DETAILS: ...]` under Experience in `index.html`.
- **Great Learning Certificate Year**: Replace `[ADD YEAR]` on `Front-End & UI/UX, Great Learning`.
- **National Hackathon Details**: Replace `[ADD HACKATHON NAME & YEAR]` under Achievements.
- **Optional Live Demos**: Add live demo links to any project cards you deploy later.
