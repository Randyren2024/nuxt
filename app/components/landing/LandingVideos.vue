<script setup lang="ts">
import LandingVideoModal from '~/components/landing/LandingVideoModal.vue'

interface Block {
  id: string
  type: string
  data: Record<string, unknown>
  sort_order: number
  is_published: boolean
}
interface VideoItem {
  title: string
  text?: string
  tag?: string
  video_url: string
  video_label?: string
  image_url?: string
  image_alt?: string
  duration?: string
}

const props = defineProps<{ block: Block }>()
const d = computed(() => props.block.data as Record<string, any>)
const items = computed<VideoItem[]>(() =>
  (Array.isArray(d.value.items) ? d.value.items : []).filter(
    (i: VideoItem) => i && i.title && i.video_url
  )
)
// Five clips get an editorial 2-over-3 grid so every row is balanced.
const isFeatured = computed(() => items.value.length === 5)

const activeItem = ref<VideoItem | null>(null)

function openVideo(item: VideoItem) {
  activeItem.value = item
}
function closeVideo() {
  activeItem.value = null
}
</script>

<template>
  <section v-if="items.length || d.title" class="landing-videos">
    <div class="container">
      <header v-if="d.eyebrow || d.title || d.description" class="landing-videos__head">
        <p v-if="d.eyebrow" class="eyebrow">{{ d.eyebrow }}</p>
        <h2 v-if="d.title" class="landing-videos__title">{{ d.title }}</h2>
        <p v-if="d.description" class="landing-videos__desc">{{ d.description }}</p>
      </header>

      <div class="landing-videos__grid" :class="{ 'is-featured': isFeatured }">
        <article v-for="(item, i) in items" :key="i" class="video-card">
          <button
            type="button"
            class="video-card__media"
            :aria-label="item.video_label || item.title"
            @click="openVideo(item)"
          >
            <img
              v-if="item.image_url"
              :src="item.image_url"
              :alt="item.image_alt || item.title"
              loading="lazy"
            >
            <span class="video-card__shade" aria-hidden="true" />
            <span class="video-card__play" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5.5v13l11-6.5-11-6.5z" />
              </svg>
            </span>
            <span v-if="item.duration" class="video-card__duration">{{ item.duration }}</span>
          </button>
          <div class="video-card__body">
            <p v-if="item.tag" class="video-card__tag">{{ item.tag }}</p>
            <h3>{{ item.title }}</h3>
            <p v-if="item.text" class="video-card__text">{{ item.text }}</p>
          </div>
        </article>
      </div>
    </div>

    <LandingVideoModal
      :open="Boolean(activeItem)"
      :video-url="activeItem?.video_url || ''"
      :label="activeItem?.video_label || activeItem?.title"
      :title="activeItem?.title"
      @close="closeVideo"
    />
  </section>
</template>

<style scoped>
.landing-videos {
  padding-block: clamp(64px, 7vw, 110px) 0;
}

.landing-videos__head {
  max-width: 880px;
}

.landing-videos__head .eyebrow + .landing-videos__title {
  margin-block-start: 10px;
}

.landing-videos__title {
  font-size: clamp(1.75rem, 3.2vw, 2.75rem);
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1.15;
}

.landing-videos__desc {
  max-width: 64ch;
  margin-block-start: 16px;
  color: var(--text-dim);
  line-height: 1.75;
}

.landing-videos__grid {
  --grid-gap: clamp(18px, 2vw, 24px);
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--grid-gap);
  margin-block-start: clamp(32px, 4vw, 48px);
}

.landing-videos__grid.is-featured {
  grid-template-columns: repeat(6, minmax(0, 1fr));
}

.landing-videos__grid.is-featured .video-card {
  grid-column: span 2;
}

.landing-videos__grid.is-featured .video-card:nth-child(-n + 2) {
  grid-column: span 3;
}

.video-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  transition: border-color var(--duration-base) var(--ease-out), transform var(--duration-base) var(--ease-out),
    box-shadow var(--duration-base) var(--ease-out);
}

.video-card:hover,
.video-card:focus-within {
  border-color: var(--line-strong);
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}

.video-card__media {
  position: relative;
  isolation: isolate;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  padding: 0;
  overflow: hidden;
  border: 0;
  background: #0a0a0a;
  color: #fff;
  cursor: pointer;
}

.video-card__media:focus-visible {
  outline: 2px solid var(--focus-ring, var(--primary-soft));
  outline-offset: -2px;
}

.video-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 700ms var(--ease-out);
}

.video-card:hover .video-card__media img,
.video-card:focus-within .video-card__media img {
  transform: scale(1.04);
}

.video-card__shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(6, 6, 6, 0.04) 35%, rgba(6, 6, 6, 0.56) 100%);
  transition: opacity var(--duration-base) ease;
}

.video-card__play {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  width: clamp(48px, 4.4vw, 60px);
  height: clamp(48px, 4.4vw, 60px);
  margin: auto;
  padding-inline-start: 3px;
  border: 1px solid rgba(255, 255, 255, 0.72);
  border-radius: 50%;
  background: rgba(8, 8, 8, 0.5);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
  color: #fff;
  transition: background var(--duration-fast) ease, border-color var(--duration-fast) ease,
    transform var(--duration-base) var(--ease-out);
}

.video-card:hover .video-card__play,
.video-card:focus-within .video-card__play {
  border-color: var(--primary);
  background: var(--primary);
  transform: scale(1.08);
}

.video-card__duration {
  position: absolute;
  inset-block-end: 12px;
  inset-inline-end: 12px;
  padding: 4px 8px;
  border-radius: var(--radius-sm);
  background: rgba(6, 6, 6, 0.74);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  line-height: 1.25;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
}

.video-card__body {
  padding: clamp(18px, 2vw, 26px) clamp(18px, 2vw, 26px) clamp(20px, 2.2vw, 28px);
}

.video-card__tag {
  margin-block-end: 8px;
  color: var(--primary-soft);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  line-height: 1.4;
  text-transform: uppercase;
}

.video-card__body h3 {
  color: var(--text);
  font-size: clamp(1.08rem, 1.35vw, 1.32rem);
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.3;
}

.video-card__text {
  margin-block-start: 8px;
  color: var(--text-dim);
  font-size: 0.9rem;
  line-height: 1.65;
}

@media (max-width: 1000px) {
  .landing-videos__grid,
  .landing-videos__grid.is-featured {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .landing-videos__grid.is-featured .video-card,
  .landing-videos__grid.is-featured .video-card:nth-child(-n + 2) {
    grid-column: auto;
  }
}

@media (min-width: 641px) and (max-width: 1000px) {
  .landing-videos__grid > .video-card:last-child:nth-child(odd) {
    grid-column: 1 / -1;
    justify-self: center;
    width: calc((100% - var(--grid-gap)) / 2);
  }
}

@media (max-width: 640px) {
  .landing-videos__grid,
  .landing-videos__grid.is-featured {
    grid-template-columns: minmax(0, 1fr);
  }

  .video-card__duration {
    inset-block-end: 10px;
    inset-inline-end: 10px;
  }
}
</style>
