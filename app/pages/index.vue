<script setup lang="ts">
const { t, locale } = useI18n()
const siteUrl = useRuntimeConfig().public.siteUrl as string

const { data } = await useFetch(() => `/api/content/products?locale=${locale.value}`)

useHead(useLocaleHead())

const structuredData = computed(() => [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Partdro',
    url: siteUrl,
    logo: `${siteUrl}/brand/logo.webp`
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Partdro',
    url: siteUrl
  }
])

useHead({
  script: [{ type: 'application/ld+json', children: JSON.stringify(structuredData.value) }]
})
</script>

<template>
  <main class="home">
    <h1>Partdro</h1>
    <p v-if="!data?.products?.length">{{ t('home.empty') }}</p>
    <ul v-else>
      <li v-for="product in data.products" :key="product.id">
        <NuxtLink :to="locale === 'en' ? `/products/${product.slug}` : `/${locale}/products/${product.slug}`">{{ product.name }}</NuxtLink>
      </li>
    </ul>
  </main>
</template>

<style scoped>
.home {
  max-width: 800px;
  margin: 4rem auto;
  padding: 0 1rem;
  font-family: system-ui, sans-serif;
}
</style>