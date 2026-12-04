const LOCALES = ['en', 'fr', 'de', 'es', 'pt', 'ar']

function localePath(locale: string, path: string): string {
  return locale === 'en' ? path : `/${locale}${path}`
}

export default cachedEventHandler(async () => {
  const db = serverSupabase()

  const { data: products } = await db.from('products')
    .select('slug, updated_at')
    .eq('status', 'published')
    .eq('locale', 'en')

  const entries: { url: string; lastmod?: string }[] = []

  for (const locale of LOCALES) {
    entries.push({ url: localePath(locale, '/') })
    for (const product of products ?? []) {
      entries.push({
        url: localePath(locale, `/products/${product.slug}`),
        lastmod: product.updated_at || undefined
      })
    }
  }

  return entries
}, { maxAge: 300 })