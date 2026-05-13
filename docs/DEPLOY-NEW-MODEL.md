# Deploying a new model site

Follow these steps to take the template and launch a site for a new model at `<slug>.elite-psp.com`.

---

## Prerequisites

- Access to the template GitHub repo (or a fork of it)
- A Vercel account linked to your GitHub
- DNS access for `elite-psp.com`
- All content from the model (use [CONTENT-CHECKLIST.md](./CONTENT-CHECKLIST.md))

---

## Step 1 — Fork / duplicate the repo

Create a new **private** GitHub repository named `psp-<slug>` (e.g. `psp-angel`).

Push the template to it:

```bash
git clone https://github.com/you/elite-psp psp-angel
cd psp-angel
git remote set-url origin https://github.com/you/psp-angel
git push -u origin main
```

---

## Step 2 — Create the model's content folder

Copy the Mae example as a starting point:

```bash
cp -r content/mae content/angel
```

Edit the three files:

| File | What to change |
|---|---|
| `content/angel/config.ts` | All fields — name, age, city, services, rates, contact, FAQ, etc. |
| `content/angel/bio.mdx` | Full biography in her voice (400–700 words) |

Register the model in `content/index.ts`:

```ts
// Replace the mae line with:
export { config as angel } from "./angel/config";
```

---

## Step 3 — Add photos

Drop optimized photos into `/public/models/angel/`:

| File | Notes |
|---|---|
| `hero.jpg` | Vertical, face-led, high contrast. Minimum 1200×1600px. |
| `gallery-01.jpg` … `gallery-10.jpg` | Mixed: portrait, lifestyle, fashion. No explicit content. |
| `og.jpg` | Open Graph image. 1200×630px landscape. |

**Optimize all photos to ≤300KB before committing.** Use [Squoosh](https://squoosh.app) or `sharp`.

---

## Step 4 — Set env var and test locally

```bash
cp .env.example .env.local
# Edit .env.local: MODEL_SLUG=angel
```

```bash
pnpm dev
```

Visit `http://localhost:3000` and check:

- [ ] Age gate fires on first load (clear localStorage to re-test)
- [ ] All 7 pages render (Home, About, Services, Gallery, FAQ, Contact, Legal)
- [ ] Gallery lightbox opens and navigates
- [ ] WhatsApp and Telegram buttons open the correct links
- [ ] Model name appears in nav, footer, and page titles
- [ ] No references to "mae" or other model names visible on any page

---

## Step 5 — Remove other models' data

Before deploying, delete all content that doesn't belong to this deployment:

```bash
rm -rf content/mae public/models/mae
```

This ensures no other model's data is bundled into the site.

---

## Step 6 — Run the copy linter

```bash
pnpm check-copy
```

Fix any violations before proceeding.

---

## Step 7 — Push and create Vercel project

```bash
git add .
git commit -m "deploy: angel"
git push
```

In Vercel:

1. **New Project** → Import `psp-angel` from GitHub
2. Framework: **Next.js** (auto-detected)
3. Add environment variable: `MODEL_SLUG` = `angel`
4. Deploy

---

## Step 8 — Add the custom domain

In Vercel → Project → Settings → Domains:

1. Add `angel.elite-psp.com`
2. Vercel will show a CNAME record to add (typically `cname.vercel-dns.com`)
3. In your DNS provider, add:
   - Type: `CNAME`
   - Name: `angel`
   - Value: `cname.vercel-dns.com`

DNS propagation takes 5–30 minutes.

---

## Step 9 — Verify the live site

- [ ] `https://angel.elite-psp.com` loads over HTTPS
- [ ] Age gate fires on first visit (incognito window)
- [ ] All pages accessible and rendering correctly
- [ ] WhatsApp / Telegram buttons open correct contacts
- [ ] No agency branding or references to other models visible anywhere
- [ ] Page title in browser tab shows model's name

---

## Checklist summary

```
[ ] Repo created and pushed
[ ] content/angel/ created with config.ts and bio.mdx
[ ] content/index.ts updated
[ ] Photos added to /public/models/angel/
[ ] .env.local tested locally — all pages working
[ ] Mae content deleted from this fork
[ ] pnpm check-copy passes
[ ] Vercel project created with MODEL_SLUG=angel
[ ] Custom domain angel.elite-psp.com configured
[ ] Live site verified
```
