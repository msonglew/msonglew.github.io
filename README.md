# msonglew.github.io

This is my personal projects site, live at https://msonglew.github.io/.

It's a plain static site with no build step: `index.html`, `style.css` and `projects.js`.

## Adding a project

Add an entry to the `PROJECTS` array in `projects.js`:

```js
{
  title: "Project name",
  description: "One or two sentences.",
  tags: ["Python", "pandas"],
  category: "Data Science",            // also used for the filter buttons
  code: "https://github.com/msonglew/repo",   // leave out for private repos
  demo: "https://msonglew.github.io/repo/",   // optional
  private: true,                       // optional; shows a "Private" badge
}
```

Commit and push to `main`, and GitHub Pages redeploys automatically.

To preview locally, run `python -m http.server` and open http://localhost:8000.
