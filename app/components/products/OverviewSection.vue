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
const paragraphs = computed<string[]>(() => {
  if (Array.isArray(d.value.paragraphs) && d.value.paragraphs.length) return d.value.paragraphs
  return d.value.description ? [d.value.description] : []
})
const meta = computed<Record<string, string>>(() => (d.value.meta as Record<string, string>) ?? {})
const metaEntries = computed(() => Object.entries(meta.value))
</script>

<template>
  <section class="section section--flush overview">
    <div class="container overview__grid">
      <div class="overview__head">
        <p class="eyebrow">{{ d.eyebrow || t('sections.overview') }}</p>
        <h2 class="section-title">{{ d.title }}</h2>
      </div>

      <div class="overview__body">
        <figure v-if="d.image" class="overview__figure">
          <img :src="d.image" :alt="d.title" loading="lazy">
        </figure>

        <p v-for="(p, i) in paragraphs" :key="i" class="overview__p">{{ p }}</p>

        <dl v-if="metaEntries.length" class="overview__meta">
          <div v-for="[label, value] in metaEntries" :key="label" class="overview__meta-item">
            <dd class="overview__meta-value">{{ value }}</dd>
            <dt class="overview__meta-label">{{ label }}</dt>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>

<style scoped>
.overview__grid {
  display: grid;
  gap: 28px;
}

.overview__body {
  display: grid;
  gap: 18px;
}

.overview__figure {
  margin: 0;
  margin-block-end: 8px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
}

.overview__figure img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  padding: 16px;
  object-fit: contain;
}

.overview__p {
  max-width: 68ch;
  color: var(--text-dim);
  font-size: 1rem;
  line-height: 1.75;
}

.overview__meta {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  margin: 0;
  margin-block-start: 20px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--line);
}

.overview__meta-item {
  padding-block: 20px;
  padding-inline: 22px;
  background: var(--surface);
}

.overview__meta-value {
  margin: 0;
  font-size: clamp(1.4rem, 2.4vw, 1.9rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.1;
  overflow-wrap: anywhere;
}

.overview__meta-label {
  margin-block-start: 6px;
  color: var(--text-mute);
  font-size: 0.74rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

@media (min-width: 960px) {
  .overview__grid {
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    gap: 64px;
  }

  .overview__head {
    position: sticky;
    inset-block-start: calc(var(--nav-h) + 32px);
    align-self: start;
  }
}
</style>
