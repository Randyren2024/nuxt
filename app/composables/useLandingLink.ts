/**
 * Resolves landing-block anchor tokens such as `#quote` or `#specs`
 * against the current product slug (e.g. `#c500-quote`), so seed data
 * stays reusable across products and localized routes.
 */
export function useLandingLink() {
  const route = useRoute()
  const slug = computed(() => String(route.params.slug || ''))

  const tokenMap = computed<Record<string, string>>(() => ({
    top: `${slug.value}-top`,
    overview: `${slug.value}-overview`,
    specs: `${slug.value}-specs`,
    quote: `${slug.value}-quote`,
    faq: `${slug.value}-faq`,
    notes: `${slug.value}-notes`
  }))

  return (href?: string | null): string => {
    const raw = String(href || '')
    if (!raw) return ''
    if (/^(https?:|mailto:|tel:)/i.test(raw)) return raw
    if (!raw.startsWith('#')) return raw
    const key = raw.slice(1)
    return `#${tokenMap.value[key] || key}`
  }
}
