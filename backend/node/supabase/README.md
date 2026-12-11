# ZYRO Supabase Setup

1. Create a new, empty project at supabase.com.
2. Open **SQL Editor** in the Supabase dashboard.
3. Run `migrations/001_schema.sql`, then `migrations/002_seed.sql`, in that order.
4. Sign up once through the site's own auth flow (or Supabase Auth dashboard)
   with the email you want as admin.
5. Run `migrations/003_promote_admin.sql` with that email uncommented to
   grant admin access.
6. Copy **Project URL**, **anon public key**, and **service_role key** from
   Settings → API into the Vercel project's environment variables (see the
   root README), or into `frontend/.env.local` for local dev.

The `service_role` key bypasses Row Level Security and must never be shipped
to the browser — only the server-side `/api/*` routes (and the optional Express
backend) use it. Never give it a `NEXT_PUBLIC_` prefix.
