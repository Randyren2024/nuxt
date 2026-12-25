<script setup lang="ts">
interface Block {
  id: string
  type: string
  data: Record<string, unknown>
  sort_order: number
  is_published: boolean
}
interface Action {
  label: string
  href?: string
  style?: 'primary' | 'ghost'
  action?: 'video'
}

const props = defineProps<{ block: Block }>()
const d = computed(() => props.block.data as Record<string, any>)
const { t } = useI18n()
const resolveLink = useLandingLink()

const title = computed(() => String(d.value.title || ''))
const videoUrl = computed(() => String(d.value.video_url || ''))
const videoLabel = computed(() => String(d.value.video_label || ''))
const actions = computed<Action[]>(() =>
  (Array.isArray(d.value.actions) ? d.value.actions : [])
    .filter((a: Action) => a && a.label)
    .filter((a: Action) => a.action !== 'video' || Boolean(videoUrl.value))
)

type ParsedVideo =
  | { kind: 'youtube'; id: string; start: number }
  | { kind: 'file'; src: string }
  | { kind: 'iframe'; src: string }

const parsedVideo = computed<ParsedVideo | null>(() => {
  const raw = videoUrl.value
  if (!raw) return null
  try {
    const u = new URL(raw)
    const host = u.hostname.replace(/^www\./, '')
    let id = ''
    if (host === 'youtu.be') id = u.pathname.slice(1).split('/')[0] || ''
    else if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
      if (u.pathname.startsWith('/embed/')) id = u.pathname.split('/')[2] || ''
      else if (u.pathname.startsWith('/shorts/')) id = u.pathname.split('/')[2] || ''
      else id = u.searchParams.get('v') || ''
    }
    if (id) {
      const t = (u.searchParams.get('t') || u.searchParams.get('start') || '').match(/^(\d+)(s|m|h)?$/)
      const start = t ? Number(t[1]) * (t[2] === 'm' ? 60 : t[2] === 'h' ? 3600 : 1) : 0
      return { kind: 'youtube', id, start }
    }
    if (/\.(mp4|webm)(\?|$)/i.test(u.pathname + u.search)) return { kind: 'file', src: raw }
  } catch {
    // fall through to generic iframe
  }
  return { kind: 'iframe', src: raw }
})

const embedSrc = computed(() => {
  const v = parsedVideo.value
  if (!v || v.kind !== 'youtube') return ''
  const params = new URLSearchParams({ autoplay: '1', rel: '0', modestbranding: '1' })
  if (v.start) params.set('start', String(v.start))
  return `https://www.youtube-nocookie.com/embed/${v.id}?${params.toString()}`
})

const videoOpen = ref(false)
const closeBtn = ref<HTMLButtonElement | null>(null)

function openVideo() {
  if (!parsedVideo.value) return
  videoOpen.value = true
}
function closeVideo() {
  videoOpen.value = false
}
function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && videoOpen.value) closeVideo()
}

watch(videoOpen, async (open) => {
  if (!import.meta.client) return
  document.documentElement.style.overflow = open ? 'hidden' : ''
  if (open) {
    await nextTick()
    closeBtn.value?.focus()
  }
})

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  if (import.meta.client) document.documentElement.style.overflow = ''
})
</script>

<template>
  <header class="landing-hero">
    <div class="landing-hero__media">
      <img
        v-if="d.image_url"
        :src="d.image_url"
        :alt="d.image_alt || title"
        :style="{ objectPosition: d.image_position || 'center' }"
        fetchpriority="high"
      >
    </div>
    <div class="landing-hero__shade" aria-hidden="true" />

    <div class="container landing-hero__inner">
      <p v-if="d.eyebrow" class="landing-hero__eyebrow gradient-text">{{ d.eyebrow }}</p>
      <h1 v-if="title" class="landing-hero__title">{{ title }}</h1>
      <p v-if="d.summary" class="landing-hero__summary">{{ d.summary }}</p>

      <div v-if="actions.length" class="landing-hero__actions">
        <template v-for="(a, i) in actions" :key="i">
          <button
            v-if="a.action === 'video'"
            type="button"
            class="btn btn--ghost landing-hero__play"
            :aria-label="videoLabel ? `${videoLabel}: ${title}` : title"
            @click="openVideo"
          >
            <span class="landing-hero__play-icon" aria-hidden="true" />
            {{ a.label }}
          </button>
          <a
            v-else
            class="btn"
            :class="{ 'btn--ghost': a.style === 'ghost' }"
            :href="resolveLink(a.href)"
          >
            {{ a.label }}
          </a>
        </template>
      </div>
    </div>

    <Teleport to="body">
      <div
        v-if="videoOpen && parsedVideo"
        class="landing-video"
        role="dialog"
        aria-modal="true"
        :aria-label="videoLabel || title"
        @click.self="closeVideo"
      >
        <div class="landing-video__box">
          <button
            ref="closeBtn"
            type="button"
            class="landing-video__close"
            :aria-label="t('landing.closeVideo')"
            @click="closeVideo"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
          </button>
          <div class="landing-video__frame">
            <iframe
              v-if="parsedVideo.kind === 'youtube'"
              :src="embedSrc"
              :title="videoLabel || title"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen
            />
            <video v-else-if="parsedVideo.kind === 'file'" :src="parsedVideo.src" controls autoplay playsinline />
            <iframe v-else :src="parsedVideo.src" :title="videoLabel || title" allowfullscreen />
          </div>
          <a
            v-if="videoUrl && parsedVideo.kind === 'youtube'"
            class="landing-video__link"
            :href="videoUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ t('landing.openVideo') }}
          </a>
        </div>
      </div>
    </Teleport>
  </header>
