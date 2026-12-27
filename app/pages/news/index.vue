<script setup lang="ts">
const { t, locale } = useI18n()
const route = useRoute()
const siteUrl = useRuntimeConfig().public.siteUrl as string
const localePath = useLocalePath()

const { data } = await useFetch(() => `/api/content/news?locale=${locale.value}`)
const posts = computed(() => data.value?.posts ?? [])

const localizedPath = computed(() => (locale.value === 'en' ? '/news' : `/${locale.value}/news`))
const baseUrl = computed(() => siteUrl.replace(/\/$/, ''))
const defaultOgImage = computed(() => `${baseUrl.value}/og-default.jpg`)
const canonicalUrl = computed(() =>
  locale.value === 'en' ? `${baseUrl.value}/news` : `${baseUrl.value}/${locale.value}/news`
)

useSeoMeta({
  title: () => t('meta.news.title'),
  description: () => t('meta.news.description'),
  ogTitle: () => t('meta.news.title'),
  ogDescription: () => t('meta.news.description'),
  ogType: 'website',
  ogImage: () => defaultOgImage.value,
  ogUrl: () => canonicalUrl.value,
  twitterCard: 'summary_large_image',
  twitterTitle: () => t('meta.news.title'),
  twitterDescription: () => t('meta.news.description'),
  twitterImage: () => defaultOgImage.value
})

useHead({
  link: [
    { rel: 'canonical', href: canonicalUrl.value },
    { rel: 'alternate', hreflang: 'en', href: `${baseUrl.value}/news` },
    { rel: 'alternate', hreflang: 'x-default', href: `${baseUrl.value}/news` }
  ]
})

const articlePath = (post: any) =>
  locale.value === 'en' || post.availableLangs?.includes(locale.value)
    ? localePath(`/news/${post.slug}`)
    : `/news/${post.slug}`
</script>

<template>
  <div class="news-page">
    <SiteHeader :anchors="[]" quote-href="#news" />

    <div class="page-header">
      <div class="container">
        <h1>{{ t('meta.news.title') }}</h1>
        <p>{{ t('news.subtitle') }}</p>
      </div>
    </div>

    <div class="page-section">
      <div class="container">
        <div class="news__grid">
          <div
            v-for="post in posts"
            :key="post.slug"
            class="news__card"
          >
            <div class="news__card-image">
              <img
                :src="post.image_url || '/images/placeholder.svg'"
                :alt="post.title"
                loading="lazy"
                decoding="async"
                onerror="this.src='/images/placeholder.svg'"
              />
            </div>
            <div class="news__card-body">
              <div class="news__meta">
                <span v-if="post.published_at">{{ post.published_at.slice(0, 10) }}</span>
                <span class="news__tag">{{ post.category }}</span>
              </div>
              <h3>{{ post.title }}</h3>
              <p>{{ post.summary }}</p>
              <a
                :href="articlePath(post)"
                class="news__link"
              >
                {{ t('news.readMore') }} <span class="link-arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.news-page {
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

.news__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(18px, 2.2vw, 28px);
}

.news__card {
  display: grid;
  grid-template-columns: minmax(180px, 38%) minmax(0, 1fr);
  overflow: hidden;
  min-width: 0;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
}

.news__card:hover {
  transform: translateY(-3px);
  border-color: color-mix(in srgb, var(--primary) 40%, var(--line));
  box-shadow: var(--shadow);
}

.news__card-image {
  min-height: 100%;
  overflow: hidden;
  background: var(--bg-alt);
}

.news__card-image img {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 230px;
  object-fit: cover;
  transition: transform 0.45s ease;
}

.news__card:hover .news__card-image img {
  transform: scale(1.035);
}

.news__card-body {
  display: flex;
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  padding: clamp(18px, 2vw, 28px);
}

.news__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  margin-bottom: 14px;
  color: var(--text-mute);
  font-size: 12px;
}

.news__tag {
  border: 1px solid color-mix(in srgb, var(--primary) 30%, var(--line));
  border-radius: 999px;
  color: var(--primary);
  background: color-mix(in srgb, var(--primary) 10%, var(--surface));
  padding: 2px 8px;
  font-size: 11px;
  font-weight: 600;
}

.news__card-body h3 {
  margin: 0 0 10px;
  color: var(--text);
  font-family: var(--font-display, inherit);
  font-size: clamp(19px, 2vw, 24px);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.news__card-body p {
  margin: 0 0 18px;
  color: var(--text-mute);
  font-size: 14px;
  line-height: 1.7;
}

.news__link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: auto;
  color: var(--primary);
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
}

.news__link:hover {
  color: var(--primary-hover);
  gap: 10px;
}

.link-arrow {
  font-size: 14px;
}

@media (max-width: 900px) {
  .news__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .news__card {
    grid-template-columns: 1fr;
  }
  .news__card-image img {
    min-height: 0;
    height: 210px;
  }
  .news__card-body {
    padding: 20px;
  }
}
</style>
