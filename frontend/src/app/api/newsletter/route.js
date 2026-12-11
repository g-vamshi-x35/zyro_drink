import { supabaseServer, isServerSupabaseConfigured, notConfigured, readJson, EMAIL_RE } from '@/lib/server/supabaseServer'

export async function POST(request) {
  if (!isServerSupabaseConfigured) return notConfigured()

  const { email } = await readJson(request)
  if (typeof email !== 'string' || !EMAIL_RE.test(email.trim())) {
    return Response.json({ error: 'A valid email is required' }, { status: 400 })
  }

  // Plain insert (not upsert) so this also works under RLS with only the anon
  // key; an already-subscribed email (unique violation) counts as success.
  const { error } = await supabaseServer
    .from('newsletter_subscribers')
    .insert({ email: email.trim().toLowerCase().slice(0, 200) })

  if (error && error.code !== '23505') {
    console.error('[api/newsletter]', error)
    return Response.json({ error: 'Could not subscribe' }, { status: 500 })
  }
  return Response.json({ ok: true }, { status: 201 })
}
