import 'server-only'
import { createClient } from '@supabase/supabase-js'

// Server-side Supabase client for Next.js Route Handlers (runs as Vercel
// Functions). Prefers the service-role key — never exposed to the browser
// because it has no NEXT_PUBLIC_ prefix and this module is server-only.
// Falls back to the public anon key, which still works for the public
// insert-only endpoints thanks to the RLS policies in supabase/migrations.
const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
const key =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const isServerSupabaseConfigured = Boolean(url && key)

export const supabaseServer = isServerSupabaseConfigured
  ? createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } })
  : null

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function notConfigured() {
  return Response.json(
    {
      error:
        'Database is not connected. Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY ' +
        'and SUPABASE_SERVICE_ROLE_KEY in the Vercel project (or frontend/.env.local).',
    },
    { status: 503 },
  )
}

export async function readJson(request) {
  try {
    return (await request.json()) || {}
  } catch {
    return {}
  }
}
