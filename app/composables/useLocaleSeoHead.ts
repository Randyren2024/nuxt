// Region-aware Open Graph locales paired with the short, IETF-style locale
// codes used for hreflang in nuxt.config.ts.
const OG_LOCALES: Record<string, string> = {
  en: 'en_US',
  fr: 'fr_FR',
  de: 'de_DE',
  es: 'es_ES',
  pt: 'pt_PT',
  ar: 'ar'
}

/**
 * Wraps `useLocaleHead()` so canonical + hreflang links use short language
 * codes while `og:locale` keeps the Open Graph `language_TERRITORY` format.
 */
export function useLocaleSeoHead() {
  const head = useLocaleHead()
  return computed(() => {
    const value = head.value
    return {
      ...value,
      meta: value.meta.map((tag) => {
        if (tag.property !== 'og:locale' && tag.property !== 'og:locale:alternate') {
          return tag
        }
        const code = String(tag.content || '')
        return { ...tag, content: OG_LOCALES[code] || code }
      })
    }
  })
}
