# Soundar586.github.io

Personal portfolio website for **Soundira Ragavendiran S (Soundar)** — Aspiring AI & Machine Learning Engineer.

Built as a fast, accessible static site using plain HTML, CSS, and vanilla JavaScript.

## File Structure

```text
Soundar586.github.io/
├── assets/
│   ├── favicon.svg
│   └── profile-placeholder.svg
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── index.html
├── README.md
└── resume.pdf                  # Add your resume PDF here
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

1. Make sure your GitHub repository is named `Soundar586.github.io`.
2. Add your `resume.pdf` to the root folder and replace any placeholders listed below.
3. Commit and push to the `main` branch:

   ```bash
   git init
   git add .
   git commit -m "Build portfolio website"
   git branch -M main
   git remote add origin https://github.com/Soundar586/Soundar586.github.io.git
   git push -u origin main
   ```

4. In your repository on GitHub, open **Settings → Pages**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)`
5. Your site will be published at `https://soundar586.github.io`.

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
