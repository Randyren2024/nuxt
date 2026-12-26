const LOCALES = ['en', 'fr', 'de', 'es', 'pt', 'ar']

function normalizeLocale(raw: unknown): string {
  const value = String(raw || '').toLowerCase()
  return LOCALES.includes(value) ? value : 'en'
}

export default cachedEventHandler(async (event) => {
  const locale = normalizeLocale(getQuery(event).locale)
  const db = serverSupabase()

  let { data: blocks, error } = await db.from('home_blocks')
    .select('*').eq('is_published', true).eq('locale', locale).order('sort_order')

  if (error) {
    throw createError({ statusCode: 503, statusMessage: 'Home content is temporarily unavailable' })
  }

  if ((!blocks || blocks.length === 0) && locale !== 'en') {
    const fallback = await db.from('home_blocks')
      .select('*').eq('is_published', true).eq('locale', 'en').order('sort_order')

    if (fallback.error) {
      throw createError({ statusCode: 503, statusMessage: 'Home content is temporarily unavailable' })
    }
    blocks = fallback.data
  }

  return { blocks: blocks ?? [], locale }
}, {
  maxAge: 60,
  getKey: (event) => `content:home:${normalizeLocale(getQuery(event).locale)}`
})
