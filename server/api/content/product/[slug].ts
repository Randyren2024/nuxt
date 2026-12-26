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

  // Flatten seo_meta JSONB into top-level fields for frontend use
  if (product.seo_meta && typeof product.seo_meta === 'object') {
    product.seo_title = product.seo_meta.title
    product.seo_description = product.seo_meta.description
    product.og_title = product.seo_meta.og_title
    product.og_description = product.seo_meta.og_description
    product.og_image = product.seo_meta.og_image
    product.twitter_card = product.seo_meta.twitter_card
    product.canonical = product.seo_meta.canonical
    product.hreflang = product.seo_meta.hreflang
    product.structured_data = product.seo_meta.structured_data
    product.robots_index = product.seo_meta.robots_index
    product.focus_keyword = product.seo_meta.focus_keyword
  }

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