<script setup lang="ts">
interface Product {
  id: string
  slug: string
  name: string
  tagline?: string | null
  hero_image_url?: string | null
}

const props = defineProps<{ product: Product }>()
const localePath = useLocalePath()
const { t } = useI18n()
const productPath = computed(() => localePath(`/products/${props.product.slug}`))

const category = computed(() => {
  const hay = `${props.product.slug} ${props.product.name} ${props.product.tagline || ''}`.toLowerCase()
  if (/agric|spray|plant|crop|fp800|farming/.test(hay)) return t('products.category.agricultural')
  if (/cargo|lift|transport|delivery|logistics|heavy/.test(hay)) return t('products.category.cargo')
  if (/clean|facade|wash|window|tethered/.test(hay)) return t('products.category.cleaning')
  return null
})
</script>

<template>
  <article class="product-card">
    <NuxtLink :to="productPath" class="product-card__link">
      <span class="product-card__media">
        <img
          v-if="props.product.hero_image_url"
          :src="props.product.hero_image_url"
          :alt="props.product.name"
          loading="lazy"
        >
        <span v-else class="product-card__placeholder" aria-hidden="true">PARTEDRO</span>
        <span v-if="category" class="product-card__badge">{{ category }}</span>
      </span>
      <span class="product-card__body">
        <span class="product-card__name">{{ props.product.name }}</span>
        <span v-if="props.product.tagline" class="product-card__tagline">{{ props.product.tagline }}</span>
        <span class="product-card__arrow" aria-hidden="true">↗</span>
      </span>
    </NuxtLink>
  </article>
</template>

<style scoped>
.product-card {
  min-width: 0;
  height: 100%;
}

.product-card__link {
  display: flex;
  height: 100%;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  transition: border-color var(--duration-fast) ease, box-shadow var(--duration-base) var(--ease-out);
}

.product-card__link:hover,
.product-card__link:focus-visible {
  border-color: var(--primary);
  box-shadow: var(--shadow-sm);
}

.product-card__media {
  position: relative;
  display: grid;
  aspect-ratio: 4 / 3;
  place-items: center;
  overflow: hidden;
  padding: 24px;
  border-block-end: 1px solid var(--line);
  background: var(--brand-fog);
}

.product-card__media img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform var(--duration-base) var(--ease-out);
}

.product-card__link:hover .product-card__media img {
  transform: scale(1.025);
}

.product-card__badge {
  position: absolute;
  inset-block-start: 12px;
  inset-inline-start: 12px;
  padding: 4px 10px;
  border-radius: var(--radius-sm);
  background: rgba(255, 255, 255, 0.92);
  color: var(--primary-soft);
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.product-card__placeholder {
  color: var(--text-mute);
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.12em;
}

.product-card__body {
  position: relative;
  display: block;
  flex: 1;
  padding-block: 22px 24px;
  padding-inline: 22px 48px;
}

.product-card__name {
  display: block;
  color: var(--text);
  font-size: 1.02rem;
  font-weight: 600;
  line-height: 1.45;
  overflow-wrap: anywhere;
}

.product-card__tagline {
  display: block;
  margin-block-start: 9px;
  color: var(--text-dim);
  font-size: 0.82rem;
  line-height: 1.65;
  overflow-wrap: anywhere;
}

.product-card__arrow {
  position: absolute;
  inset-block-start: 22px;
  inset-inline-end: 22px;
  color: var(--primary-soft);
  font-size: 1.1rem;
}

[dir='rtl'] .product-card__arrow {
  transform: scaleX(-1);
}

@media (prefers-reduced-motion: reduce) {
  .product-card__link:hover .product-card__media img {
    transform: none;
  }
}
</style>
