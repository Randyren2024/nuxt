<script setup lang="ts">
const { t, locale } = useI18n()
const route = useRoute()
const router = useRouter()
const siteUrl = useRuntimeConfig().public.siteUrl as string
const localePath = useLocalePath()

const { data } = await useFetch(() => `/api/content/cases?locale=${locale.value}`)
const cases = computed(() => data.value?.cases ?? [])

const localizedPath = computed(() => (locale.value === 'en' ? '/cases' : `/${locale.value}/cases`))
const baseUrl = computed(() => siteUrl.replace(/\/$/, ''))
const defaultOgImage = computed(() => `${baseUrl.value}/og-default.jpg`)

useSeoMeta({
  title: () => t('meta.cases.title'),
  description: () => t('meta.cases.description'),
  ogTitle: () => t('meta.cases.title'),
  ogDescription: () => t('meta.cases.description'),
  ogType: 'website',
  ogImage: () => defaultOgImage.value,
  twitterCard: 'summary_large_image',
  twitterTitle: () => t('meta.cases.title'),
  twitterDescription: () => t('meta.cases.description'),
  twitterImage: () => defaultOgImage.value
})

useHead({
  link: [
    { rel: 'canonical', href: `${baseUrl.value}${localizedPath.value}` }
  ]
})
</script>

<template>
  <div class="cases-page">
    <SiteHeader :anchors="[]" quote-href="#cases-cta" />

    <div class="page-header">
      <div class="container">
        <h1>{{ t('cases.title') }}</h1>
        <p>{{ t('cases.subtitle') }}</p>
      </div>
    </div>

    <div class="page-section">
      <div class="container">
        <div class="cases__grid">
          <div
            v-for="c in cases"
            :key="c.slug"
            class="cases__card"
          >
            <div class="cases__card-image">
              <img
                :src="c.image_url || '/images/placeholder.svg'"
                :alt="c.title"
                loading="lazy"
                decoding="async"
                onerror="this.src='/images/placeholder.svg'"
              />
            </div>
            <div class="cases__card-body">
              <h3>{{ c.title }}</h3>
              <p class="cases__meta">
                <span class="cases__label">{{ t('cases.location') }}</span>
                <span class="cases__value">{{ c.location }}</span>
              </p>
              <p class="cases__desc">{{ c.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cases-page {
  min-height: 100vh;
  background: var(--bg);
}

.page-header {
  padding-block: 72px var(--section-y);
}

.page-header .container {
  max-width: 740px;
}

.page-header h1 {
  font-size: clamp(2.4rem, 6vw, 4.75rem);
  font-weight: 600;
  letter-spacing: -0.045em;
  margin-block-start: 14px;
}

.page-header p {
  color: var(--text-mute);
  font-size: 1.125rem;
  line-height: 1.7;
}

.page-section {
  min-height: 70vh;
  padding-block: 72px var(--section-y);
}

.cases__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(18px, 2.2vw, 28px);
}

.cases__card {
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
  display: flex;
  flex-direction: column;
}

.cases__card:hover {
  transform: translateY(-4px);
  border-color: color-mix(in srgb, var(--primary) 40%, var(--line));
  box-shadow: var(--shadow);
}

.cases__card-image {
  height: clamp(190px, 20vw, 250px);
  overflow: hidden;
  background: var(--bg-alt);
}

.cases__card-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.45s ease;
}

.cases__card:hover .cases__card-image img {
  transform: scale(1.04);
}

.cases__card-body {
  padding: 22px 24px 24px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.cases__card-body h3 {
  margin: 0 0 10px;
  color: var(--text);
  font-family: var(--font-display, inherit);
  font-size: 21px;
  font-weight: 700;
  line-height: 1.2;
}

.cases__meta {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 0 0 10px;
  color: var(--text-mute);
  font-size: 13px;
  line-height: 1.6;
}

.cases__label {
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  font-size: 11px;
}

.cases__desc {
  display: block;
  margin: 12px 0 0;
  color: var(--text-mute);
  font-size: 14px;
  line-height: 1.75;
  flex: 1;
}

@media (max-width: 992px) {
  .cases__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .cases__grid {
    grid-template-columns: 1fr;
  }
  .cases__card-image {
    height: 220px;
  }
}
</style>
