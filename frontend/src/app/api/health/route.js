import { isServerSupabaseConfigured } from '@/lib/server/supabaseServer'

export const dynamic = 'force-dynamic'

export function GET() {
  return Response.json({
    ok: true,
    service: 'zyro-web',
    supabaseConfigured: isServerSupabaseConfigured,
    time: new Date().toISOString(),
  })
}
