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
const items = computed<any[]>(() => (d.value.items ?? []).slice(0, 6))
</script>

<template>
  <section class="section section--alt envelope">
    <div class="container">
      <div v-if="d.image" class="envelope__split">
        <SectionHeader
          :eyebrow="d.eyebrow || t('sections.flightEnvelope')"
          :title="d.title"
          :description="d.description"
        />
        <figure class="envelope__figure">
          <img :src="d.image" :alt="d.title" loading="lazy">
        </figure>
      </div>

      <SectionHeader
        v-else
        :eyebrow="d.eyebrow || t('sections.flightEnvelope')"
        :title="d.title"
        :description="d.description"
      />

      <ol class="envelope__grid">
        <li v-for="(item, i) in items" :key="item.title" class="cell" :class="{ 'cell--media': item.image }">
          <img v-if="item.image" class="cell__img" :src="item.image" :alt="item.title" loading="lazy">
          <div class="cell__body">
            <span class="cell__num">{{ String(i + 1).padStart(2, '0') }}</span>
            <h3 class="cell__title">{{ item.title }}</h3>
            <p v-if="item.description" class="cell__desc">{{ item.description }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.envelope__grid {
  display: grid;
  gap: 1px;
  margin: 0;
  margin-block-start: 44px;
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--line);
  list-style: none;
}

.cell {
  padding-block: 26px 28px;
  padding-inline: 24px;
  background: var(--surface);
}

.cell--media {
  display: flex;
  flex-direction: column;
  padding: 0;
}

.cell--media .cell__body {
  padding-block: 22px 26px;
  padding-inline: 24px;
}

.cell__img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  padding: 12px;
  object-fit: contain;
  background: var(--bg-alt);
}

.envelope__split {
  display: grid;
  gap: 32px;
  align-items: start;
}

.envelope__figure {
  margin: 0;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
}

.envelope__figure img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
}

.cell__num {
  display: block;
  color: var(--primary);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.18em;
}

.cell__title {
  margin-block-start: 14px;
  font-size: clamp(1.05rem, 1.8vw, 1.25rem);
}

.cell__desc {
  margin-block-start: 8px;
  color: var(--text-dim);
  font-size: 0.95rem;
  line-height: 1.7;
}

@media (min-width: 760px) {
  .envelope__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .envelope__split {
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.9fr);
    gap: 48px;
    align-items: center;
    margin-block-end: 12px;
  }
}
</style>
