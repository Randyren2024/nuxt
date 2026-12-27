<script setup lang="ts">
interface Block {
  id: string
  type: string
  data: Record<string, unknown>
  sort_order: number
  is_published: boolean
}
interface SlideItem {
  title?: string
  tab?: string
  text?: string
  image_url?: string
  image_alt?: string
}
interface Metric {
  value: string | number
  unit?: string
  label: string
}

const props = defineProps<{ block: Block }>()
const d = computed(() => props.block.data as Record<string, any>)
const { t } = useI18n()

const items = computed<SlideItem[]>(() => (Array.isArray(d.value.items) ? d.value.items : []))
const metrics = computed<Metric[]>(() =>
  (Array.isArray(d.value.metrics) ? d.value.metrics : []).filter((m: Metric) => m && m.label)
)
const display = computed<'overlay' | 'caption'>(() => (d.value.display === 'caption' ? 'caption' : 'overlay'))
const controls = computed<'tabs' | 'arrows'>(() => (d.value.controls === 'tabs' ? 'tabs' : 'arrows'))

const active = ref(0)
const activeItem = computed<SlideItem | null>(() => items.value[active.value] || null)
const uid = computed(() => String(props.block.id || 'showcase'))
const tabId = (i: number) => `showcase-${uid.value}-tab-${i}`
const panelId = (i: number) => `showcase-${uid.value}-panel-${i}`

function go(i: number) {
  const len = items.value.length
  if (!len) return
  active.value = ((i % len) + len) % len
}
function prev() {
  go(active.value - 1)
}
function next() {
  go(active.value + 1)
}

const tabsRef = ref<HTMLElement | null>(null)
const progressRef = ref<HTMLElement | null>(null)

function onTabKeys(e: KeyboardEvent, i: number) {
  const len = items.value.length
  let target = -1
  if (e.key === 'ArrowRight') target = (i + 1) % len
  else if (e.key === 'ArrowLeft') target = (i - 1 + len) % len
  else if (e.key === 'Home') target = 0
  else if (e.key === 'End') target = len - 1
  if (target < 0) return
  e.preventDefault()
  go(target)
  const container = controls.value === 'tabs' ? tabsRef.value : progressRef.value
  nextTick(() => {
    container?.querySelectorAll<HTMLElement>('[role="tab"]')[target]?.focus()
  })
}

watch(items, () => {
  if (active.value >= items.value.length) active.value = 0
})

// Optional autoplay (paused on hover / focus, disabled for reduced motion)
let timer: ReturnType<typeof setInterval> | null = null
const paused = ref(false)

function stopAuto() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}
function startAuto() {
  stopAuto()
  const ms = Number(d.value.autoplay_ms)
  if (!import.meta.client || !ms || ms < 1500 || items.value.length < 2) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(() => {
    if (!paused.value) next()
  }, ms)
}

onMounted(startAuto)
onBeforeUnmount(stopAuto)
watch(() => d.value.autoplay_ms, startAuto)
</script>

<template>
  <section class="landing-showcase">
    <div class="container">
      <header v-if="d.title || d.eyebrow || d.description" class="landing-showcase__head" :class="{ 'is-center': d.center }">
        <p v-if="d.eyebrow" class="eyebrow">{{ d.eyebrow }}</p>
        <h2 v-if="d.title" class="landing-showcase__title">{{ d.title }}</h2>
        <p v-if="d.description" class="landing-showcase__desc">{{ d.description }}</p>
      </header>

      <div v-if="metrics.length" class="showcase__metrics">
        <div v-for="(m, i) in metrics" :key="i" class="showcase__metric">
          <p class="showcase__metric-value">
            {{ m.value }}<span v-if="m.unit" class="showcase__metric-unit">{{ m.unit }}</span>
          </p>
          <p class="showcase__metric-label">{{ m.label }}</p>
        </div>
      </div>

      <div
        v-if="items.length"
        class="showcase"
        @mouseenter="paused = true"
        @mouseleave="paused = false"
        @focusin="paused = true"
        @focusout="paused = false"
      >
        <div class="showcase__window" :style="d.aspect ? { aspectRatio: d.aspect } : undefined">
          <div
            v-for="(item, i) in items"
            :id="panelId(i)"
            :key="i"
            class="showcase__slide"
            :class="{ 'is-active': i === active }"
            role="tabpanel"
            :aria-hidden="i !== active"
            :aria-labelledby="controls === 'tabs' ? tabId(i) : undefined"
            :aria-label="controls === 'arrows' ? item.title || t('landing.slide', { n: i + 1 }) : undefined"
          >
            <img
              v-if="item.image_url"
              :src="item.image_url"
              :alt="item.image_alt || item.title || ''"
              :loading="i === 0 ? 'eager' : 'lazy'"
            >
            <template v-if="display === 'overlay'">
              <div class="showcase__shade" aria-hidden="true" />
              <div class="showcase__copy">
                <h3 v-if="item.title">{{ item.title }}</h3>
                <p v-if="item.text">{{ item.text }}</p>
              </div>
            </template>
          </div>
        </div>

        <template v-if="controls === 'arrows'">
          <div class="showcase__controls">
            <div ref="progressRef" class="showcase__progress" role="tablist" :aria-label="d.title || t('landing.slides')">
              <button
                v-for="(item, i) in items"
                :key="i"
                type="button"
                role="tab"
                :aria-selected="i === active"
                :aria-controls="panelId(i)"
                :aria-label="item.title || t('landing.slide', { n: i + 1 })"
                :class="{ 'is-active': i === active }"
                :tabindex="i === active ? 0 : -1"
                @click="go(i)"
                @keydown="onTabKeys($event, i)"
              />
            </div>
            <div class="showcase__arrows">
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

          <div v-if="display === 'caption' && activeItem && (activeItem.title || activeItem.text)" class="showcase__caption">
            <h3 v-if="activeItem.title">{{ activeItem.title }}</h3>
            <p v-if="activeItem.text">{{ activeItem.text }}</p>
          </div>
        </template>

        <div
          v-else
          ref="tabsRef"
          class="showcase__tabs"
          role="tablist"
          :aria-label="d.title || t('landing.tabs')"
        >
          <button
            v-for="(item, i) in items"
            :id="tabId(i)"
            :key="i"
            type="button"
            role="tab"
            :aria-selected="i === active"
            :aria-controls="panelId(i)"
            :tabindex="i === active ? 0 : -1"
            :class="{ 'is-active': i === active }"
            @click="go(i)"
            @keydown="onTabKeys($event, i)"
          >
            {{ item.tab || item.title }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.landing-showcase {
  padding-block: clamp(64px, 7vw, 110px) 0;
}

.landing-showcase__head {
  max-width: 880px;
}

.landing-showcase__head.is-center {
  margin-inline: auto;
  text-align: center;
}

.landing-showcase__title {
  font-size: clamp(1.75rem, 3.2vw, 2.75rem);
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1.15;
}

.landing-showcase__head .eyebrow + .landing-showcase__title {
  margin-block-start: 10px;
}

.landing-showcase__desc {
  max-width: 62ch;
  margin-block-start: 16px;
  color: var(--text-dim);
  line-height: 1.75;
}

.showcase__metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
  margin-block: clamp(28px, 3.5vw, 44px) clamp(24px, 3vw, 36px);
  padding-block-end: clamp(24px, 3vw, 34px);
  border-bottom: 1px solid var(--line);
}

