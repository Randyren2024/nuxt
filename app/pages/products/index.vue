<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
const { data } = await useFetch(() => `/api/content/products?locale=${locale.value}`)
const products = computed(() => data.value?.products ?? [])
const quoteHref = computed(() => `${localePath('/')}#home-quote`)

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

        <ul v-if="products.length" class="product-grid catalog__grid">
          <li v-for="product in products" :key="product.id">
            <ProductCard :product="product" />
          </li>
        </ul>

        <p v-else class="catalog__empty">{{ t('home.empty') }}</p>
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
  margin-block-start: 56px;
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
    margin-block-start: 40px;
  }
}
</style>
