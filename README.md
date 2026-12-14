# Yashdeep Sharma — Portfolio

A React site built with Vite. The build writes the full page into
`dist/index.html`, so visitors and crawlers see the content without waiting for
JavaScript.

## Update the content

- `src/content.js`: case studies, contact form key, starting prices,
  testimonials, email, and LinkedIn.
- `src/components/`: one file per section. Jobs, skills, and services are lists
  at the top of each file.
- `public/assets/Yashdeepsharmaresume.pdf`: the file behind the **Get CV**
  button. Replace it and keep the same name.
- `public/og-image.png`: the preview image shown when the link is shared.

The contact form sends through [Web3Forms](https://web3forms.com) once
`WEB3FORMS_KEY` is set in `src/content.js`. Until then it opens the visitor's
email app.

## Run locally

Needs [Node.js](https://nodejs.org).

```sh
npm install
npm run dev
```

`npm run build` creates the finished site in `dist/`, and `npm run preview`
serves it.

## Publish

Pushing to `main` builds and publishes the site through
`.github/workflows/deploy.yml`. In the repository's **Settings → Pages**, the
source must be set to **GitHub Actions**.

`index.static.html` and `index.before-freelance.html` are older versions kept
for reference. They aren't published.
