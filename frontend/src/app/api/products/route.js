import { supabaseServer, isServerSupabaseConfigured, notConfigured } from '@/lib/server/supabaseServer'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (!isServerSupabaseConfigured) return notConfigured()

  const { data, error } = await supabaseServer
    .from('products')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })

  if (error) {
    console.error('[api/products]', error)
    return Response.json({ error: 'Could not load products' }, { status: 500 })
  }
  return Response.json({ products: data })
}
