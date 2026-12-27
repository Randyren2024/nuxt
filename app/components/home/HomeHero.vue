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
const { t } = useI18n()
const stats = computed<any[]>(() =>
  (Array.isArray(d.value.stats) ? d.value.stats : [])
    .filter((s: any) => s && (s.value || s.label))
    .slice(0, 4)
)
</script>

<template>
  <section class="hero theme-dark">
    <div class="container hero__inner">
      <div class="hero__layout">
        <div class="hero__copy">
          <p v-if="d.eyebrow" class="eyebrow hero__eyebrow">{{ d.eyebrow }}</p>
          <h1 class="hero__title">
            <span v-if="d.highlight" class="hero__highlight">{{ d.highlight }}</span>
            {{ ' ' }}
            <span>{{ d.title }}</span>
          </h1>
          <p v-if="d.description" class="hero__desc">{{ d.description }}</p>

          <div class="hero__ctas">
            <a class="btn" :href="d.cta_url || '#home-quote'">{{ d.cta_label || t('nav.quoteCta') }}</a>
            <a v-if="d.cta_label_2" class="btn btn--ghost" :href="d.cta_url_2 || '#home-products'">
              {{ d.cta_label_2 }}
            </a>
          </div>
        </div>

        <div v-if="d.image_url" class="hero__media">
          <span class="hero__media-index" aria-hidden="true">{{ t('home.heroIndex') }}</span>
          <img :src="d.image_url" :alt="d.title || t('brand.name')" fetchpriority="high">
        </div>
      </div>

      <dl v-if="stats.length" class="hero__stats">
        <div v-for="(s, i) in stats" :key="i" class="hero__stat">
          <dt class="hero__stat-label">{{ s.label }}</dt>
          <dd class="hero__stat-value">{{ s.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding-block: 56px 0;
  isolation: isolate;
}

.hero::before {
  content: '';
  position: absolute;
  z-index: -1;
  inset: 0;
  background-image: linear-gradient(var(--line) 1px, transparent 1px),
    linear-gradient(90deg, var(--line) 1px, transparent 1px);
  background-size: 72px 72px;
  opacity: 0.28;
  pointer-events: none;
}

.hero__inner {
  position: relative;
}

.hero__layout {
  display: grid;
  align-items: center;
  gap: 48px;
}

.hero__copy {
  position: relative;
  z-index: 1;
  max-width: 700px;
}

.hero__eyebrow {
  letter-spacing: 0.2em;
}

.hero__title {
  margin-block-start: 20px;
  font-size: clamp(2.65rem, 6vw, 5.4rem);
  font-weight: 600;
  letter-spacing: -0.055em;
  line-height: 1.04;
}

.hero__highlight {
  display: block;
  margin-block-end: 16px;
  color: var(--primary-soft);
  font-size: clamp(0.88rem, 1.6vw, 1.1rem);
  font-weight: 600;
  letter-spacing: 0.12em;
  line-height: 1.5;
  text-transform: uppercase;
}

:lang(ar) .hero__highlight {
  letter-spacing: 0;
  text-transform: none;
}

.hero__desc {
  max-width: 58ch;
  margin-block-start: 24px;
  color: var(--text-dim);
  font-size: clamp(0.95rem, 1.4vw, 1.08rem);
  line-height: 1.8;
}

.hero__ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-block-start: 32px;
}

.hero__media {
  position: relative;
  display: grid;
  min-width: 0;
  aspect-ratio: 4 / 3;
  place-items: center;
  padding: 36px 0 12px;
  border-block-start: 1px solid var(--line-strong);
}

.hero__media::before,
.hero__media::after {
  content: '';
  position: absolute;
  width: 24px;
  height: 24px;
  border-color: var(--primary-soft);
  opacity: 0.7;
}

.hero__media::before {
  inset-block-start: -1px;
  inset-inline-start: 0;
  border-block-start: 1px solid;
  border-inline-start: 1px solid;
}

.hero__media::after {
  inset-block-end: 0;
  inset-inline-end: 0;
  border-block-end: 1px solid;
  border-inline-end: 1px solid;
}

.hero__media-index {
  position: absolute;
  inset-block-start: 12px;
  inset-inline-start: 0;
  color: var(--text-mute);
  font-size: 0.58rem;
  font-weight: 500;
  letter-spacing: 0.14em;
}

.hero__media img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.hero__stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 56px 0 0;
  border-block-start: 1px solid var(--line-strong);
}

.hero__stat {
  display: flex;
  min-width: 0;
  flex-direction: column-reverse;
  gap: 8px;
  padding-block: 24px 28px;
  padding-inline: 16px;
  border-inline-end: 1px solid var(--line);
}

.hero__stat:nth-child(2n) {
  border-inline-end: 0;
}

.hero__stat-value {
  margin: 0;
  color: var(--text);
  font-size: clamp(1.35rem, 2.5vw, 2rem);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.15;
  overflow-wrap: anywhere;
}

.hero__stat-label {
  color: var(--text-mute);
  font-size: 0.65rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  line-height: 1.5;
  text-transform: uppercase;
}

:lang(ar) .hero__stat-label {
  letter-spacing: 0;
  text-transform: none;
}

@media (min-width: 900px) {
  .hero {
    min-height: min(920px, 100svh);
    padding-block-start: 72px;
  }

  .hero__layout {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    gap: clamp(40px, 5vw, 80px);
  }

  .hero__media {
    min-height: 480px;
    padding-block: 44px 20px;
  }

  .hero__stats {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    margin-block-start: 64px;
  }

  .hero__stat {
    padding-inline: 24px;
  }

  .hero__stat:first-child {
    padding-inline-start: 0;
  }

  .hero__stat:nth-child(2n) {
    border-inline-end: 1px solid var(--line);
  }

  .hero__stat:last-child {
    border-inline-end: 0;
  }
}

@media (max-width: 480px) {
  .hero__ctas .btn {
    width: 100%;
  }

  .hero__media {
    aspect-ratio: 1 / 1;
  }

  .hero__stat {
    padding-inline: 12px;
  }
}
</style>
