<script setup lang="ts">
interface Block {
  id: string
  type: string
  data: Record<string, unknown>
  sort_order: number
  is_published: boolean
}
interface CardItem {
  title: string
  text?: string
  image_url?: string
  image_alt?: string
}

const props = defineProps<{ block: Block }>()
const d = computed(() => props.block.data as Record<string, any>)
const { t } = useI18n()
const items = computed<CardItem[]>(() =>
  (Array.isArray(d.value.items) ? d.value.items : []).filter((i: CardItem) => i && i.title)
)

const trackRef = ref<HTMLElement | null>(null)
const active = ref(0)
let rafId = 0

function goTo(i: number) {
  const len = items.value.length
  if (!len) return
  const next = ((i % len) + len) % len
  active.value = next
  const track = trackRef.value
  const card = track?.children[next] as HTMLElement | undefined
  if (track && card) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const trackRect = track.getBoundingClientRect()
    const cardRect = card.getBoundingClientRect()
    const isRtl = getComputedStyle(track).direction === 'rtl'
    const delta = isRtl ? -(trackRect.right - cardRect.right) : cardRect.left - trackRect.left
    const target = (track.scrollLeft || 0) + delta
    track.scrollTo({ left: target, behavior: reduced ? 'auto' : 'smooth' })
  }
}

function prev() {
  goTo(active.value - 1)
}
function next() {
  goTo(active.value + 1)
}

function onScroll() {
  if (rafId) return
  rafId = requestAnimationFrame(() => {
    rafId = 0
    const track = trackRef.value
    if (!track) return
    const isRtl = getComputedStyle(track).direction === 'rtl'
    const trackRect = track.getBoundingClientRect()
    let best = 0
    let bestDist = Number.POSITIVE_INFINITY
    Array.from(track.children).forEach((child, i) => {
      const rect = (child as HTMLElement).getBoundingClientRect()
      const dist = Math.abs(isRtl ? trackRect.right - rect.right : rect.left - trackRect.left)
      if (dist < bestDist) {
        bestDist = dist
        best = i
      }
    })
    active.value = best
  })
}

onMounted(() => {
  trackRef.value?.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => {
  trackRef.value?.removeEventListener('scroll', onScroll)
  if (rafId) cancelAnimationFrame(rafId)
})
</script>

<template>
  <section v-if="items.length" class="landing-carousel">
    <div class="container">
      <header v-if="d.eyebrow || d.title || d.description" class="landing-carousel__head">
        <p v-if="d.eyebrow" class="eyebrow">{{ d.eyebrow }}</p>
        <h2 v-if="d.title" class="landing-carousel__title">{{ d.title }}</h2>
        <p v-if="d.description" class="landing-carousel__desc">{{ d.description }}</p>
      </header>

      <div ref="trackRef" class="landing-carousel__track">
        <article v-for="(item, i) in items" :key="i" class="config-card">
          <img
            v-if="item.image_url"
            :src="item.image_url"
            :alt="item.image_alt || item.title"
            loading="lazy"
          >
          <div class="config-card__body">
            <h3>{{ item.title }}</h3>
            <p v-if="item.text">{{ item.text }}</p>
          </div>
        </article>
      </div>

      <div v-if="items.length > 1" class="landing-carousel__controls">
        <div class="landing-carousel__progress">
          <button
            v-for="(item, i) in items"
            :key="i"
            type="button"
            :aria-label="item.title"
            :aria-current="i === active ? 'true' : undefined"
            :class="{ 'is-active': i === active }"
            @click="goTo(i)"
          />
        </div>
        <div class="landing-carousel__arrows">
          <button type="button" :aria-label="t('landing.prev')" @click="prev">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <button type="button" :aria-label="t('landing.next')" @click="next">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.landing-carousel {
  padding-block: clamp(64px, 7vw, 110px) 0;
}

.landing-carousel__head {
  max-width: 880px;
}

.landing-carousel__title {
  font-size: clamp(1.75rem, 3.2vw, 2.75rem);
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1.15;
}

.landing-carousel__desc {
  max-width: 62ch;
  margin-block-start: 16px;
  color: var(--text-dim);
  line-height: 1.75;
}

.landing-carousel__track {
  display: flex;
  gap: 20px;
  margin-block-start: clamp(32px, 4vw, 48px);
  padding-block-end: 4px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}

.landing-carousel__track::-webkit-scrollbar {
  display: none;
}

.config-card {
  flex: 0 0 calc((100% - 40px) / 3);
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  scroll-snap-align: start;
}

.config-card img {
  width: 100%;
  height: 230px;
  object-fit: cover;
  background: #0a0a0a;
}

.config-card__body {
  padding: 24px 26px 28px;
}

.config-card__body h3 {
  font-size: 1.25rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.3;
}

.config-card__body p {
  margin-block-start: 10px;
  color: var(--text-dim);
  font-size: 0.9rem;
  line-height: 1.65;
}

.landing-carousel__controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-block-start: 24px;
}

.landing-carousel__progress {
  display: flex;
  align-items: center;
  gap: 9px;
}

.landing-carousel__progress button {
  position: relative;
  width: 24px;
  height: 3px;
  padding: 0;
  border: 0;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.3);
  cursor: pointer;
  transition: width 0.25s ease, background 0.25s ease;
}

/* Enlarge the pointer/touch target without changing the 3px visual bar. */
.landing-carousel__progress button::before {
  content: '';
  position: absolute;
  inset-block: -12px;
  inset-inline: -3px;
}

.landing-carousel__progress button.is-active {
  width: 34px;
  background: #fff;
}

.landing-carousel__arrows {
  display: flex;
  gap: 10px;
}

.landing-carousel__arrows button {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 50%;
  background: transparent;
  color: #fff;
  cursor: pointer;
  transition: background var(--duration-fast) ease, border-color var(--duration-fast) ease;
}

.landing-carousel__arrows button:hover {
  border-color: rgba(255, 255, 255, 0.75);
  background: rgba(255, 255, 255, 0.12);
}

@media (max-width: 1000px) {
  .config-card {
    flex-basis: calc((100% - 20px) / 2);
  }
}

@media (max-width: 960px) {
  .config-card img {
    height: 200px;
  }
}

@media (max-width: 640px) {
  .config-card {
    flex-basis: 82%;
  }

  .landing-carousel__arrows button {
    width: 38px;
    height: 38px;
  }
}
</style>
