# GadgetLens

Next.js site for GadgetLens — video-tested gadget reviews.

## Run it locally first (recommended before pushing)

```bash
npm install
npm run dev
```

Open http://localhost:3000 — confirm it looks right before deploying.

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial GadgetLens site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/gadgetlens.git
git push -u origin main
```

(Create the empty repo on github.com first, then run the commands above.)

## Deploy to Vercel

1. Go to vercel.com and log in (GitHub login is easiest)
2. Click **New Project → Import Git Repository**
3. Select the `gadgetlens` repo — Vercel auto-detects Next.js, no config needed
4. Click **Deploy** — you'll get a live `*.vercel.app` URL in about a minute

## Connect your gadgetlens.store domain

1. In the Vercel project → **Settings → Domains** → add `gadgetlens.store`
2. Vercel will show you DNS records to add (usually an A record for the
   root domain and a CNAME for `www`)
3. Go to your domain registrar's DNS settings and add those exact records
4. Wait for propagation (10 minutes to a few hours) — Vercel's domain page
   will show a green checkmark once it's live

## Adding new products (until your automation is wired in)

Open `data/products.js` and add a new object to the array following the
same shape as the existing entries. Every product needs at minimum:
`slug`, `name`, `category`, `summary`, `price`, `score`, `affiliateUrl`,
`verdict`, `pros`, `cons`, `specs`. Add the YouTube video ID to
`youtubeId` once the video is uploaded.

## Next steps / things intentionally left as placeholders

- `app/privacy/page.js` and `app/about/page.js` have placeholder copy —
  replace before going live
- Product images are currently gray placeholder boxes — swap in real
  images (from Amazon PA-API once approved, or manually for now)
- `data/products.js` is a static file for now — migrate to a real
  database (Supabase is a good free-tier option) once your automation
  needs to push new products without a manual code edit + redeploy
- Consider adding Google Analytics / Search Console verification once
  the domain is live
