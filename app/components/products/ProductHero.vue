<script setup lang="ts">
interface Block {
  id: string
  type: string
  data: Record<string, unknown>
  sort_order: number
  is_published: boolean
}
const props = defineProps<{ block: Block }>()

const d = computed(() => props.block.data as Record<string, any>)
const route = useRoute()
const { t } = useI18n()
const quoteHref = computed(() => String(d.value.cta_url || `#${String(route.params.slug || '')}-quote`))
const model = computed(() => String(d.value.model || '').split('·')[0].trim().replace(/^PD-/i, ''))
const eyebrow = computed(() => d.value.eyebrow || d.value.model || '')
const title = computed(() => d.value.title || d.value.name || '')
</script>

<template>
  <section class="hero theme-dark">
    <div class="container hero__inner">
      <div class="hero__copy">
        <p class="eyebrow hero__eyebrow">{{ eyebrow }}</p>
        <h1 class="hero__title">
          <span v-if="model" class="hero__model">{{ model }}</span>
          <span class="hero__name">{{ title }}</span>
        </h1>
        <p class="hero__desc">{{ d.tagline || d.description }}</p>
        <div class="hero__ctas">
          <a class="btn" :href="quoteHref">{{ d.cta_label || t('nav.quoteCta') }}</a>
          <a v-if="d.video_url" class="btn btn--ghost" :href="d.video_url">
            <span class="hero__play" aria-hidden="true"></span>
            {{ d.video_label || t('hero.watchDemo') }}
          </a>
        </div>
      </div>

      <figure v-if="d.hero_image_url" class="hero__media">
        <img :src="d.hero_image_url" :alt="title" fetchpriority="high">
      </figure>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding-block: calc(var(--nav-h) + 48px) 64px;
  background: var(--bg-deep);
}

.hero::before {
  content: '';
  position: absolute;
  z-index: -1;
  inset-block: 0;
  inset-inline: 0;
  background-image:
    linear-gradient(var(--line) 1px, transparent 1px),
    linear-gradient(90deg, var(--line) 1px, transparent 1px);
  background-size: 64px 64px;
  opacity: 0.35;
  pointer-events: none;
}

.hero__inner {
  display: grid;
  align-items: center;
  gap: 40px;
}

.hero__copy {
  min-width: 0;
}

.hero__media {
  display: grid;
  order: 2;
  width: 100%;
  aspect-ratio: 4 / 3;
  place-items: center;
  margin: 0;
  padding: clamp(16px, 4vw, 40px);
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
}

.hero__media img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.hero__eyebrow {
  font-size: clamp(0.7rem, 1.5vw, 0.82rem);
  letter-spacing: 0.2em;
}

.hero__title {
  margin-block-start: 20px;
  font-size: clamp(2.1rem, 6.4vw, 4.25rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.04;
}

.hero__model {
  display: block;
  margin-block-end: 10px;
  color: var(--primary-soft);
  font-size: clamp(1.5rem, 3.4vw, 2.4rem);
  font-weight: 700;
  letter-spacing: 0.02em;
}

.hero__name {
  display: block;
  max-width: 22ch;
}

.hero__desc {
  max-width: 56ch;
  margin-block-start: 22px;
  color: var(--text-dim);
  font-size: clamp(0.95rem, 1.6vw, 1.12rem);
  line-height: 1.7;
  overflow-wrap: anywhere;
}

.hero__ctas {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 12px;
  margin-block-start: 32px;
}

.hero__ctas .btn {
  min-height: 52px;
  padding-inline: 32px;
}

.hero__play {
  display: inline-block;
  width: 0;
  height: 0;
  border-block: 6px solid transparent;
  border-inline-start: 9px solid currentColor;
}

@media (min-width: 960px) {
  .hero {
    display: grid;
    min-height: min(100svh, 900px);
    align-items: center;
    padding-block: calc(var(--nav-h) + 72px) 72px;
  }

  .hero__inner {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    gap: 64px;
  }
}
</style>
