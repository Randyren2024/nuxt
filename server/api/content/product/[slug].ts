const LOCALES = ['en', 'fr', 'de', 'es', 'pt', 'ar']

function normalizeLocale(raw: unknown): string {
  const value = String(raw || '').toLowerCase()
  return LOCALES.includes(value) ? value : 'en'
}

export default cachedEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  if (!slug) return { product: null, blocks: [], locale: 'en' }

  const locale = normalizeLocale(getQuery(event).locale)
  const db = serverSupabase()

  let { data: product } = await db.from('products')
    .select('*').eq('slug', slug).eq('status', 'published').eq('locale', locale).maybeSingle()

  if (!product && locale !== 'en') {
    const fallback = await db.from('products')
      .select('*').eq('slug', slug).eq('status', 'published').eq('locale', 'en').maybeSingle()
    product = fallback.data
  }

  if (!product) return { product: null, blocks: [], locale }

  let { data: blocks } = await db.from('product_blocks')
    .select('*').eq('product_id', product.id).eq('is_published', true).eq('locale', locale).order('sort_order')

  if ((!blocks || blocks.length === 0) && locale !== 'en') {
    const fallback = await db.from('product_blocks')
      .select('*').eq('product_id', product.id).eq('is_published', true).eq('locale', 'en').order('sort_order')
    blocks = fallback.data
  }

  return { product, blocks: blocks ?? [], locale }
}, {
  maxAge: 300,
  getKey: (event) => {
    const slug = getRouterParam(event, 'slug') || ''
    const locale = normalizeLocale(getQuery(event).locale)
    return `content:product:${slug}:${locale}`
  }
})