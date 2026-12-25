<script setup lang="ts">
import LandingVideoModal from '~/components/landing/LandingVideoModal.vue'
import { parseVideoUrl } from '~/utils/video'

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
const resolveLink = useLandingLink()

const title = computed(() => String(d.value.title || ''))
const videoUrl = computed(() => String(d.value.video_url || ''))
const videoLabel = computed(() => String(d.value.video_label || ''))
const actions = computed<Action[]>(() =>
  (Array.isArray(d.value.actions) ? d.value.actions : [])
    .filter((a: Action) => a && a.label)
    .filter((a: Action) => a.action !== 'video' || Boolean(videoUrl.value))
)

const parsedVideo = computed(() => parseVideoUrl(videoUrl.value))

const videoOpen = ref(false)

function openVideo() {
  if (!parsedVideo.value) return
  videoOpen.value = true
}
function closeVideo() {
  videoOpen.value = false
}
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

    <LandingVideoModal
      :open="videoOpen"
      :video-url="videoUrl"
      :label="videoLabel"
      :title="title"
      @close="closeVideo"
    />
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

</style>
