import { supabaseServer, isServerSupabaseConfigured, notConfigured } from '@/lib/server/supabaseServer'

export const dynamic = 'force-dynamic'

export async function GET(request, { params }) {
  if (!isServerSupabaseConfigured) return notConfigured()

  const { slug } = await params
  const { data, error } = await supabaseServer
    .from('products')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .maybeSingle()

  if (error) {
    console.error('[api/products/:slug]', error)
    return Response.json({ error: 'Could not load product' }, { status: 500 })
  }
  if (!data) return Response.json({ error: 'Product not found' }, { status: 404 })
  return Response.json({ product: data })
}
