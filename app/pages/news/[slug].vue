<script setup lang="ts">
const { t, locale } = useI18n()
const route = useRoute()
const siteUrl = useRuntimeConfig().public.siteUrl as string
const localePath = useLocalePath()

const slug = String(route.params.slug || '')
const { data } = await useFetch(() => `/api/content/news/${slug}?locale=${locale.value}`)
const post = computed(() => data.value?.post ?? null)

const SITE_URL = siteUrl.replace(/\/$/, '')
const DEFAULT_LOCALE = 'en'

const localizedPath = computed(() =>
  locale.value === DEFAULT_LOCALE ? `/news/${slug}` : `/${locale.value}/news/${slug}`
)
const canonicalPath = computed(() => {
  const p = post.value
  if (!p) return `${SITE_URL}/news`
  const hasTranslation = locale.value === DEFAULT_LOCALE || p.availableLangs?.includes(locale.value)
  return hasTranslation ? `${SITE_URL}${route.path}` : `${SITE_URL}/news/${slug}`
})

const absUrl = (u?: string | null) =>
  u ? (u.startsWith('http') ? u : `${SITE_URL}${u.startsWith('/') ? '' : '/'}${u}`) : undefined

const metaDescription = computed(() => {
  const p = post.value
  if (!p) return 'Partdro drone industry news and product updates.'
  if (p.summary) return p.summary
  return p.content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 155)
})

const contentLang = computed(() => {
  const p = post.value
  if (!p) return DEFAULT_LOCALE
  return locale.value === DEFAULT_LOCALE || p.availableLangs?.includes(locale.value)
    ? (locale.value as string)
    : DEFAULT_LOCALE
})

const seoTitle = computed(() => post.value?.title ?? 'News')
const canonicalUrl = computed(() => canonicalPath.value)
const heroImage = computed(() => absUrl(post.value?.image_url))

const alternates = computed(() => {
  const p = post.value
  if (!p) return []
  const prefix = (lang: string) => (lang === DEFAULT_LOCALE ? '' : `/${lang}`)
  const langs = (p.availableLangs ?? [DEFAULT_LOCALE]) as string[]
  return langs.map((lang) => ({
    rel: 'alternate',
    hreflang: lang,
    href: `${SITE_URL}${prefix(lang)}/news/${p.slug}`,
  }))
})

useSeoMeta({
  title: () => seoTitle.value === 'News' ? seoTitle.value : `${seoTitle.value} | Drone World`,
  description: () => metaDescription.value,
  robots: () => (post.value ? 'index, follow, max-image-preview:large' : 'noindex, follow'),
  ogType: () => post.value ? 'article' : 'website',
  ogSiteName: 'Drone World',
  ogTitle: () => seoTitle.value,
  ogDescription: () => metaDescription.value,
  ogUrl: () => canonicalUrl.value,
  ogLocale: () => contentLang.value,
  ogImage: () => heroImage.value,
  twitterCard: () => heroImage.value ? 'summary_large_image' : 'summary',
  twitterTitle: () => seoTitle.value,
  twitterDescription: () => metaDescription.value,
  twitterImage: () => heroImage.value,
})

useHead({
  link: [
    { rel: 'canonical', href: canonicalUrl.value },
    ...alternates.value,
    { rel: 'alternate', hreflang: 'x-default', href: `${SITE_URL}/news/${post.value?.slug ?? ''}` }
  ],
  meta: post.value?.published_at
    ? [{ property: 'article:published_time', content: post.value.published_at }]
    : [],
  script: post.value ? [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Article',
            '@id': `${canonicalUrl.value}#article`,
            headline: seoTitle.value.length > 110 ? `${seoTitle.value.slice(0, 107)}...` : seoTitle.value,
            description: metaDescription.value,
            url: canonicalUrl.value,
            mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl.value },
            ...(heroImage.value ? { image: [heroImage.value] } : {}),
            ...(post.value.published_at ? { datePublished: post.value.published_at, dateModified: post.value.published_at } : {}),
            ...(post.value.category ? { articleSection: post.value.category } : {}),
            author: { '@type': 'Organization', name: 'Drone World', url: SITE_URL },
            publisher: {
              '@type': 'Organization',
              name: 'Drone World',
              url: SITE_URL,
              logo: { '@type': 'ImageObject', url: `${SITE_URL}/droneworld_logo.svg` }
            }
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: t('nav.home'), item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: t('nav.news'), item: `${SITE_URL}/news` },
              { '@type': 'ListItem', position: 3, name: seoTitle.value, item: canonicalUrl.value }
            ]
          }
        ]
      })
    }
  ] : []
})

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })

