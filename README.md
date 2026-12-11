# zyro_drink

ZYRO energy drink website — Next.js 16 (`frontend/`) with Supabase as the database.

## Architecture

- `frontend/` — the site. Its `/api/*` routes (contact, newsletter, products, health)
  are Next.js Route Handlers that talk to Supabase, so the whole site deploys to
  Vercel as **one project** — no separate server needed.
- `backend/node/supabase/migrations/` — the database schema + seed data to run in Supabase.
- `backend/node/` (Express) — optional standalone API with the same endpoints plus
  admin routes, for running outside Vercel. Not needed for the Vercel deploy.
- `frontend-vite-legacy/` — old Vite version, kept for reference only.

## 1. Set up Supabase

1. Create a **new, empty** project at supabase.com (don't reuse a project that
   already has `profiles` / `products` / `orders` tables).
2. SQL Editor → run `backend/node/supabase/migrations/001_schema.sql`, then `002_seed.sql`.
3. (Optional, admin) sign up on the site, then run `003_promote_admin.sql` with your email.

## 2. Deploy to Vercel

1. vercel.com → **Add New → Project** → import this GitHub repo.
2. **Root Directory: `frontend`** (framework is auto-detected as Next.js).
3. Environment Variables (Supabase → Project Settings → API):

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | Project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | anon / publishable key |
   | `SUPABASE_SERVICE_ROLE_KEY` | service_role / secret key (server-only) |

4. Deploy. Check `https://<your-app>.vercel.app/api/health` → `"supabaseConfigured": true`.
5. Supabase → Authentication → URL Configuration: set **Site URL** to your Vercel URL
   so sign-up confirmation emails link back to the site.

## Local development

```bash
cd frontend
cp .env.example .env.local   # fill in the Supabase values
npm install
npm run dev
```
