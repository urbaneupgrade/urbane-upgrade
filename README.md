# Urbane Upgrade — Next.js (SSR/SEO-Ready)

Rebuilt from Base44 export as a fully server-rendered Next.js site.
Every page is crawlable by Google from day one.

## What's included

- ✅ 11 fully content-populated pages
- ✅ LocalBusiness schema on every page (NAP: 12792 Ford Dr, Fishers IN 46038)
- ✅ Unique title + meta description per page
- ✅ Canonical URLs pointing to urbaneupgrade.com
- ✅ Open Graph + Twitter card tags
- ✅ Breadcrumb navigation on sub-pages
- ✅ sitemap.xml auto-generated at /sitemap.xml
- ✅ robots.txt with sitemap reference
- ✅ Service area schema (Carmel, Fishers, Westfield, Noblesville, Zionsville)
- ✅ All original images and content preserved

## Deploy to Vercel (free, 5 minutes)

### Option A — GitHub (recommended)

1. Create a free account at https://github.com
2. Create a new repository called `urbane-upgrade`
3. Upload this entire folder to the repo
4. Go to https://vercel.com → Sign up with GitHub
5. Click "Import Project" → select your repo
6. Click Deploy (zero config needed — Vercel detects Next.js automatically)

### Option B — Vercel CLI

```bash
npm install -g vercel
cd urbane-upgrade-nextjs
npm install
vercel --prod
```

## Connect your domain

1. In Vercel dashboard → Settings → Domains
2. Add `urbaneupgrade.com` and `www.urbaneupgrade.com`
3. Update your DNS at your registrar to point to Vercel's nameservers
4. SSL is automatic

## After deploy — submit to Google

1. Go to https://search.google.com/search-console
2. Add property: `https://www.urbaneupgrade.com`
3. Verify via DNS (Vercel makes this easy)
4. Submit sitemap: `https://www.urbaneupgrade.com/sitemap.xml`
5. Request indexing on the homepage

## Pages

| Route | File |
|---|---|
| / | pages/index.jsx |
| /bundles | pages/bundles/index.jsx |
| /bundles/window-treatments | pages/bundles/window-treatments.jsx |
| /remodels | pages/remodels/index.jsx |
| /remodels/curated-kitchens | pages/remodels/curated-kitchens.jsx |
| /remodels/curated-bathrooms | pages/remodels/curated-bathrooms.jsx |
| /remodels/custom-kitchens | pages/remodels/custom-kitchens.jsx |
| /remodels/custom-bathrooms | pages/remodels/custom-bathrooms.jsx |
| /remodels/window-treatments | pages/remodels/window-treatments.jsx |
| /digital-tools | pages/digital-tools.jsx |
| /contact | pages/contact.jsx |
| /sitemap.xml | pages/sitemap.xml.jsx |

## Update NAP / phone number

Search the codebase for `317-996-1088` and `office@urbaneupgrade.com` to update contact details.

## Embed your Base44 tools

The Digital Tools page links out to your Base44 apps. To embed them inline instead, replace the `<a>` tags in `pages/digital-tools.jsx` with:

```jsx
<iframe
  src="https://uuvisualizer.base44.app"
  className="w-full min-h-[700px] border-0"
  title="Room Visualizer"
/>
```
