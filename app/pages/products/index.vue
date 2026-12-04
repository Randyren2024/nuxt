<script setup lang="ts">
const { t, locale } = useI18n()
const { data } = await useFetch(() => `/api/content/products?locale=${locale.value}`)

const products = computed(() => data.value?.products ?? [])

const productPath = (slug: string) =>
  locale.value === 'en' ? `/products/${slug}` : `/${locale.value}/products/${slug}`

useHead(useLocaleHead())
</script>

<template>
  <main class="catalog">
    <div class="container">
      <p class="eyebrow">Catalog</p>
      <h1 class="catalog__title">All products</h1>

      <ul v-if="products.length" class="catalog__grid">
        <li v-for="product in products" :key="product.id" class="card">
          <NuxtLink :to="productPath(product.slug)" class="card__link">
            <span class="card__media">
              <img
                v-if="product.hero_image_url"
                :src="product.hero_image_url"
                :alt="product.name"
                loading="lazy"
              >
            </span>
            <span class="card__body">
              <span class="card__name">{{ product.name }}</span>
              <span v-if="product.tagline" class="card__tagline">{{ product.tagline }}</span>
            </span>
          </NuxtLink>
        </li>
      </ul>

      <p v-else class="catalog__empty">{{ t('home.empty') }}</p>
    </div>
  </main>
</template>

<style scoped>
.catalog {
  padding: calc(var(--nav-h) + 56px) 0 96px;
}

.catalog__title {
  margin: 12px 0 40px;
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 700;
  letter-spacing: -0.02em;
}

.catalog__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.card__link {
  display: block;
  height: 100%;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--bg-alt);
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.card__link:hover {
  border-color: var(--primary);
  transform: translateY(-2px);
}

.card__media {
  display: block;
  aspect-ratio: 16 / 10;
  background: var(--bg-deep);
}

.card__media img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card__body {
  display: block;
  padding: 18px 20px 22px;
}

.card__name {
  display: block;
  color: var(--text);
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.35;
}

.card__tagline {
  display: block;
  margin-top: 8px;
  color: var(--text-dim);
  font-size: 0.875rem;
  line-height: 1.5;
}

.catalog__empty {
  color: var(--text-mute);
}
</style>
