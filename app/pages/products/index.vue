<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
const siteUrl = useRuntimeConfig().public.siteUrl as string
const route = useRoute()
const router = useRouter()
const { data } = await useFetch(() => `/api/content/products?locale=${locale.value}`)
const products = computed(() => data.value?.products ?? [])
const quoteHref = computed(() => `${localePath('/')}#home-quote`)

const categories = computed(() => [
  { key: 'all', label: t('products.all') },
  { key: 'agricultural', label: t('products.category.agricultural') },
  { key: 'cargo', label: t('products.category.cargo') },
  { key: 'cleaning', label: t('products.category.cleaning') }
])

const activeCategory = computed(() => {
  const raw = String(route.query.category || 'all').toLowerCase()
  return categories.value.some((c) => c.key === raw) ? raw : 'all'
})

const filteredProducts = computed(() => {
  if (activeCategory.value === 'all') return products.value
  return products.value.filter((p: any) => productCategory(p) === activeCategory.value)
})

function setCategory(key: string) {
  router.push({
    path: localePath('/products'),
    query: key === 'all' ? {} : { category: key }
  })
}

const localizedPath = computed(() =>
  locale.value === 'en' ? '/products' : `/${locale.value}/products`
)
const baseUrl = computed(() => siteUrl.replace(/\/$/, ''))
const defaultOgImage = computed(() => `${baseUrl.value}/og-default.jpg`)

useSeoMeta({
  title: () => t('catalog.seo.title'),
  description: () => t('catalog.seo.description'),
  ogTitle: () => t('catalog.seo.title'),
  ogDescription: () => t('catalog.seo.description'),
  ogType: 'website',
  ogImage: () => defaultOgImage.value,
  twitterCard: 'summary_large_image',
  twitterTitle: () => t('catalog.seo.title'),
  twitterDescription: () => t('catalog.seo.description'),
  twitterImage: () => defaultOgImage.value
})

useHead(useLocaleSeoHead())

const structuredData = computed(() => {
  const items = products.value.map((p: any, index: number) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: p.name,
    url: `${baseUrl.value}${localePath(`/products/${p.slug}`)}`
  }))
  const graph: Record<string, any>[] = []
  if (items.length) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: t('catalog.title'),
      numberOfItems: items.length,
      itemListElement: items
    })
  }
  graph.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t('nav.home'), item: `${baseUrl.value}${localePath('/')}` },
      { '@type': 'ListItem', position: 2, name: t('catalog.title'), item: `${baseUrl.value}${localizedPath.value}` }
    ]
  })
  return graph
})

useHead({
  script: computed(() => [
    { type: 'application/ld+json', children: JSON.stringify(structuredData.value) }
  ])
})
</script>

<template>
  <div class="catalog-page">
    <SiteHeader :quote-href="quoteHref" />
    <main id="main-content" class="catalog">
      <div class="container">
        <header class="catalog__head">
          <p class="eyebrow">{{ t('catalog.eyebrow') }}</p>
          <h1 class="catalog__title">{{ t('catalog.title') }}</h1>
          <p class="lede">{{ t('catalog.description') }}</p>
        </header>

        <div class="filter-bar" role="group" :aria-label="t('catalog.filterLabel')">
          <button
            v-for="cat in categories"
            :key="cat.key"
            type="button"
            class="filter-chip"
            :class="{ 'filter-chip--active': activeCategory === cat.key }"
            :aria-pressed="activeCategory === cat.key"
            @click="setCategory(cat.key)"
          >
            {{ cat.label }}
          </button>
        </div>

        <ul v-if="filteredProducts.length" class="product-grid catalog__grid">
          <li v-for="product in filteredProducts" :key="product.id">
            <ProductCard :product="product" />
          </li>
        </ul>

        <p v-else class="catalog__empty">{{ t('catalog.emptyFilter') }}</p>
      </div>
    </main>
  </div>
</template>

<style scoped>
.catalog-page {
  min-height: 100vh;
  background: var(--bg);
}

.catalog {
  min-height: 70vh;
  padding-block: 72px var(--section-y);
}

.catalog__head {
  max-width: 740px;
}

.catalog__title {
  margin-block-start: 14px;
  font-size: clamp(2.4rem, 6vw, 4.75rem);
  font-weight: 600;
  letter-spacing: -0.045em;
}

.catalog__grid {
  margin-block-start: 40px;
  padding: 0;
  list-style: none;
}

.catalog__empty {
  margin-block-start: 48px;
  padding-block: 48px;
  border-block: 1px solid var(--line);
  color: var(--text-mute);
}

@media (max-width: 720px) {
  .catalog {
    padding-block-start: 48px;
  }

  .catalog__grid {
    margin-block-start: 28px;
  }
}
</style>
