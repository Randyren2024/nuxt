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
const items = computed<any[]>(() =>
  (Array.isArray(d.value.items) ? d.value.items : []).filter((i: any) => i && (i.title || i.description))
)
</script>

<template>
  <section class="section applications">
    <div class="container">
      <SectionHeader :eyebrow="d.eyebrow" :title="d.title" :description="d.description" />

      <div v-if="items.length" class="applications__grid">
        <article v-for="(item, i) in items" :key="i" class="app" :class="{ 'app--media': !!item.image }">
          <div v-if="item.image" class="app__media">
            <img class="app__img" :src="item.image" :alt="item.title || ''" loading="lazy">
          </div>
          <div class="app__body">
            <span v-if="d.numbered !== false" class="app__num">{{ String(i + 1).padStart(2, '0') }}</span>
            <h3 v-if="item.title" class="app__title">{{ item.title }}</h3>
            <p v-if="item.description" class="app__desc">{{ item.description }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.applications__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr));
  gap: 20px;
  margin-block-start: 48px;
}

.app {
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
}

.app__media {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-block-end: 1px solid var(--line);
  background: var(--bg-alt);
}

.app__img {
  width: 100%;
  height: 100%;
  padding: 16px;
  object-fit: contain;
}

.app__body {
  padding-block: 26px 30px;
  padding-inline: 24px;
}

.app__num {
  color: var(--primary-soft);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.16em;
}

.app__title {
  margin-block-start: 20px;
  font-size: 1.12rem;
  line-height: 1.45;
}

.app__desc {
  max-width: 48ch;
  margin-block-start: 10px;
  color: var(--text-dim);
  font-size: 0.88rem;
  line-height: 1.75;
}
</style>
