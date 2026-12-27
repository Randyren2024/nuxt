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
import LandingHero from '~/components/landing/LandingHero.vue'
import LandingNav from '~/components/landing/LandingNav.vue'
import LandingIntro from '~/components/landing/LandingIntro.vue'
import LandingBento from '~/components/landing/LandingBento.vue'
import LandingShowcase from '~/components/landing/LandingShowcase.vue'
import LandingAccordion from '~/components/landing/LandingAccordion.vue'
import LandingCarousel from '~/components/landing/LandingCarousel.vue'
import LandingVideos from '~/components/landing/LandingVideos.vue'
import LandingApplications from '~/components/landing/LandingApplications.vue'
import LandingPackages from '~/components/landing/LandingPackages.vue'

const blockMap: Record<string, Component> = {
  hero: ProductHero,
  metrics: KeyMetrics,
  'power-metrics': KeyMetrics,
  overview: OverviewSection,
  feature_list: FeatureList,
  'feature-block': FeatureList,
  endurance_curve: EnduranceCurve,
  numbered_cards: NumberedCards,
  applications: Applications,
  video: VideoDemo,
  spec_table: SpecTable,
  specifications: SpecTable,
  faq: FaqList,
  quote: QuoteForm,
  'quote-cta': QuoteForm,
  editions: EditionsTable,
  payload_grid: PayloadGrid,
  deployments: Deployments,
  rich_text: RichText,
  landing_hero: LandingHero,
  landing_nav: LandingNav,
  landing_intro: LandingIntro,
  landing_bento: LandingBento,
  landing_showcase: LandingShowcase,
  showcase: LandingShowcase,
  landing_accordion: LandingAccordion,
  landing_carousel: LandingCarousel,
  landing_videos: LandingVideos,
  landing_applications: LandingApplications,
  landing_packages: LandingPackages,
  packages: LandingPackages
}

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const { t, locale } = useI18n()
const localePath = useLocalePath()
const siteUrl = useRuntimeConfig().public.siteUrl as string

const { data } = await useFetch(() => `/api/content/product/${slug.value}?locale=${locale.value}`)

const blocks = computed<any[]>(() => data.value?.blocks ?? [])
const product = computed(() => data.value?.product ?? null)

const isLanding = computed(() => blocks.value.some((b: any) => String(b.type).startsWith('landing_')))
const navBlocks = computed(() => blocks.value.filter((b: any) => b.type === 'landing_nav'))
const contentBlocks = computed(() => blocks.value.filter((b: any) => b.type !== 'landing_nav'))

const sectionIds = computed<Record<string, string>>(() => ({
  hero: `${slug.value}-top`,
  landing_hero: `${slug.value}-top`,
  metrics: `${slug.value}-metrics`,
  overview: `${slug.value}-overview`,
  landing_intro: `${slug.value}-overview`,
  landing_videos: `${slug.value}-videos`,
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
    { type: 'landing_intro', id: `${slug.value}-overview`, label: t('nav.overview') },
    { type: 'overview', id: `${slug.value}-overview`, label: t('nav.overview') },
    { type: 'feature_list', id: `${slug.value}-architecture`, label: t('nav.architecture') },
    { type: 'endurance_curve', id: `${slug.value}-endurance`, label: t('nav.endurance') },
    { type: 'spec_table', id: `${slug.value}-specs`, label: t('nav.specs') },
    { type: 'quote', id: `${slug.value}-quote`, label: t('nav.quote') }
  ]
    .filter((a) => available.has(a.type))
    .map(({ id, label }) => ({ id, label }))
})

const heroBlock = computed(() =>
  blocks.value.find((b: any) => b.type === 'hero' || b.type === 'landing_hero')
)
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

const baseUrl = computed(() => siteUrl.replace(/\/$/, ''))
const localizedPath = computed(() =>
  locale.value === 'en' ? `/products/${slug.value}` : `/${locale.value}/products/${slug.value}`
)
const canonicalUrl = computed(() => `${baseUrl.value}${localizedPath.value}`)
const homeUrl = computed(() => `${baseUrl.value}${localePath('/')}`)
const catalogUrl = computed(() => `${baseUrl.value}${localePath('/products')}`)

