const LOCALES = ['en', 'fr', 'de', 'es', 'pt', 'ar']

function normalizeLocale(raw: unknown): string {
  const value = String(raw || '').toLowerCase()
  return LOCALES.includes(value) ? value : 'en'
}

export default cachedEventHandler(async (event) => {
  const locale = normalizeLocale(getQuery(event).locale)
  const documents = (await import('../../../content/documents.json')).default as Array<{ __locale: string; [key: string]: any }>

  const rows = documents.filter((d) => d.__locale === locale || d.__locale === 'en')
  const dedup = new Map<string, typeof rows[0]>()
  for (const d of rows) {
    if (!dedup.has(d.slug)) dedup.set(d.slug, d)
  }

  return {
    documents: Array.from(dedup.values()).map((d) => ({
      id: d.id,
      slug: d.slug,
      file_url: d.file_url || null,
      file_size: d.file_size ?? null,
      product_id: d.product_id ?? null,
      published: true,
      created_at: d.created_at || '',
      title: d.title || d.slug,
      description: d.description || '',
    })),
    locale,
  }
}, {
  maxAge: 60,
  getKey: (event) => `content:documents:${normalizeLocale(getQuery(event).locale)}`
})
