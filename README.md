# Interactive Calm Portfolio

Open `index.html` in your browser to view the portfolio. It's a static site — no build step required.

Quick local preview (served at http://localhost:8000):

```bash
python -m http.server 8000
```

Files created:
- index.html
- styles.css
- script.js
- assets/placeholder1.svg
- assets/placeholder2.svg

Feel free to ask me to customize colors, add your projects, or wire up the contact form.

## Deploy to GitHub Pages

This repo includes a GitHub Actions workflow that publishes the site to GitHub Pages whenever you push to the `main` branch.

Note: The workflow now prepares a `public/` folder by copying repository files into it and publishes only that folder. This gives you a single place (`public/`) to control exactly what is deployed.

1. Create a GitHub repository and push your local files (replace the remote URL below):

```bash
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

2. The workflow `.github/workflows/deploy.yml` runs on push and will:
- create a `public/` folder
- copy repository files (excluding `.github`, `.git`, `node_modules`, and `public`) into `public/`
- publish `public/` to GitHub Pages

3. After the workflow completes, open your repo Settings → Pages and ensure the site is served from the `gh-pages` branch (the workflow uses that by default). If you prefer the workflow to publish a different folder, tell me and I will change `publish_dir`.

4. To explicitly control what's published, add or edit files inside `public/` in the repository before pushing — the workflow will overwrite `public/` on each run with the copied contents.

5. (Optional) To use a custom domain, add a `CNAME` file inside `public/` (or at repo root) containing your domain and configure DNS.

If you'd like, I can also update the workflow to run only on tags, or to build an optimized `dist/` folder before publishing.
