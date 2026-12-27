const LOCALES = ['en', 'fr', 'de', 'es', 'pt', 'ar']

function normalizeLocale(raw: unknown): string {
  const value = String(raw || '').toLowerCase()
  return LOCALES.includes(value) ? value : 'en'
}

export default cachedEventHandler(async (event) => {
  const locale = normalizeLocale(getQuery(event).locale)
  const params = event.context.params as { slug?: string }
  const slug = String(params.slug || '')
  const news = (await import('../../../../content/news.json')).default as Array<{ __locale: string; slug: string; [key: string]: any }>

  const all = news.filter((n) => n.slug === slug)
  const row = pickByLocale(all, locale)
  if (!row) {
    throw createError({ statusCode: 404, statusMessage: 'News article not found' })
  }

  const availableLangs = [...new Set(all.map((n) => n.__locale))]
  if (!availableLangs.includes('en')) availableLangs.unshift('en')

  return {
    post: {
      id: row.id,
      slug: row.slug,
      category: row.category || '',
      image_url: row.cover?.url || '',
      published: true,
      published_at: row.publishedAt || '',
      created_at: row.updatedAt || '',
      title: row.title || row.slug,
      summary: row.summary || '',
      content: row.content || '',
      availableLangs,
    },
    locale,
  }
}, {
  maxAge: 60,
  getKey: (event) => {
    const p = event.context.params as { slug?: string }
    return `content:news:${normalizeLocale(getQuery(event).locale)}:${p.slug}`
  }
})

function pickByLocale<T extends { __locale: string }>(rows: T[], locale: string): T | undefined {
  return rows.find((r) => r.__locale === locale) ?? rows.find((r) => r.__locale === 'en')
}