</template>

<style scoped>
.landing-hero {
  position: relative;
  isolation: isolate;
  display: grid;
  min-height: clamp(500px, 72vh, 720px);
  overflow: hidden;
  background: #090909;
  color: #fff;
}

.landing-hero__media {
  position: absolute;
  inset: 0;
  z-index: -2;
}

.landing-hero__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.landing-hero__shade {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(90deg, rgba(6, 6, 6, 0.86) 0%, rgba(6, 6, 6, 0.58) 40%, rgba(6, 6, 6, 0) 78%);
}

:global(html[dir='rtl']) .landing-hero__shade {
  background: linear-gradient(270deg, rgba(6, 6, 6, 0.86) 0%, rgba(6, 6, 6, 0.58) 40%, rgba(6, 6, 6, 0) 78%);
}

.landing-hero__inner {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding-block: calc(var(--nav-h) + 40px) 56px;
  text-align: start;
}

.landing-hero__eyebrow {
  font-size: clamp(1.05rem, 1.9vw, 1.65rem);
  font-weight: 500;
  letter-spacing: -0.01em;
  line-height: 1.4;
}

.landing-hero__title {
  max-width: 17ch;
  margin-block-start: 14px;
  color: #fff;
  font-size: clamp(2.3rem, 4.6vw, 4rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.08;
}

.landing-hero__summary {
  max-width: 60ch;
  margin-block-start: 18px;
  color: rgba(255, 255, 255, 0.86);
  font-size: clamp(0.95rem, 1.3vw, 1.08rem);
  line-height: 1.7;
}

.landing-hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-block-start: clamp(28px, 4vw, 44px);
}

.landing-hero__actions .btn {
  min-height: 52px;
  padding-inline: 28px;
  border-radius: var(--pill);
  font-size: 0.95rem;
}

.landing-hero__actions .btn--ghost {
  --btn-bg: transparent;
  --btn-fg: #fff;
  border-color: rgba(255, 255, 255, 0.48);
  backdrop-filter: blur(6px);
}

.landing-hero__actions .btn--ghost:hover {
  --btn-bg: rgba(255, 255, 255, 0.14);
  border-color: rgba(255, 255, 255, 0.86);
}

.landing-hero__play-icon {
  display: inline-block;
  width: 0;
  height: 0;
  border-block: 6px solid transparent;
  border-inline-start: 9px solid currentColor;
}

/* Video modal (teleported to body) */
.landing-video {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0.84);
  backdrop-filter: blur(8px);
}

.landing-video__box {
  position: relative;
  width: min(1080px, 100%);
}

.landing-video__frame {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: var(--radius);
  background: #000;
  box-shadow: var(--shadow-lg);
}

.landing-video__frame iframe,
.landing-video__frame video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}

.landing-video__close {
  position: absolute;
  inset-block-start: -48px;
  inset-inline-end: 0;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.44);
  border-radius: 50%;
  background: transparent;
  color: #fff;
  cursor: pointer;
  transition: background var(--duration-fast) ease;
}

.landing-video__close:hover {
  background: rgba(255, 255, 255, 0.16);
}

.landing-video__link {
  display: inline-block;
  margin-block-start: 14px;
  color: rgba(255, 255, 255, 0.68);
  font-size: 0.82rem;
}

.landing-video__link:hover {
  color: #fff;
}

@media (max-width: 960px) {
  .landing-hero {
    min-height: min(620px, 82vh);
  }

  .landing-hero__shade {
    background: linear-gradient(180deg, rgba(6, 6, 6, 0.5) 0%, rgba(6, 6, 6, 0.8) 100%);
  }

  .landing-hero__inner {
    justify-content: flex-end;
    padding-block: calc(var(--nav-h) + 40px) 52px;
  }
}

@media (max-width: 640px) {
  .landing-video {
    padding: 16px;
  }

  .landing-video__close {
    inset-block-start: 8px;
    inset-inline-end: 8px;
    background: rgba(0, 0, 0, 0.6);
  }
}
</style>