const seoMeta = computed<Record<string, any>>(() => {
  const raw = product.value?.seo_meta
  return raw && typeof raw === 'object' ? raw : {}
})
const seoTitle = computed(() =>
  product.value
    ? seoMeta.value.title || product.value.seo_title || product.value.name || ''
    : `${t('empty.title')} — ${t('brand.name')}`
)
const seoDescription = computed(() =>
  product.value
    ? seoMeta.value.description || product.value.seo_description || product.value.description || ''
    : t('empty.lede')
)
const ogTitle = computed(() => seoMeta.value.og_title || seoTitle.value)
const ogDescription = computed(() => seoMeta.value.og_description || seoDescription.value)
const ogImage = computed(
  () =>
    heroBlock.value?.data?.hero_image_url ||
    heroBlock.value?.data?.image_url ||
    seoMeta.value.og_image ||
    product.value?.hero_image_url ||
    undefined
)
const twitterCard = computed(() =>
  seoMeta.value.twitter_card === 'summary' ? 'summary' : 'summary_large_image'
)

if (import.meta.server && !product.value) {
  setResponseStatus(404)
}

useSeoMeta({
  title: () => seoTitle.value,
  description: () => seoDescription.value,
  robots: () => (product.value ? undefined : 'noindex, nofollow'),
  ogTitle: () => ogTitle.value,
  ogDescription: () => ogDescription.value,
  ogType: 'website',
  ogImage: () => ogImage.value,
  twitterCard: () => twitterCard.value,
  twitterTitle: () => ogTitle.value,
  twitterDescription: () => ogDescription.value,
  twitterImage: () => ogImage.value
})

useHead(useLocaleSeoHead())

const faqBlock = computed(() => blocks.value.find((b: any) => b.type === 'faq'))
const brandName = computed(() =>
  typeof seoMeta.value.brand === 'string' ? seoMeta.value.brand.trim() : ''
)
const categoryKey = computed(() => productCategory(product.value || {}))
const categoryLabel = computed(() =>
  categoryKey.value ? t(`products.category.${categoryKey.value}`) : ''
)

const structuredData = computed(() => {
  const p = product.value
  if (!p) return null
  const image =
    heroBlock.value?.data?.hero_image_url ||
    heroBlock.value?.data?.image_url ||
    p.hero_image_url ||
    undefined
  const graph: Record<string, any>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.name,
      description: seoDescription.value || undefined,
      image: image || undefined,
      url: canonicalUrl.value,
      model: model.value || undefined,
      category: categoryLabel.value || undefined,
      brand: brandName.value ? { '@type': 'Brand', name: brandName.value } : undefined
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t('nav.home'), item: homeUrl.value },
        { '@type': 'ListItem', position: 2, name: t('catalog.title'), item: catalogUrl.value },
        { '@type': 'ListItem', position: 3, name: p.name, item: canonicalUrl.value }
      ]
    }
  ]
  const faqItems = faqBlock.value?.data?.items
  if (Array.isArray(faqItems) && faqItems.length) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqItems
        .filter((item: any) => item?.question && item?.answer)
        .map((item: any) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer }
        }))
    })
  }
  return graph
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
  <div
    class="product-page"
    :class="{ 'theme-dark landing-page': isLanding, 'product-page--subnav': navBlocks.length > 0 }"
  >
    <SiteHeader
      :product-label="model"
      :anchors="navAnchors"
      :quote-href="`#${slug}-quote`"
      show-catalog-link
    />

    <component
      :is="blockMap[b.type]"
      v-for="b in navBlocks"
      :key="b.id"
      :block="b"
    />

    <main v-if="product" id="main-content">
      <div
        v-for="b in contentBlocks"
        :id="anchorFor(b) || undefined"
        :key="b.id"
        class="anchor"
      >
        <component :is="blockMap[b.type]" :block="b" :product-id="b.type === 'quote' ? product?.id : undefined" />
      </div>
    </main>

    <main v-else id="main-content" class="empty-state">
      <div class="container empty-state__inner">
        <p class="eyebrow">{{ t('empty.eyebrow') }}</p>
        <h1 class="empty-state__title">{{ t('empty.title') }}</h1>
        <p class="empty-state__text">{{ t('empty.lede') }}</p>
        <NuxtLink class="btn" :to="localePath('/')">{{ t('empty.cta') }}</NuxtLink>
      </div>
    </main>

    <ProductNotes :id="`${slug}-notes`" :notes="footnotes" :product-name="product?.name" />
  </div>
</template>

<style scoped>
.product-page {
  min-height: 100vh;
  background: var(--bg);
}

.product-page--subnav .anchor {
  scroll-margin-top: calc(var(--nav-h) + var(--subnav-h) + 16px);
}
</style>
