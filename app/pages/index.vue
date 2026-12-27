<script setup lang="ts">
import type { Component } from 'vue'
import HomeHero from '~/components/home/HomeHero.vue'
import HomeProducts from '~/components/home/HomeProducts.vue'
import HomeCapabilities from '~/components/home/HomeCapabilities.vue'
import HomeApplications from '~/components/home/HomeApplications.vue'
import QuoteForm from '~/components/products/QuoteForm.vue'

const blockMap: Record<string, Component> = {
  hero: HomeHero,
  products: HomeProducts,
  capabilities: HomeCapabilities,
  applications: HomeApplications,
  quote: QuoteForm
}

const sectionIds: Record<string, string> = {
  hero: 'home-hero',
  products: 'home-products',
  capabilities: 'home-capabilities',
  applications: 'home-applications',
  quote: 'home-quote'
}

const { t, locale } = useI18n()
const siteUrl = useRuntimeConfig().public.siteUrl as string
const homeUrl = computed(() => `/api/content/home?locale=${locale.value}`)
const productsUrl = computed(() => `/api/content/products?locale=${locale.value}`)

const [{ data: homeData, error: homeError }, { data: productsData, error: productsError }] = await Promise.all([
  useFetch(homeUrl),
  useFetch(productsUrl)
])

const blocks = computed<any[]>(() =>
  (homeData.value?.blocks ?? [])
    .filter((b: any) => Boolean(blockMap[b.type]))
    .filter((b: any) => b.type !== 'products' || !productsError.value)
)
const products = computed<any[]>(() => productsData.value?.products ?? [])

const anchorFor = (b: any) => String(b?.data?.anchor || sectionIds[b.type] || '')

const navAnchors = computed(() => {
  const available = new Set(blocks.value.map((b: any) => b.type))
  return [
    { type: 'products', id: sectionIds.products, label: t('home.nav.products') },
    { type: 'capabilities', id: sectionIds.capabilities, label: t('home.nav.capabilities') },
    { type: 'applications', id: sectionIds.applications, label: t('home.nav.applications') }
  ]
    .filter((a) => available.has(a.type))
    .map(({ id, label }) => ({ id, label }))
})

const localizedPath = computed(() => (locale.value === 'en' ? '/' : `/${locale.value}`))
const baseUrl = computed(() => siteUrl.replace(/\/$/, ''))
const defaultOgImage = computed(() => `${baseUrl.value}/og-default.jpg`)

useSeoMeta({
  title: () => t('home.seo.title'),
  description: () => t('home.seo.description'),
  ogTitle: () => t('home.seo.title'),
  ogDescription: () => t('home.seo.description'),
  ogType: 'website',
  ogImage: () => defaultOgImage.value,
  twitterCard: 'summary_large_image',
  twitterTitle: () => t('home.seo.title'),
  twitterDescription: () => t('home.seo.description'),
  twitterImage: () => defaultOgImage.value
})

useHead(useLocaleSeoHead())

const structuredData = computed(() => [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: t('brand.name'),
    url: siteUrl,
    logo: `${siteUrl}/droneworld_logo.png`
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: t('brand.name'),
    url: `${siteUrl}${localizedPath.value}`,
    inLanguage: locale.value
  }
])

useHead({
  script: computed(() => [
    { type: 'application/ld+json', children: JSON.stringify(structuredData.value) }
  ])
})
</script>

<template>
  <div class="home-page">
    <SiteHeader :anchors="navAnchors" quote-href="#home-quote" />

    <main v-if="blocks.length" id="main-content">
      <div
        v-for="b in blocks"
        :id="anchorFor(b)"
        :key="b.id"
        class="anchor"
      >
        <component
          :is="blockMap[b.type]"
          :block="b"
          v-bind="b.type === 'products' ? { products } : {}"
        />
      </div>
    </main>

    <main v-else id="main-content" class="empty-state">
      <div class="container empty-state__inner">
        <p class="eyebrow">{{ t('brand.name') }}</p>
        <h1 class="empty-state__title">{{ t('home.seo.title') }}</h1>
        <p class="empty-state__text">{{ homeError ? t('form.error') : t('home.empty') }}</p>
      </div>
    </main>
  </div>
</template>

<style scoped>
.home-page {
  min-height: 100vh;
  background: var(--bg);
}
</style>
