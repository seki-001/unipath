# UniPathAfrica

University and scholarship discovery for African students — Next.js 14, Supabase, Tailwind.

## Local development

```bash
npm install
cp .env.example .env.local
# Edit .env.local with your Supabase URL and anon key
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Admin: [http://localhost:3000/admin/login](http://localhost:3000/admin/login).

## Supabase (first time)

1. Create a project at [supabase.com](https://supabase.com).
2. In **SQL Editor**, run the schema from `docs/context.md` (Step 2 — `universities`, `scholarships`, `countries` tables + RLS `SELECT` policies).
3. **Settings → API**: copy **Project URL** and **anon public** key into `.env.local`.
4. **Authentication → Users**: add an admin user (email + password) for the dashboard.
5. Optional: import data with `npm run import:universities` and `npm run import:scholarships` (place `.xlsx` files in the project root as expected by the scripts), or use **Admin → Import Excel** after deploy.

## Deploy on Vercel (do this once)

1. **Import the repo** on [vercel.com/new](https://vercel.com/new) and select this GitHub project.
2. **Environment variables** (Project → Settings → Environment Variables). Add for **Production** (and Preview if you use it):

| Name | Value |
|------|--------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase **Project URL** (Settings → API) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase **anon public** key |
| `NEXT_PUBLIC_SITE_URL` | Your live URL, e.g. `https://your-app.vercel.app` or your custom domain |

3. **Redeploy** the latest `main` (Deployments → … → Redeploy), or push a commit so a new build runs.

4. **Node**: the repo sets `engines.node` to `>=20`. Vercel uses Node 20+ by default; if a build ever fails, set **Node.js Version** to **20.x** in Project → Settings → General.

After env vars are set, the public site and admin can load data from Supabase. Without them, the app builds but listings stay empty.

## Scripts

| Command | Purpose |
|--------|---------|
| `npm run dev` | Dev server |
| `npm run build` | Production build (runs `next-sitemap` after) |
| `npm run lint` | ESLint |
| `npm run import:universities` | Import universities from `universities_data_clean.xlsx` |
| `npm run import:scholarships` | Import scholarships from `scholarships_data.xlsx` |

## License

Private / your terms.
