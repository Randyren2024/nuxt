<script setup lang="ts">
interface Block {
  id: string
  type: string
  data: Record<string, unknown>
  sort_order: number
  is_published: boolean
}
interface ProductSummary {
  id: string
  slug: string
  name: string
  tagline?: string | null
  hero_image_url?: string | null
}
const props = defineProps<{ block: Block; products?: ProductSummary[] }>()
const d = computed(() => props.block.data as Record<string, any>)
const { t } = useI18n()
const localePath = useLocalePath()

const items = computed<ProductSummary[]>(() => {
  const all = props.products ?? []
  const slugs = Array.isArray(d.value.slugs)
    ? d.value.slugs.map((s: unknown) => String(s || '').trim()).filter(Boolean)
    : []
  let list = all
  if (slugs.length) {
    const bySlug = new Map(all.map((p) => [p.slug, p]))
    list = slugs.map((s: string) => bySlug.get(s)).filter((p): p is ProductSummary => Boolean(p))
  }
  const limit = Number(d.value.limit) > 0 ? Number(d.value.limit) : 6
  return list.slice(0, limit)
})
</script>

<template>
  <section class="section home-products">
    <div class="container">
      <div class="home-products__head">
        <SectionHeader :eyebrow="d.eyebrow" :title="d.title" :description="d.description" />
        <NuxtLink class="home-products__all" :to="localePath('/products')">
          {{ t('home.viewAll') }} <span class="home-products__arrow" aria-hidden="true">→</span>
        </NuxtLink>
      </div>

      <ul v-if="items.length" class="product-grid home-products__grid">
        <li v-for="product in items" :key="product.id">
          <ProductCard :product="product" />
        </li>
      </ul>

      <p v-else class="home-products__empty">{{ t('home.empty') }}</p>
    </div>
  </section>
</template>

<style scoped>
.home-products__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px 32px;
}

.home-products__all {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  gap: 10px;
  color: var(--primary-soft);
  font-size: 0.84rem;
  font-weight: 600;
  white-space: nowrap;
  transition: color var(--duration-fast) ease;
}

.home-products__all:hover {
  color: var(--primary-hover);
}

[dir='rtl'] .home-products__arrow {
  transform: scaleX(-1);
}

.home-products__grid {
  margin-block-start: 48px;
  padding: 0;
  list-style: none;
}

.home-products__empty {
  margin-block-start: 32px;
  color: var(--text-mute);
}
</style>
