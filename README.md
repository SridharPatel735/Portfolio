# Sridhar Patel · Portfolio

[View the portfolio](https://sridharpatel735.github.io/Portfolio/)

The live site is in [`site/`](site/). It uses HTML, CSS, JavaScript, Canvas and SVG, with local fonts and images. The original Next.js source remains in this repository for reference.

## Local preview

Open `site/index.html` in a browser, or run `python -m http.server 8000 --directory site` from the repository root and visit <http://localhost:8000/>.

## Editing and publishing

- Edit [data.js](site/data.js) for projects, milestones and profile links.
- [ember.js](site/ember.js) contains the skills map, navigation, animations and interactions. [core.js](site/core.js) contains shared controls.
- [base.css](site/base.css) and [ember.css](site/ember.css) define typography, visual styles and responsive layout.
- Use relative paths for local assets so they load under `/Portfolio/`.

Pushing to `main` runs the [Pages workflow](.github/workflows/nextjs.yml). It checks the scripts and required files, then publishes only `site/`. No package installation or application build is required.

Font licenses are included in [site/fonts](site/fonts/).
