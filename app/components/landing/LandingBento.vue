<script setup lang="ts">
interface Block {
  id: string
  type: string
  data: Record<string, unknown>
  sort_order: number
  is_published: boolean
}
interface BentoItem {
  title: string
  text?: string
  image_url?: string
  image_alt?: string
}

const props = defineProps<{ block: Block }>()
const d = computed(() => props.block.data as Record<string, any>)
const items = computed<BentoItem[]>(() =>
  (Array.isArray(d.value.items) ? d.value.items : []).filter((i: BentoItem) => i && i.title)
)
const useAsymmetric = computed(() => items.value.length === 8 && d.value.layout !== 'grid')
const band = computed(() => (d.value.band && typeof d.value.band === 'object' ? d.value.band : null))
</script>

<template>
  <section class="landing-bento">
    <div class="container">
      <div v-if="d.eyebrow || d.title" class="landing-bento__head">
        <p v-if="d.eyebrow" class="eyebrow">{{ d.eyebrow }}</p>
        <h2 v-if="d.title" class="landing-bento__title">{{ d.title }}</h2>
      </div>

      <div class="bento" :class="{ 'bento--asymmetric': useAsymmetric }">
        <article v-for="(item, i) in items" :key="i" class="bento__item">
          <img
            v-if="item.image_url"
            class="bento__image"
            :src="item.image_url"
            :alt="item.image_alt || item.title"
            loading="lazy"
          >
          <div class="bento__copy">
            <h3>{{ item.title }}</h3>
            <p v-if="item.text">{{ item.text }}</p>
          </div>
        </article>
      </div>
    </div>

    <div v-if="band && band.image_url" class="landing-bento__band" aria-hidden="true">
      <img
        :src="band.image_url"
        :alt="band.image_alt || ''"
        :style="{ objectPosition: band.position || 'center 42%' }"
        loading="lazy"
      >
      <div class="landing-bento__band-shade" />
    </div>
  </section>
</template>

<style scoped>
.landing-bento {
  padding-block: clamp(48px, 5vw, 78px) 0;
}

.landing-bento__head {
  margin-block-end: 32px;
  text-align: center;
}

.landing-bento__title {
  margin-block-start: 10px;
  font-size: clamp(1.4rem, 2.4vw, 2.1rem);
  font-weight: 500;
}

.bento {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  grid-auto-rows: 260px;
  gap: 20px;
}

.bento--asymmetric {
  grid-template-columns: repeat(24, minmax(0, 1fr));
  grid-auto-rows: 280px;
}

.bento--asymmetric .bento__item:nth-child(1) { grid-area: 1 / 1 / 3 / 14; }
.bento--asymmetric .bento__item:nth-child(2) { grid-area: 1 / 14 / 2 / 25; }
.bento--asymmetric .bento__item:nth-child(3) { grid-area: 2 / 14 / 3 / 25; }
.bento--asymmetric .bento__item:nth-child(4) { grid-area: 3 / 1 / 4 / 12; }
.bento--asymmetric .bento__item:nth-child(5) { grid-area: 3 / 12 / 5 / 25; }
.bento--asymmetric .bento__item:nth-child(6) { grid-area: 4 / 1 / 5 / 12; }
.bento--asymmetric .bento__item:nth-child(7) { grid-area: 5 / 1 / 6 / 13; }
.bento--asymmetric .bento__item:nth-child(8) { grid-area: 5 / 13 / 6 / 25; }

.bento__item {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: var(--radius);
  background: #090909;
}

.bento__image {
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 600ms var(--ease-out);
}

.bento__item:hover .bento__image {
  transform: scale(1.03);
}

.bento__copy {
  position: absolute;
  inset-block-start: 0;
  inset-inline: 0;
  padding: 30px 20px 48px;
  background: linear-gradient(rgba(6, 6, 6, 0.78), rgba(6, 6, 6, 0));
  text-align: center;
}

.bento__copy h3 {
  color: #fff;
  font-size: 1.125rem;
  font-weight: 500;
  line-height: 1.4;
  letter-spacing: -0.01em;
}

.bento__copy p {
  margin-block-start: 4px;
  color: rgba(255, 255, 255, 0.74);
  font-size: 0.8125rem;
  line-height: 1.5;
}

.landing-bento__band {
  position: relative;
  height: clamp(320px, 46vw, 620px);
  margin-block-start: clamp(36px, 4.5vw, 64px);
  overflow: hidden;
  background: #050505;
}

.landing-bento__band img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.landing-bento__band-shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    rgba(6, 6, 6, 0.78),
    rgba(6, 6, 6, 0.12) 34%,
    rgba(6, 6, 6, 0.04) 68%,
    rgba(6, 6, 6, 0.84)
  );
}

@media (max-width: 1100px) {
  .bento--asymmetric {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: 250px;
  }

  .bento--asymmetric .bento__item:nth-child(n) {
    grid-area: auto;
  }
}

@media (max-width: 960px) {
  .landing-bento__band {
    height: 340px;
  }
}

@media (max-width: 640px) {
  .bento,
  .bento--asymmetric {
    grid-template-columns: minmax(0, 1fr);
    grid-auto-rows: 220px;
  }

  .bento--asymmetric .bento__item:nth-child(n) {
    grid-area: auto;
  }

  .landing-bento__band {
    height: 260px;
  }
}
</style>
