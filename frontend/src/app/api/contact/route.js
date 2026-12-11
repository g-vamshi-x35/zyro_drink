import { supabaseServer, isServerSupabaseConfigured, notConfigured, readJson, EMAIL_RE } from '@/lib/server/supabaseServer'

export async function POST(request) {
  if (!isServerSupabaseConfigured) return notConfigured()

  const { name, email, message } = await readJson(request)
  if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string' ||
      !name.trim() || !email.trim() || !message.trim()) {
    return Response.json({ error: 'name, email, and message are required' }, { status: 400 })
  }
  if (!EMAIL_RE.test(email.trim())) {
    return Response.json({ error: 'Invalid email address' }, { status: 400 })
  }

  const { error } = await supabaseServer.from('contact_messages').insert({
    name: name.trim().slice(0, 200),
    email: email.trim().slice(0, 200),
    message: message.trim().slice(0, 5000),
  })

  if (error) {
    console.error('[api/contact]', error)
    return Response.json({ error: 'Could not save your message' }, { status: 500 })
  }
  return Response.json({ ok: true }, { status: 201 })
}
