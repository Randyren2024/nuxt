const LOCALES = ['en', 'fr', 'de', 'es', 'pt', 'ar']

function normalizeLocale(raw: unknown): string {
  const value = String(raw || '').toLowerCase()
  return LOCALES.includes(value) ? value : 'en'
}

export default cachedEventHandler(async (event) => {
  const locale = normalizeLocale(getQuery(event).locale)
  const db = serverSupabase()

  let { data: products } = await db.from('products')
    .select('id, slug, name, tagline, status, locale, hero_image_url')
    .eq('status', 'published')
    .eq('locale', locale)
    .order('published_at', { ascending: false })

  if ((!products || products.length === 0) && locale !== 'en') {
    const fallback = await db.from('products')
      .select('id, slug, name, tagline, status, locale, hero_image_url')
      .eq('status', 'published')
      .eq('locale', 'en')
      .order('published_at', { ascending: false })
    products = fallback.data
  }

  return { products: products ?? [], locale }
}, {
  maxAge: 300,
  getKey: (event) => `content:products:${normalizeLocale(getQuery(event).locale)}`
})