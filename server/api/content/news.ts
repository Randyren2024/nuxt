const LOCALES = ['en', 'fr', 'de', 'es', 'pt', 'ar']

function normalizeLocale(raw: unknown): string {
  const value = String(raw || '').toLowerCase()
  return LOCALES.includes(value) ? value : 'en'
}

function groupBySlug<T extends { __locale: string; slug: string }>(rows: T[]): Map<string, T[]> {
  const map = new Map<string, T[]>()
  for (const row of rows) {
    if (!map.has(row.slug)) map.set(row.slug, [])
    map.get(row.slug)!.push(row)
  }
  return map
}

function pick<T extends { __locale: string }>(rows: T[], locale: string): T | undefined {
  return rows.find((r) => r.__locale === locale) ?? rows.find((r) => r.__locale === 'en')
}

export default cachedEventHandler(async (event) => {
  const locale = normalizeLocale(getQuery(event).locale)
  const news = (await import('../../../content/news.json')).default as Array<{ __locale: string; [key: string]: any }>
  const bySlug = groupBySlug(news)

  const posts = [...bySlug.values()]
    .map((all) => ({ all, row: pick(all, locale) }))
    .filter((x): x is { all: typeof all; row: typeof row } => Boolean(x.row))
    .map((x) => {
      const r = x.row!
      const availableLangs = [...new Set(x.all.map((a) => a.__locale))]
      if (!availableLangs.includes('en')) availableLangs.unshift('en')
      return {
        id: r.id,
        slug: r.slug,
        category: r.category || '',
        image_url: r.cover?.url || '',
        published: true,
        published_at: r.publishedAt || '',
        created_at: r.updatedAt || '',
        title: r.title || r.slug,
        summary: r.summary || '',
        content: r.content || '',
        availableLangs,
      }
    })
    .sort((a, b) => (b.published_at || '').localeCompare(a.published_at || ''))

  return { posts, locale }
}, {
  maxAge: 60,
  getKey: (event) => `content:news:${normalizeLocale(getQuery(event).locale)}`
})
