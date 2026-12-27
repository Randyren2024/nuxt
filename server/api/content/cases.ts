const LOCALES = ['en', 'fr', 'de', 'es', 'pt', 'ar']

function normalizeLocale(raw: unknown): string {
  const value = String(raw || '').toLowerCase()
  return LOCALES.includes(value) ? value : 'en'
}

export default cachedEventHandler(async (event) => {
  const locale = normalizeLocale(getQuery(event).locale)
  const cases = (await import('../../../content/cases.json')).default as Array<{ __locale: string; [key: string]: any }>

  const rows = cases.filter((c) => c.__locale === locale || c.__locale === 'en')
  const dedup = new Map<string, typeof rows[0]>()
  for (const c of rows) {
    if (!dedup.has(c.slug)) dedup.set(c.slug, c)
  }

  return {
    cases: Array.from(dedup.values()).map((c) => ({
      id: c.id,
      slug: c.slug,
      image_url: c.image_url || '',
      product_id: c.product_id ?? null,
      published: true,
      created_at: c.created_at || '',
      title: c.title || c.slug,
      description: c.description || '',
      location: c.location || '',
    })),
    locale,
  }
}, {
  maxAge: 60,
  getKey: (event) => `content:cases:${normalizeLocale(getQuery(event).locale)}`
})
