# Portfolio

Static site built with Next.js, TypeScript and Tailwind CSS.

## Run locally

Needs Node 20.9 or later.

    npm install
    npm run dev        # http://localhost:3000
    npm run build      # static site in out/
    npm run preview    # serve out/
    npm run typecheck

## Add what is still missing

| What | Where |
|---|---|
| Resume | Paste the Google Drive link (shared as "anyone with the link") into `resumeLink` in `src/data/profile.ts`, then rebuild. |
| LinkedIn, GitHub, LeetCode | `src/data/profile.ts`, `links`. Empty ones are hidden. |
| Certificate links and images | `src/data/education.ts` (`url`; `image` as a path inside `public/`). |
| Contact form delivery | See below. |

## Contact form

Without configuration the form validates and then opens the visitor's email app with the message filled in.
To deliver messages directly, create a free form at Formspree or an access key at Web3Forms,
copy `.env.example` to `.env.local`, fill it in and rebuild.

- Formspree: `NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/<id>`
- Web3Forms: `NEXT_PUBLIC_FORM_ENDPOINT=https://api.web3forms.com/submit` and `NEXT_PUBLIC_WEB3FORMS_KEY=<key>`

## Deploy

Set `NEXT_PUBLIC_SITE_URL` to the public address so social previews and the sitemap are correct.

**Vercel:** push the repo to GitHub, import it in Vercel, add the environment variables, deploy.

**GitHub Pages:** push to GitHub; under Settings > Pages choose "GitHub Actions" as the source.
Under Settings > Secrets and variables > Actions > Variables add `SITE_URL`, `BASE_PATH`
(`/<repo-name>`, or empty for a `<user>.github.io` repo or custom domain) and any form variables.
`.github/workflows/pages.yml` then deploys every push to `main`.

**Any static host:** upload the contents of `out/`.

## Edit content

All text about you is in `src/data/`, apart from the About, Achievements and Leadership wording,
which is in `src/components/Sections.tsx`.
