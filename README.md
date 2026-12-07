# Edgehill Property Finance website (preview)

Static site, no build step. Open `index.html` in a browser, or deploy the folder to Vercel.

## Structure
- `index.html` all pages (hash routing: #home, #bridging, #funding-clinic, #guides and so on)
- `assets/css/site.css` styles, brand navy #1F2546 and emerald #108257 / #36B077, Montserrat
- `assets/js/site.js` page content (products, guides, FAQ, stages, team), routing, scroll animations, roadmap
- `assets/img/` photos
- `vercel.json` preview settings (noindex so search engines ignore the preview)

## Deploy a preview on Vercel
1. Push this folder to a GitHub repo, then on vercel.com choose Add New, Project, and import the repo. Framework preset: Other. No build command, output directory is the root.
2. Or with the Vercel CLI from this folder: `npx vercel` (first time asks you to log in), then `npx vercel --prod` when ready.

## Before going live
- Compliance sign-off on all claims and figures (£22m, 200+ investors, timings)
- FCA footer line is the post direct authorisation wording: switch it only once DA is granted
- Forms are preview only: connect them to GoHighLevel before launch
- Swap initials for real team photos; add privacy, complaints and cookies pages
