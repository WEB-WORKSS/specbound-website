# Specbound website

A static multi-page site, plus an in-browser demo that runs on a fictional building, fictional labs and sample certificates. There is no framework and there are no dependencies. The build needs Node 18 or later.

```
npm run build     # writes dist/ and runs QA checks (links, anchors, one h1 per page, no placeholder text)
npm run preview   # serves dist/ at http://localhost:4329 with clean URLs and the 404 page
```

## Where things live

| Path | What |
|---|---|
| `src/config.json` | **All company facts**: name, domain, email, founders, legal name, address and form endpoint. Blank fields are left off the site; nothing is filled in for them. A founder added here appears on the home page, the About page, the footer and the structured data. |
| `src/pages/*.mjs` | One file per route. The published figures and their sources are in `src/pages/shared.mjs`. |
| `src/lib.mjs` | The layout (head, SEO, JSON-LD, header, footer), icons, logo and product visuals. |
| `src/assets/js/model.js` | The fictional building, its requirements, labs, certificates, retests and roof certificates, plus the sample checking rules, stage status and compliance-file summary. No document is read and no AI runs: each certificate's contents are pre-set. |
| `src/assets/js/demo.js` | The `/demo` app, with three views:<ul><li>certificates (`#/check`)</li><li>testing stages (`#/stages`)</li><li>compliance file (`#/file`)</li></ul>State is kept in `localStorage`. |
| `src/assets/css/` | `site.css` (the design system) and `demo.css`. |
| `infra/contact-form/` | An optional AWS Lambda + Amazon SES handler for the contact form. |
| `tools/og.html` | The source for `og-image.png` (1200×630). |

## Routes

| Route | Anchors or parameters |
|---|---|
| `/` | `#team` |
| `/product/` | `#spec-extraction`, `#certificate-checking`, `#lab-verification`, `#stage-tracker`, `#compliance-file` |
| `/how-it-works/` | |
| `/solutions/` | `#developers`, `#engineers`, `#lenders`, `#facility-managers`, `#labs` |
| `/technology/` | |
| `/security/` | |
| `/pricing/` | |
| `/about/` | `#team` |
| `/demo/` | `#/check`, `#/stages`, `#/file` |
| `/contact/` | `?plan=project`, `firm`, `report`, `facility`, `lab` or `other` |
| `/privacy/` | |
| `/terms/` | |
| `404.html` | |

## Deploying

### Vercel

1. Import the repo. `vercel.json` already sets the build command (`node build.mjs`) and the output directory (`dist`), so there is nothing else to configure.
2. Under Project → Settings → Domains, add **both** `www.<domain>` and `<domain>`.
3. Wait until both show a valid certificate.

If your DNS is on Cloudflare, keep these records set to **DNS only** (grey cloud).

### AWS Amplify Hosting

- Build command: `node build.mjs`
- Output directory: `dist`
- Add a 404 rewrite: source `/<*>`, target `/404.html`, type 404.
