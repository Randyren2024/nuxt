<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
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

function inferCategory(product: { slug?: string; name?: string; tagline?: string | null }) {
  const hay = `${product.slug || ''} ${product.name || ''} ${product.tagline || ''}`.toLowerCase()
  if (/agric|spray|plant|crop|fp800|farming/.test(hay)) return 'agricultural'
  if (/cargo|lift|transport|delivery|logistics|heavy/.test(hay)) return 'cargo'
  if (/clean|facade|wash|window|tethered/.test(hay)) return 'cleaning'
  return null
}

const filteredProducts = computed(() => {
  if (activeCategory.value === 'all') return products.value
  return products.value.filter((p: any) => inferCategory(p) === activeCategory.value)
})

function setCategory(key: string) {
  router.push({
    path: localePath('/products'),
    query: key === 'all' ? {} : { category: key }
  })
}

useSeoMeta({
  title: () => t('catalog.seo.title'),
  description: () => t('catalog.seo.description'),
  ogTitle: () => t('catalog.seo.title'),
  ogDescription: () => t('catalog.seo.description'),
  ogType: 'website'
})

useHead(useLocaleHead())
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

        <div class="filter-bar" role="tablist" :aria-label="t('catalog.filterLabel')">
          <button
            v-for="cat in categories"
            :key="cat.key"
            type="button"
            class="filter-chip"
            :class="{ 'filter-chip--active': activeCategory === cat.key }"
            :aria-selected="activeCategory === cat.key"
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
  padding-block: calc(var(--nav-h) + 72px) var(--section-y);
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
    padding-block-start: calc(var(--nav-h) + 48px);
  }

  .catalog__grid {
    margin-block-start: 28px;
  }
}
</style>