.showcase__metric-value {
  color: var(--text);
  font-size: clamp(1.85rem, 3vw, 2.75rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.1;
}

.showcase__metric-unit {
  margin-inline-start: 4px;
  color: var(--text-dim);
  font-size: 0.44em;
  font-weight: 400;
  letter-spacing: 0;
}

.showcase__metric-label {
  margin-block-start: 8px;
  color: var(--text-mute);
  font-size: 0.875rem;
  line-height: 1.5;
}

.showcase__window {
  position: relative;
  aspect-ratio: 1320 / 666;
  overflow: hidden;
  border-radius: var(--radius);
  background: var(--surface);
}

.showcase__slide {
  position: absolute;
  inset: 0;
  visibility: hidden;
  opacity: 0;
  transition: opacity 0.55s ease, visibility 0.55s ease;
}

.showcase__slide.is-active {
  visibility: visible;
  opacity: 1;
}

.showcase__slide > img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.showcase__shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(rgba(6, 6, 6, 0) 42%, rgba(6, 6, 6, 0.78));
}

.showcase__copy {
  position: absolute;
  inset-inline: 0;
  inset-block-end: 0;
  padding: 0 clamp(20px, 5%, 60px) clamp(22px, 3.4vw, 42px);
  color: #fff;
}

.showcase__copy h3 {
  color: #fff;
  font-size: clamp(1.05rem, 1.5vw, 1.35rem);
  font-weight: 500;
  line-height: 1.35;
}

.showcase__copy p {
  max-width: 70ch;
  margin-block-start: 6px;
  color: rgba(255, 255, 255, 0.84);
  font-size: 0.9rem;
  line-height: 1.65;
}

.showcase__controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-block-start: 24px;
}

.showcase__progress {
  display: flex;
  align-items: center;
  gap: 9px;
}

.showcase__progress button {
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
.showcase__progress button::before {
  content: '';
  position: absolute;
  inset-block: -12px;
  inset-inline: -3px;
}

.showcase__progress button.is-active {
  width: 34px;
  background: #fff;
}

.showcase__arrows {
  display: flex;
  gap: 10px;
}

.showcase__arrows button {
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

.showcase__arrows button:hover {
  border-color: rgba(255, 255, 255, 0.75);
  background: rgba(255, 255, 255, 0.12);
}

.showcase__caption {
  margin-block-start: 14px;
}

.showcase__caption h3 {
  margin-block-end: 8px;
  font-size: 1.25rem;
  font-weight: 500;
}

.showcase__caption p {
  color: var(--text-mute);
  font-size: 0.9rem;
  line-height: 1.65;
}

.showcase__tabs {
  display: flex;
  gap: 2px;
  max-width: 1160px;
  margin: clamp(24px, 3vw, 38px) auto 0;
  padding: 5px;
  overflow-x: auto;
  border-radius: var(--pill);
  background: var(--surface-raised);
  scrollbar-width: none;
}

.showcase__tabs::-webkit-scrollbar {
  display: none;
}

.showcase__tabs button {
  flex: 1 1 0;
  min-width: 0;
  padding: 15px 14px;
  border: 0;
  border-radius: var(--pill);
  background: transparent;
  color: rgba(255, 255, 255, 0.8);
  font-size: clamp(0.78rem, 1.05vw, 0.95rem);
  font-weight: 500;
  line-height: 1.35;
  cursor: pointer;
  transition: background 0.25s ease, color 0.25s ease;
}

.showcase__tabs button:hover:not(.is-active) {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}

.showcase__tabs button.is-active {
  background: #fff;
  color: #0d0d0d;
}

@media (max-width: 960px) {
  .showcase__window {
    aspect-ratio: 4 / 3;
  }

  .showcase__tabs {
    border-radius: 18px;
  }

  .showcase__tabs button {
    flex: none;
    padding: 13px 18px;
    font-size: 0.86rem;
    white-space: nowrap;
  }
}

@media (max-width: 640px) {
  .showcase__metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px 16px;
  }

  .showcase__arrows button {
    width: 38px;
    height: 38px;
  }
}
</style>
