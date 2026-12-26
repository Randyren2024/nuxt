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
const items = computed<any[]>(() => (d.value.items ?? []).slice(0, 9))
</script>

<template>
  <section class="section applications">
    <div class="container">
      <SectionHeader
        :eyebrow="d.eyebrow || t('sections.applications')"
        :title="d.title"
        :description="d.description"
      />

      <div class="applications__grid">
        <article v-for="(item, i) in items" :key="item.title" class="app" :class="{ 'app--media': item.image }">
          <img
            v-if="item.image"
            class="app__img"
            :src="item.image"
            :alt="item.title"
            :style="item.ratio ? { aspectRatio: item.ratio } : undefined"
            loading="lazy"
          >
          <span v-if="d.numbered !== false" class="app__num">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3 class="app__title">{{ item.title }}</h3>
          <p v-if="item.description" class="app__desc">{{ item.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.applications__grid {
  display: grid;
  gap: 1px;
  margin-block-start: 44px;
  border-block-start: 1px solid var(--line);
  border-block-end: 1px solid var(--line);
  background: var(--line);
}

.app {
  padding-block: 26px;
  padding-inline: 0;
  background: var(--surface);
}

.app__img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  margin-block-end: 18px;
  padding: 12px;
  object-fit: contain;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--bg-alt);
}

.app--media {
  padding-block-start: 30px;
}

.app__num {
  color: var(--primary);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.18em;
}

.app__title {
  margin-block-start: 12px;
  font-size: 1.1rem;
  overflow-wrap: anywhere;
}

.app__desc {
  max-width: 46ch;
  margin-block-start: 8px;
  color: var(--text-dim);
  font-size: 0.95rem;
  line-height: 1.7;
}

@media (min-width: 760px) {
  .applications__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 40px;
  }

  .app {
    padding-block: 30px;
    border-block-end: 1px solid var(--line);
  }
}

@media (min-width: 1080px) {
  .applications__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
