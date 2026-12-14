# Yashdeep Sharma — Portfolio

This portfolio is a React app that needs no build step, package installation,
or paid hosting. React and Babel load from a CDN, and Babel compiles the JSX
components in the browser.

- `index.html` loads React, the stylesheet, and the components in order.
- `src/App.jsx` puts the page together; each section lives in
  `src/components/` (Nav, Hero, About, Work, Experience, Capabilities,
  Freelance, Contact, Footer).
- `src/styles.css` holds all styles; `assets/` holds the hero image.
- `index.static.html` is the previous plain-HTML version, kept for reference.

To edit content, change the data arrays at the top of each component (for
example `PROJECTS` in `Work.jsx` or `SERVICES` in `Freelance.jsx`).

## Run locally

Start a local web server from this folder (opening `index.html` directly from
disk won't work, because the browser blocks loading the `.jsx` files):

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

The **Download resume** button downloads `assets/Yashdeepsharmaresume.pdf`; to
update the resume, replace that file and keep the same name. The contact form
composes an email in the visitor's default mail app; a static website cannot
send messages by itself.

## Publish for free with GitHub Pages

1. Create a GitHub repository and upload `index.html`, `README.md`, and the
   `src` and `assets` folders.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select
   `main` and the `/ (root)` folder, then save.
4. GitHub Pages will provide a public `github.io` URL after deployment.

No build step or paid service is required. Keep the `src` and `assets` folders
alongside `index.html` so the components, styles, and hero image load.
