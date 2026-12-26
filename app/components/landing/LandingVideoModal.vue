<script setup lang="ts">
import { parseVideoUrl, youtubeEmbedUrl } from '~/utils/video'

const props = defineProps<{
  open: boolean
  videoUrl: string
  label?: string
  title?: string
}>()

const emit = defineEmits<{ close: [] }>()
const { t } = useI18n()

const parsedVideo = computed(() => parseVideoUrl(props.videoUrl))
const embedSrc = computed(() => {
  const v = parsedVideo.value
  return v && v.kind === 'youtube' ? youtubeEmbedUrl(v) : ''
})
const dialogLabel = computed(() => props.label || props.title || t('hero.productVideo'))

const closeBtn = ref<HTMLButtonElement | null>(null)
let previousFocus: HTMLElement | null = null

function close() {
  emit('close')
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.open) close()
}

watch(
  () => props.open,
  async (open) => {
    if (!import.meta.client) return
    if (open) {
      previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
      document.documentElement.style.overflow = 'hidden'
      await nextTick()
      closeBtn.value?.focus()
    } else {
      document.documentElement.style.overflow = ''
      previousFocus?.focus?.()
      previousFocus = null
    }
  }
)

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  if (import.meta.client) document.documentElement.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open && parsedVideo"
      class="landing-video"
      role="dialog"
      aria-modal="true"
      :aria-label="dialogLabel"
      @click.self="close"
    >
      <div class="landing-video__box">
        <button
          ref="closeBtn"
          type="button"
          class="landing-video__close"
          :aria-label="t('landing.closeVideo')"
          @click="close"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
        </button>
        <div class="landing-video__frame">
          <iframe
            v-if="parsedVideo.kind === 'youtube'"
            :src="embedSrc"
            :title="dialogLabel"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
          />
          <video v-else-if="parsedVideo.kind === 'file'" :src="parsedVideo.src" controls autoplay playsinline />
          <iframe v-else :src="parsedVideo.src" :title="dialogLabel" allowfullscreen />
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
</template>

<style scoped>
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
