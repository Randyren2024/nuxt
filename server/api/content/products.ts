const LOCALES = ['en', 'fr', 'de', 'es', 'pt', 'ar']

function normalizeLocale(raw: unknown): string {
  const value = String(raw || '').toLowerCase()
  return LOCALES.includes(value) ? value : 'en'
}

export default cachedEventHandler(async (event) => {
  const locale = normalizeLocale(getQuery(event).locale)
  const db = serverSupabase()

  let { data: products, error } = await db.from('products')
    .select('id, slug, name, tagline, status, locale, hero_image_url')
    .eq('status', 'published')
    .eq('locale', locale)
    .order('published_at', { ascending: false })

  if (error) {
    throw createError({ statusCode: 503, statusMessage: 'Product content is temporarily unavailable' })
  }

  if ((!products || products.length === 0) && locale !== 'en') {
    const fallback = await db.from('products')
      .select('id, slug, name, tagline, status, locale, hero_image_url')
      .eq('status', 'published')
      .eq('locale', 'en')
      .order('published_at', { ascending: false })

    if (fallback.error) {
      throw createError({ statusCode: 503, statusMessage: 'Product content is temporarily unavailable' })
    }
    products = fallback.data
  }

  return { products: products ?? [], locale }
}, {
  maxAge: 60,
  getKey: (event) => `content:products:${normalizeLocale(getQuery(event).locale)}`
})
