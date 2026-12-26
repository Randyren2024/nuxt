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
  <section class="section theme-dark video">
    <div class="container">
      <div class="band">
        <img v-if="d.poster" class="band__img" :src="d.poster" :alt="d.title || t('hero.flightDemo')" loading="lazy">
        <div class="band__shade"></div>

        <div class="band__copy">
          <SectionHeader
            :eyebrow="d.eyebrow || t('hero.flightDemo')"
            :title="d.title"
            :description="d.description"
          />
          <button v-if="hasMedia" type="button" class="btn band__play" @click="open">
            <span class="band__triangle" aria-hidden="true"></span>
            {{ d.cta_label || t('hero.demoPlay') }}
          </button>
        </div>
      </div>
      <p v-if="d.caption" class="video__caption">{{ d.caption }}</p>
    </div>

    <dialog ref="dialog" class="lightbox" @close="playing = false" @click.self="close">
      <button type="button" class="lightbox__close" :aria-label="t('landing.closeVideo')" @click="close">×</button>
      <div class="lightbox__frame">
        <video v-if="playing && d.video_url" :src="d.video_url" :poster="d.poster" controls autoplay playsinline></video>
        <iframe
          v-else-if="playing && d.embed_url"
          :src="d.embed_url"
          :title="t('hero.productVideo')"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
        <img v-else-if="playing && d.poster" class="lightbox__still" :src="d.poster" :alt="d.title || t('hero.flightDemo')">
      </div>
      <p v-if="playing && !d.video_url && !d.embed_url" class="lightbox__caption">{{ d.caption }}</p>
    </dialog>
  </section>
</template>

<style scoped>
.band {
  position: relative;
  display: flex;
  min-height: 420px;
  align-items: flex-end;
  overflow: hidden;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-lg);
  background: var(--brand-ink);
}

.band__img {
  position: absolute;
  inset-block: 0;
  inset-inline: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.band__shade {
  position: absolute;
  inset-block: 0;
  inset-inline: 0;
  background: linear-gradient(180deg, rgba(6, 7, 8, 0.15) 0%, rgba(6, 7, 8, 0.55) 55%, rgba(6, 7, 8, 0.9) 100%);
}

.band__copy {
  position: relative;
  z-index: 2;
  max-width: 62ch;
  padding: clamp(22px, 4vw, 44px);
}

.band__copy :deep(.lede) {
  color: var(--text-dim);
}

.band__play {
  margin-block-start: 22px;
}

.band__triangle {
  display: inline-block;
  width: 0;
  height: 0;
  border-block: 6px solid transparent;
  border-inline-start: 9px solid currentColor;
}

.video__caption {
  margin-block-start: 14px;
  color: var(--text-mute);
  font-size: 0.76rem;
  letter-spacing: 0.06em;
}

.lightbox {
  width: min(1120px, calc(100vw - 24px));
  max-height: 92vh;
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius);
  background: var(--brand-ink);
  color: var(--text);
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
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  object-fit: contain;
}

.lightbox__caption {
  padding-block: 14px;
  padding-inline: 18px;
  color: var(--text-mute);
  font-size: 0.78rem;
}

.lightbox__close {
  position: absolute;
  z-index: 4;
  inset-block-start: 10px;
  inset-inline-end: 10px;
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  background: var(--brand-ink);
  backdrop-filter: blur(6px);
  color: var(--brand-white);
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;
}

.lightbox__close:hover {
  border-color: var(--primary);
  background: var(--primary);
  color: var(--primary-ink);
}

.lightbox__close:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 3px;
}

@media (min-width: 760px) {
  .band {
    min-height: 0;
    aspect-ratio: 16 / 9;
  }
}
</style>
