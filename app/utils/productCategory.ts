export type ProductCategory = 'agricultural' | 'cargo' | 'cleaning'

// Stable category mapping for known products so filtering and badges never depend
// on localized copy or slugs being parsed as English keywords.
const SLUG_CATEGORIES: Record<string, ProductCategory> = {
  c500: 'cargo',
  d15r: 'cleaning'
}

const CATEGORY_PATTERNS: Array<{ key: ProductCategory; pattern: RegExp }> = [
  {
    key: 'agricultural',
    pattern:
      /agric|spray|plant|crop|farming|fp800|agrar|landwirtsch|spritz|pflanz|aéro|agri|aspers|sembr|pulveriz|cultivo|زراع|رش|محصول/i
  },
  {
    key: 'cargo',
    pattern:
      /cargo|lift|transport|delivery|logistics|heavy|fracht|schwerlast|logistik|liefer|charge|levage|colis|logistique|lourde|carga|eleva|logístic|pesad|شحن|حمولة|نقل|ثقيل/i
  },
  {
    key: 'cleaning',
    pattern:
      /clean|facade|wash|window|tethered|reinig|fassad|wasch|fenster|nettoy|façad|lavage|vitre|limpiez|fachad|lavado|ventana|limpeza|fachada|lavagem|janela|تنظيف|واجه|غسيل|نافذ/i
  }
]

export function productCategory(product: {
  slug?: string | null
  name?: string | null
  tagline?: string | null
}): ProductCategory | null {
  const slug = String(product.slug || '').trim().toLowerCase()
  if (slug && SLUG_CATEGORIES[slug]) return SLUG_CATEGORIES[slug]

  const hay = `${product.slug || ''} ${product.name || ''} ${product.tagline || ''}`
  for (const { key, pattern } of CATEGORY_PATTERNS) {
    if (pattern.test(hay)) return key
  }
  return null
}
