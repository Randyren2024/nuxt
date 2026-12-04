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
const model = computed(() => String(d.value.model || '').split('·')[0].trim().replace(/^PD-/i, ''))
const eyebrow = computed(() => d.value.eyebrow || d.value.model || '')
const title = computed(() => d.value.title || d.value.name || '')
</script>

<template>
  <section class="hero">
    <div class="hero__media">
      <img v-if="d.hero_image_url" :src="d.hero_image_url" :alt="title" fetchpriority="high">
    </div>
    <div class="hero__scrim"></div>

    <div class="container hero__inner">
      <p class="eyebrow hero__eyebrow">{{ eyebrow }}</p>
      <h1 class="hero__title">
        <span v-if="model" class="hero__model">{{ model }}</span>
        <span class="hero__name">{{ title }}</span>
      </h1>
      <p class="hero__desc">{{ d.tagline || d.description }}</p>
      <div class="hero__ctas">
        <a class="btn" :href="d.cta_url || '#vf50p-quote'">{{ d.cta_label || 'Request a quote' }}</a>
        <a v-if="d.video_url" class="btn btn--ghost" :href="d.video_url">
          <span class="hero__play" aria-hidden="true"></span>
          {{ d.video_label || 'Watch the flight demo' }}
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: grid;
  align-content: start;
  padding: var(--nav-h) 0 56px;
  overflow: hidden;
}

.hero__media {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
}

.hero__media img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.hero__media::after {
  content: '';
  position: absolute;
  inset: auto 0 0;
  height: 96px;
  background: linear-gradient(180deg, rgba(6, 7, 8, 0) 0%, var(--bg) 100%);
  pointer-events: none;
}

.hero__scrim {
  display: none;
}

.hero__inner {
  position: relative;
  z-index: 2;
  width: 100%;
  padding-top: 30px;
  text-align: center;
}

.hero__eyebrow {
  font-size: clamp(0.7rem, 1.5vw, 0.82rem);
  letter-spacing: 0.34em;
  color: var(--primary-soft);
}

.hero__title {
  margin-top: 20px;
  font-size: clamp(2.1rem, 6.4vw, 4.25rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.04;
}

.hero__model {
  display: block;
  color: var(--primary);
  font-size: clamp(1.5rem, 3.4vw, 2.4rem);
  font-weight: 700;
  letter-spacing: 0.02em;
  margin-bottom: 10px;
}

.hero__name {
  display: block;
  max-width: 22ch;
  margin: 0 auto;
}

.hero__desc {
  max-width: 56ch;
  margin: 22px auto 0;
  color: rgba(244, 245, 246, 0.86);
  font-size: clamp(0.95rem, 1.6vw, 1.12rem);
  line-height: 1.65;
}

.hero__ctas {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 32px;
}

.hero__ctas .btn {
  height: 52px;
  padding: 0 32px;
}

.hero__play {
  display: inline-block;
  width: 0;
  height: 0;
  border-top: 6px solid transparent;
  border-bottom: 6px solid transparent;
  border-left: 9px solid currentColor;
}

@media (min-width: 1102px) {
  .hero {
    display: flex;
    align-items: flex-end;
    min-height: min(100svh, 56.25vw);
    padding: calc(var(--nav-h) + 72px) 0 56px;
  }

  .hero__media {
    position: absolute;
    inset: 0;
    z-index: 0;
    aspect-ratio: auto;
  }

  .hero__media img {
    object-fit: cover;
    object-position: center;
  }

  .hero__media::after {
    display: none;
  }

  .hero__scrim {
    display: block;
    position: absolute;
    inset: 0;
    z-index: 1;
    background:
      linear-gradient(180deg, rgba(6, 7, 8, 0.82) 0%, rgba(6, 7, 8, 0.28) 34%, rgba(6, 7, 8, 0.72) 74%, var(--bg) 100%),
      radial-gradient(120% 80% at 50% 30%, rgba(6, 7, 8, 0.1), rgba(6, 7, 8, 0.55));
  }

  .hero__inner {
    padding-top: 0;
  }
}
</style>
