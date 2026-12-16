# marisajohnson.co

Portfolio and consulting site for Marisa Johnson. Built from the "Your site · consulting" boards of the design canvas (Home, How I work, Let's talk).

- **Framework:** Next.js (App Router) + TypeScript, hosted on **Vercel** (free Hobby plan)
- **Database:** **Supabase** (free plan) stores contact form submissions
- **Domain:** marisajohnson.co

## Project layout

```
app/
  page.tsx               Home
  how-i-work/page.tsx    Services / How I work
  lets-talk/             Let's talk page, contact form + server action
  globals.css            All styles and colour tokens
  layout.tsx             Fonts, SEO metadata
components/              Nav, Footer, Photo
lib/site.ts              Email, LinkedIn, résumé link — edit here
lib/supabase.ts          Server-only Supabase client
lib/email.ts             Emails form submissions via Resend
public/images/           Project photos
supabase/migrations/     Database schema
```

## Run locally

Requires Node.js 20+ (install the LTS from https://nodejs.org).

```bash
npm install
cp .env.example .env.local   # then fill in the Supabase values
npm run dev                  # http://localhost:3000
```

The site works without Supabase keys; the form then shows a "not connected yet" message pointing to the email address.

---

## Deploy: step by step

### 1. Supabase (database for the contact form)

**Done.** Project `inibonerisgcfuwzwyiu` ("marisa-j's Project") already has the `contact_submissions` table from `supabase/migrations/0001` and `0002`.

- `SUPABASE_URL` = `https://inibonerisgcfuwzwyiu.supabase.co`
- `SUPABASE_PUBLISHABLE_KEY` = the **publishable** key under Project Settings → API Keys (`sb_publishable_…`); it's also in `.env.local`

Submissions appear under **Table Editor → contact_submissions**. Row Level Security lets the publishable key **insert only**: the website can add a message, but nobody can read, change or delete messages except you in the Supabase dashboard. (Supabase's advisor may note "RLS enabled, no policy" for reads: that is intentional.)

To recreate this on a new project, run `0001` then `0002` in **SQL Editor**.

> Free Supabase projects pause after 7 days without activity. A contact submission counts as activity; if the site is quiet, log in and click **Restore** if it ever pauses.

### 2. GitHub

Vercel deploys from a Git repository.

```bash
git add -A
git commit -m "Initial site"
```

Create an empty private repo on GitHub (e.g. `marisajohnson-co`), then push to it:

```bash
git remote add origin https://github.com/<your-username>/marisajohnson-co.git
git push -u origin main
```

### 3. Vercel

1. At https://vercel.com, **Add New → Project** and import the GitHub repo. Framework is detected as Next.js; keep the defaults.
2. Before deploying, open **Environment Variables** and add (for Production, Preview and Development):
   - `SUPABASE_URL` = `https://inibonerisgcfuwzwyiu.supabase.co`
   - `SUPABASE_PUBLISHABLE_KEY` = the `sb_publishable_…` value from `.env.local`
   - `NEXT_PUBLIC_SITE_URL` = `https://marisajohnson.co`

   Tip: Vercel's Environment Variables screen accepts a pasted `.env` file, so you can paste the contents of `.env.local` in one go.
3. Click **Deploy**. Every push to `main` redeploys automatically.

   The Supabase URL and publishable key are also built into `lib/supabase.ts` as defaults, so the contact form works even if these variables are missing. Variables set in Vercel override them.

### 4. Connect marisajohnson.co

1. In the Vercel project: **Settings → Domains → Add** `marisajohnson.co`, then also add `www.marisajohnson.co` and set it to redirect to `marisajohnson.co`.
2. Vercel shows the DNS records to add. At the registrar where you bought the domain, set:

   | Type  | Name  | Value                                     |
   |-------|-------|-------------------------------------------|
   | A     | `@`   | the IP Vercel shows (usually `76.76.21.21`) |
   | CNAME | `www` | the value Vercel shows (e.g. `cname.vercel-dns.com`) |

   Use exactly what Vercel displays; it can differ per project. Remove any old A / CNAME records for `@` and `www` that point elsewhere (keep MX records so email keeps working).
3. DNS usually takes minutes, sometimes a few hours. Vercel issues the HTTPS certificate automatically.

### Email (marisa@marisajohnson.co)

The site links to `marisa@marisajohnson.co`. Make sure that mailbox exists (Google Workspace, Fastmail, iCloud custom domain, etc.) and that its MX records stay in place when you change the DNS above.

### Contact form email (Resend)

Each Let's talk submission is emailed to `site.email` (Reply-To is the visitor) and also saved in Supabase. Either one succeeding counts as sent.

1. Create a free account at resend.com.
2. **Domains → Add domain** → `marisajohnson.co`. Add the DNS records Resend shows at your DNS provider (they sit on a `send` / `resend._domainkey` name, so your existing email MX records are untouched). Wait for **Verified**.
3. **API Keys → Create** (permission: Sending access). Copy the `re_…` key.
4. Vercel → Project → Settings → Environment Variables: add `RESEND_API_KEY` = that key (Production and Preview), then redeploy.
5. Send a test from /lets-talk. If it doesn't arrive, check Vercel → Logs for "Contact email failed".

Sender defaults to `website@marisajohnson.co`; set `CONTACT_FROM` to change it.

---

## Still to fill in

- **Résumé PDF:** put it in `public/` and set `resume` in `lib/site.ts`. Until then the "Résumé" link scrolls to Experience and the download button is hidden.
- **LinkedIn URL:** set in `lib/site.ts`.
- **Portrait** on How I work: currently a placeholder block (see the TODO in `app/how-i-work/page.tsx`).
- **Contact form email:** see "Contact form email (Resend)" above.
