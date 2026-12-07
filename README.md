# about_me

Source for [danteparadis.com](https://danteparadis.com), built with [Eleventy](https://www.11ty.dev/).

```sh
npm install
npm start        # dev server at http://localhost:8080
npm run build    # output in _site/
npm run a11y     # axe scan (WCAG 2.2 A/AA) of _site in light + dark, desktop + mobile; needs Google Chrome
npm run links    # check every internal and external link in _site
```

- Content lives in `src/_data/` (experience, projects, skills, site info). Home and resume pages both read from it.
- Blog posts: copy `templates/blog-post.md` to `src/blog/posts/<slug>.md` and fill it in. Images go in `src/assets/blog/`.
- Resume PDF: replace `src/assets/resume/Dante_Paradis_Resume.pdf` and update `resumePdfSize` in `src/_data/site.json`.
- CI (`.github/workflows/site.yml`) builds and runs the axe scan and link check on every PR; pushes to `main` deploy to GitHub Pages.