const newsPath = (p: any) =>
  locale.value === DEFAULT_LOCALE || p.availableLangs?.includes(locale.value)
    ? localePath(`/news/${p.slug}`)
    : `/news/${p.slug}`
</script>

<template>
  <div
    v-if="post"
    class="news-detail"
  >
    <SiteHeader :anchors="[]" quote-href="#news" />

    <div class="page-header">
      <div class="container">
        <h1>{{ post.title }}</h1>
        <p>
          <time v-if="post.published_at" :datetime="post.published_at">{{ formatDate(post.published_at) }}</time>
          <span v-if="post.category"> · {{ post.category }}</span>
        </p>
      </div>
    </div>

    <div class="page-section">
      <div class="container article-container">
        <img
          v-if="post.image_url"
          :src="post.image_url"
          :alt="post.title"
          class="article-hero-image"
          width="1200"
          height="630"
          onerror="this.style.display='none'"
        />
        <div class="article-content">
          <p v-if="post.summary">{{ post.summary }}</p>
          <div v-html="post.content" />
        </div>
        <router-link
          :to="localePath('/news')"
          class="article-back-link"
        >
          <span class="back-arrow" aria-hidden="true">←</span> {{ t('news.backToNews') }}
        </router-link>
      </div>
    </div>
  </div>

  <div v-else class="page-section container">
    <p v-if="!post" role="status">{{ t('news.articleNotFound') }}</p>
    <router-link :to="localePath('/news')">{{ t('news.backToNews') }}</router-link>
  </div>
</template>

<style scoped>
.news-detail {
  min-height: 100vh;
  background: var(--bg);
}

.page-header {
  padding-block: 48px var(--section-y);
}

.page-header .container {
  max-width: 860px;
}

.page-header h1 {
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.2;
  margin-block-start: 0;
  margin-block-end: 8px;
}

.page-header p {
  color: var(--text-mute);
  font-size: 1rem;
  line-height: 1.6;
  margin: 0;
}

.page-section {
  min-height: 70vh;
  padding-block: 48px var(--section-y);
}

.article-container {
  max-width: 860px;
}

.article-hero-image {
  display: block;
  width: 100%;
  max-height: 520px;
  object-fit: cover;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  margin-bottom: clamp(26px, 4vw, 42px);
  box-shadow: var(--shadow-sm);
}

.article-content {
  color: var(--text);
  font-size: 16px;
  line-height: 1.85;
  overflow-wrap: anywhere;
}

.article-content :deep(> p:first-child) {
  color: var(--text-mute);
  font-size: 18px;
  line-height: 1.75;
}

.article-content :deep(h2),
.article-content :deep(h3) {
  margin: 2em 0 0.7em;
  color: var(--text);
  font-family: var(--font-display, inherit);
  line-height: 1.2;
}

.article-content :deep(p),
.article-content :deep(ul),
.article-content :deep(ol) {
  margin: 0 0 1.2em;
}

.article-content :deep(a) {
  color: var(--primary);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.article-content :deep(img),
.article-content :deep(video),
.article-content :deep(iframe) {
  max-width: 100%;
  border-radius: 12px;
}

.article-content :deep(blockquote) {
  margin: 1.5em 0;
  padding: 16px 20px;
  border-left: 3px solid var(--primary);
  background: var(--bg-alt);
  color: var(--text-mute);
}

.article-back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 34px;
  color: var(--primary);
  font-weight: 700;
  text-decoration: none;
}

.article-back-link:hover {
  color: var(--primary-hover);
}

.back-arrow {
  font-size: 16px;
}

@media (max-width: 640px) {
  .article-container {
    width: min(var(--container, 1240px), calc(100% - 32px));
  }
  .article-content {
    font-size: 15px;
  }
}
</style>
