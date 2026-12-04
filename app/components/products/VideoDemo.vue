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
const dialog = ref<HTMLDialogElement | null>(null)
const playing = ref(false)

const hasMedia = computed(() => Boolean(d.value.video_url || d.value.embed_url || d.value.poster))

function open() {
  if (!hasMedia.value) return
  playing.value = true
  dialog.value?.showModal()
}

function close() {
  playing.value = false
  dialog.value?.close()
}
</script>

<template>
  <section class="section video">
    <div class="container">
      <div class="band">
        <img v-if="d.poster" class="band__img" :src="d.poster" :alt="d.title || 'Flight demonstration'" loading="lazy">
        <div class="band__shade"></div>

        <div class="band__copy">
          <p class="eyebrow">{{ d.eyebrow || 'Flight demonstration' }}</p>
          <h2 class="section-title">{{ d.title }}</h2>
          <p v-if="d.description" class="lede">{{ d.description }}</p>
          <button v-if="hasMedia" type="button" class="btn band__play" @click="open">
            <span class="band__triangle" aria-hidden="true"></span>
            {{ d.cta_label || 'Play the demo' }}
          </button>
        </div>
      </div>
      <p v-if="d.caption" class="video__caption">{{ d.caption }}</p>
    </div>

    <dialog ref="dialog" class="lightbox" @close="playing = false" @click.self="close">
      <button type="button" class="lightbox__close" aria-label="Close video" @click="close">×</button>
      <div class="lightbox__frame">
        <video v-if="playing && d.video_url" :src="d.video_url" :poster="d.poster" controls autoplay playsinline></video>
        <iframe
          v-else-if="playing && d.embed_url"
          :src="d.embed_url"
          title="Product video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
        <img v-else-if="playing && d.poster" class="lightbox__still" :src="d.poster" :alt="d.title || 'Flight demonstration'">
      </div>
      <p v-if="playing && !d.video_url && !d.embed_url" class="lightbox__caption">{{ d.caption }}</p>
    </dialog>
  </section>
</template>

<style scoped>
.band {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--bg-deep);
  aspect-ratio: 16 / 9;
  display: flex;
  align-items: flex-end;
}

.band__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.band__shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(6, 7, 8, 0.15) 0%, rgba(6, 7, 8, 0.55) 55%, rgba(6, 7, 8, 0.9) 100%);
}

.band__copy {
  position: relative;
  z-index: 2;
  padding: clamp(22px, 4vw, 44px);
  max-width: 58ch;
}

.band__copy .section-title {
  margin-top: 12px;
}

.band__copy .lede {
  margin-top: 12px;
  color: rgba(244, 245, 246, 0.82);
}

.band__play {
  margin-top: 22px;
}

.band__triangle {
  display: inline-block;
  width: 0;
  height: 0;
  border-top: 6px solid transparent;
  border-bottom: 6px solid transparent;
  border-left: 9px solid currentColor;
}

.video__caption {
  margin-top: 14px;
  font-size: 0.76rem;
  letter-spacing: 0.06em;
  color: var(--text-mute);
}

.lightbox {
  width: min(1120px, 92vw);
  max-height: 92vh;
  padding: 0;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius);
  background: #000;
  color: var(--text);
  overflow: hidden;
}

.lightbox::backdrop {
  background: rgba(3, 4, 5, 0.86);
  backdrop-filter: blur(6px);
}

.lightbox__frame {
  position: relative;
  aspect-ratio: 16 / 9;
}

.lightbox__frame video,
.lightbox__frame iframe,
.lightbox__frame .lightbox__still {
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
  object-fit: cover;
}

.lightbox__caption {
  padding: 14px 18px;
  font-size: 0.78rem;
  color: var(--text-mute);
}

.lightbox__close {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 4;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 50%;
  background: rgba(6, 7, 8, 0.72);
  backdrop-filter: blur(6px);
  color: var(--text);
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;
}

.lightbox__close:hover {
  background: rgba(255, 106, 26, 0.9);
  color: var(--primary-ink);
}
</style>
