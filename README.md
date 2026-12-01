# petomuro.github.io

My personal website: work experience, certificates and projects, in English and Slovak.

Live at **https://petomuro.github.io**.

Built with Vue 3, TypeScript, Vite, PrimeVue and vue-i18n. The contact form sends messages through [EmailJS](https://www.emailjs.com/).

## Development

```bash
npm install
npm run dev
```

The contact form needs EmailJS IDs in a local `.env` file:

```
VITE_SERVICE_ID=...
VITE_TEMPLATE_ID=...
VITE_PUBLIC_KEY=...
```

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages
(`.github/workflows/pages.yml`). The EmailJS IDs come from the repository variables
`EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID` and `EMAILJS_PUBLIC_KEY`.

Texts live in `src/locales/en.json` and `src/locales/sk.json`.
