<script setup lang="ts">
import type { Component } from 'vue'
import ProductHero from '~/components/products/ProductHero.vue'
import KeyMetrics from '~/components/products/KeyMetrics.vue'
import OverviewSection from '~/components/products/OverviewSection.vue'
import FeatureList from '~/components/products/FeatureList.vue'
import EnduranceCurve from '~/components/products/EnduranceCurve.vue'
import NumberedCards from '~/components/products/NumberedCards.vue'
import Applications from '~/components/products/Applications.vue'
import VideoDemo from '~/components/products/VideoDemo.vue'
import SpecTable from '~/components/products/SpecTable.vue'
import FaqList from '~/components/products/FaqList.vue'
import QuoteForm from '~/components/products/QuoteForm.vue'
import EditionsTable from '~/components/products/EditionsTable.vue'
import PayloadGrid from '~/components/products/PayloadGrid.vue'
import Deployments from '~/components/products/Deployments.vue'
import RichText from '~/components/products/RichText.vue'

const blockMap: Record<string, Component> = {
  hero: ProductHero,
  metrics: KeyMetrics,
  overview: OverviewSection,
  feature_list: FeatureList,
  endurance_curve: EnduranceCurve,
  numbered_cards: NumberedCards,
  applications: Applications,
  video: VideoDemo,
  spec_table: SpecTable,
  faq: FaqList,
  quote: QuoteForm,
  editions: EditionsTable,
  payload_grid: PayloadGrid,
  deployments: Deployments,
  rich_text: RichText
}

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const { t, locale } = useI18n()
const siteUrl = useRuntimeConfig().public.siteUrl as string

const { data } = await useFetch(() => `/api/content/product/${slug.value}?locale=${locale.value}`)

const blocks = computed(() => data.value?.blocks ?? [])
const product = computed(() => data.value?.product ?? null)

const sectionIds = computed<Record<string, string>>(() => ({
  hero: `${slug.value}-top`,
  metrics: `${slug.value}-metrics`,
  overview: `${slug.value}-overview`,
  feature_list: `${slug.value}-architecture`,
  endurance_curve: `${slug.value}-endurance`,
  numbered_cards: `${slug.value}-envelope`,
  applications: `${slug.value}-applications`,
  video: `${slug.value}-video`,
  spec_table: `${slug.value}-specs`,
  faq: `${slug.value}-faq`,
  quote: `${slug.value}-quote`,
  editions: `${slug.value}-editions`,
  payload_grid: `${slug.value}-payloads`,
  deployments: `${slug.value}-deployments`
}))

const anchorFor = (b: any) => String(b?.data?.anchor || sectionIds.value[b.type] || '')

const navAnchors = computed(() => {
  const available = new Set(blocks.value.map((b: any) => b.type))
  return [
    { type: 'overview', id: `${slug.value}-overview`, label: t('nav.overview') },
    { type: 'feature_list', id: `${slug.value}-architecture`, label: t('nav.architecture') },
    { type: 'endurance_curve', id: `${slug.value}-endurance`, label: t('nav.endurance') },
    { type: 'spec_table', id: `${slug.value}-specs`, label: t('nav.specs') },
    { type: 'quote', id: `${slug.value}-quote`, label: t('nav.quote') }
  ]
    .filter((a) => available.has(a.type))
    .map(({ id, label }) => ({ id, label }))
})

const heroBlock = computed(() => blocks.value.find((b: any) => b.type === 'hero'))
const model = computed(() => {
  const raw = String(heroBlock.value?.data?.model || '')
  const first = raw.split('·')[0].trim().replace(/^PD-/i, '')
  return first || String(product.value?.name || '').split(' ')[0]
})

const footnotes = computed<string[]>(() => {
  const quote = blocks.value.find((b: any) => b.type === 'quote')
  const notes = quote?.data?.footnotes
  return Array.isArray(notes) ? notes : []
})

const localizedPath = computed(() =>
  locale.value === 'en' ? `/products/${slug.value}` : `/${locale.value}/products/${slug.value}`
)

useSeoMeta({
  title: () => product.value?.seo_title || product.value?.name,
  description: () => product.value?.seo_description,
  ogTitle: () => product.value?.seo_title || product.value?.name,
  ogDescription: () => product.value?.seo_description,
  ogType: 'website',
  ogUrl: () => `${siteUrl}${localizedPath.value}`,
  ogImage: () => heroBlock.value?.data?.hero_image_url
})

useHead(useLocaleHead())

const structuredData = computed(() => {
  const p = product.value
  if (!p) return null
  const image = heroBlock.value?.data?.hero_image_url || p.hero_image_url || undefined
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.seo_description || p.description || undefined,
    image: image || undefined,
    url: `${siteUrl}${localizedPath.value}`,
    brand: { '@type': 'Brand', name: 'Partdro' }
  }
})

useHead({
  script: computed(() =>
    structuredData.value
      ? [{ type: 'application/ld+json', children: JSON.stringify(structuredData.value) }]
      : []
  )
})
</script>

<template>
  <div class="product-page">
    <ProductNav
      :product-name="product?.name"
      :model="model"
      :anchors="navAnchors"
      :quote-href="`#${slug}-quote`"
    />

    <main v-if="product">
      <div
        v-for="b in blocks"
        :id="anchorFor(b)"
        :key="b.id"
        class="anchor"
      >
        <component :is="blockMap[b.type]" :block="b" :product-id="b.type === 'quote' ? product?.id : undefined" />
      </div>
    </main>

    <main v-else class="empty">
      <div class="container empty__inner">
        <p class="eyebrow">{{ t('empty.eyebrow') }}</p>
        <h1 class="section-title">{{ t('empty.title') }}</h1>
        <p class="lede">{{ t('empty.lede') }}</p>
        <NuxtLink class="btn empty__cta" to="/">{{ t('empty.cta') }}</NuxtLink>
      </div>
    </main>

    <ProductNotes :notes="footnotes" :product-name="product?.name" />
  </div>
</template>

<style scoped>
.product-page {
  min-height: 100vh;
  background: var(--bg);
}

.empty__inner {
  display: grid;
  gap: 14px;
  justify-items: start;
  padding-top: 40vh;
  padding-bottom: 20vh;
}

.empty__cta {
  margin-top: 12px;
}
</style>