# Edgehill Property Finance website (preview)

Astro, static output. Every push to `main` builds on Vercel automatically (settings are in `vercel.json`, no manual steps). The preview is `noindex` until we go live.

## Where things live
- `src/config.js`: the switches. FCA wording (`DA_GRANTED`), contact details, hero video, GA4, GHL chat, Trustpilot
- `src/data/`: content. Products, guides, FAQ, roadmap stages, team, reviews, glossary
- `src/pages/`: one file per page. Products and guides are built from the data files
- `src/components/`: header logo, enquiry form, Funding Clinic form, roadmap, reviews, share button
- `public/assets/`: CSS, JS, images
- `api/enquiry.js`: receives every form and forwards it to GoHighLevel

## Switch on the forms (GoHighLevel)
1. In GHL, create a workflow with an "Inbound Webhook" trigger and copy its URL
2. In Vercel: Project edgehill-new-site > Settings > Environment Variables
3. Add `GHL_WEBHOOK_URL` = that URL, then redeploy
4. Fields sent: form, name, first_name, last_name, email, phone, financeType, dealStage, propertiesOwned, timescale, description, consentMarketing, page, source

Until step 3 is done, forms show a "preview, not sent" note.

## Hero video
Put the files in `public/assets/video/` and set `HERO_VIDEO` in `src/config.js`. Keep it under about 4 MB, 1920 wide, no audio, H.264 MP4 plus WebM.

## Brand
Palette from the brand guide (5 Dec 2026), set once at the top of `site.css`: Edgehill Navy #1F2546, Night Navy #13254A, Deep Navy #0A1630, Slate Blue #2B476A, Rich Emerald #108257, Bright Emerald #36B077, Ice #DCE5F5, Cloud #F4F6FA. Montserrat only.

## Before going live
- Compliance sign-off on all copy and figures (list in the AI_Brain project, website review doc)
- Beneficial sign-off as a financial promotion
- Remove the `noindex` header in `vercel.json`
- Point edgehillpf.com at this Vercel project
- Decide what happens to the old partner landing page URLs

## Local
`npm install`, then `npm run dev`.
