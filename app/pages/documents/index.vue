<script setup lang="ts">
const { t, locale } = useI18n()
const siteUrl = useRuntimeConfig().public.siteUrl as string
const localePath = useLocalePath()

const { data } = await useFetch(() => `/api/content/documents?locale=${locale.value}`)
const documents = computed(() => data.value?.documents ?? [])

const localizedPath = computed(() => (locale.value === 'en' ? '/documents' : `/${locale.value}/documents`))
const baseUrl = computed(() => siteUrl.replace(/\/$/, ''))
const defaultOgImage = computed(() => `${baseUrl.value}/og-default.jpg`)

useSeoMeta({
  title: () => t('meta.documents.title'),
  description: () => t('meta.documents.description'),
  ogTitle: () => t('meta.documents.title'),
  ogDescription: () => t('meta.documents.description'),
  ogType: 'website',
  ogImage: () => defaultOgImage.value,
  twitterCard: 'summary_large_image',
  twitterTitle: () => t('meta.documents.title'),
  twitterDescription: () => t('meta.documents.description'),
  twitterImage: () => defaultOgImage.value
})

useHead({
  link: [
    { rel: 'canonical', href: `${baseUrl.value}${localizedPath.value}` }
  ]
})

function formatFileSize(value: number | string) {
  const bytes = Number(value)
  if (!Number.isFinite(bytes) || bytes <= 0) return ''
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
</script>

<template>
  <div class="documents-page">
    <SiteHeader :anchors="[]" quote-href="#documents" />

    <div class="page-header">
      <div class="container">
        <h1>{{ t('documents.title') }}</h1>
        <p>{{ t('documents.subtitle') }}</p>
      </div>
    </div>

    <section class="page-section">
      <div class="container documents-container">
        <div v-if="!documents.length" class="documents-state documents-state--empty">
          <span class="empty-icon" aria-hidden="true">📄</span>
          <h2>{{ t('documents.emptyTitle') }}</h2>
          <p>{{ t('documents.empty') }}</p>
        </div>

        <div v-else class="documents-list">
          <article v-for="item in documents" :key="item.id" class="document-card">
            <div class="document-card__icon" aria-hidden="true">📄</div>
            <div class="document-card__content">
              <h2>{{ item.title }}</h2>
              <p v-if="item.description">{{ item.description }}</p>
              <span v-if="item.file_size" class="document-card__meta">{{ formatFileSize(item.file_size) }}</span>
            </div>
            <a
              v-if="item.file_url"
              class="document-card__download"
              :href="item.file_url"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="`${t('documents.download')}: ${item.title}`"
            >
              <span class="download-icon" aria-hidden="true">⬇</span>
              <span>{{ t('documents.download') }}</span>
            </a>
            <span v-else class="document-card__unavailable">{{ t('documents.unavailable') }}</span>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.documents-page {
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

.documents-container {
  max-width: 960px;
}

.documents-list {
  display: grid;
  gap: 14px;
}

.document-card {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 22px 24px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}

.document-card:hover {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--primary) 45%, var(--line));
  box-shadow: var(--shadow);
}

.document-card__icon {
  display: grid;
  width: 52px;
  height: 52px;
  flex: 0 0 52px;
  place-items: center;
  border-radius: 14px;
  color: var(--primary);
  background: color-mix(in srgb, var(--primary) 10%, var(--surface));
  font-size: 25px;
}

.document-card__content {
  min-width: 0;
  flex: 1;
}

.document-card__content h2 {
  margin: 0 0 5px;
  color: var(--text);
  font-family: var(--font-display, inherit);
  font-size: 17px;
  font-weight: 700;
  letter-spacing: -0.01em;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

.document-card__content p {
  margin: 0;
  color: var(--text-mute);
  font-size: 14px;
  line-height: 1.6;
}

.document-card__meta {
  display: inline-block;
  margin-top: 7px;
  color: var(--text-mute);
  font-size: 12px;
}

.document-card__download {
  display: inline-flex;
  min-height: 42px;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 0 17px;
  border-radius: 999px;
  color: var(--primary-ink);
  background: var(--primary);
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  transition: background 0.2s ease, transform 0.2s ease;
}

.document-card__download:hover {
  color: var(--primary-ink);
  background: var(--primary-hover);
  transform: translateY(-1px);
}

.document-card__unavailable {
  color: var(--text-mute);
  font-size: 13px;
}

.documents-state {
  display: flex;
  min-height: 260px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 40px 24px;
  border: 1px dashed var(--line-strong);
  border-radius: var(--radius-lg);
  color: var(--text-mute);
  text-align: center;
}

.empty-icon {
  font-size: 34px;
  color: var(--primary);
}

.documents-state h2 {
  margin: 0;
  color: var(--text);
  font-size: 22px;
}

.documents-state p {
  margin: 0;
  max-width: 48ch;
}

@media (max-width: 640px) {
  .document-card {
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 14px;
    padding: 18px;
  }
  .document-card__icon {
    width: 44px;
    height: 44px;
    flex-basis: 44px;
    font-size: 21px;
  }
  .document-card__content {
    flex-basis: calc(100% - 60px);
  }
  .document-card__download {
    width: 100%;
    justify-content: center;
  }
  .document-card__unavailable {
    width: 100%;
  }
}
</style>
