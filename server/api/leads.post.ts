const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const LOCALES = ['en', 'fr', 'de', 'es', 'pt', 'ar']

function str(value: unknown, max: number) {
  return typeof value === 'string' || typeof value === 'number' ? String(value).trim().slice(0, max) : ''
}

function normalizeLocale(raw: unknown): string {
  const value = str(raw, 8).toLowerCase()
  return LOCALES.includes(value) ? value : 'en'
}

export default defineEventHandler(async (event) => {
  const ip = getRequestIP(event, { xForwardedFor: true }) ?? 'unknown'
  if (!rateLimit(`leads:${ip}`, 5, 60_000)) {
    throw createError({ statusCode: 429, statusMessage: 'too many requests' })
  }

  const b = await readBody(event)

  if (str(b?.website, 200)) {
    throw createError({ statusCode: 400, statusMessage: 'rejected' })
  }

  const email = str(b?.email, 254)
  if (!EMAIL_RE.test(email)) {
    throw createError({ statusCode: 400, statusMessage: 'valid email required' })
  }

  const productId = typeof b?.product_id === 'string' && UUID_RE.test(b.product_id) ? b.product_id : null
  const locale = normalizeLocale(b?.locale)

  const { error } = await serverSupabase().from('leads').insert({
    product_id: productId,
    email,
    name: str(b?.name, 120),
    company: str(b?.company, 160),
    phone: str(b?.phone, 60),
    country: str(b?.country, 80),
    edition: str(b?.edition, 120),
    message: str(b?.message, 2000),
    form_name: 'quote_form',
    source: 'landing',
    locale
  })

  if (error) {
    console.error('lead insert failed', error.message)
    throw createError({ statusCode: 500, statusMessage: 'Unable to submit lead' })
  }

  return { ok: true }
})