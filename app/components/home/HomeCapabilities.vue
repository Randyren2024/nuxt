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
  <section class="section section--alt capabilities">
    <div class="container">
      <SectionHeader :eyebrow="d.eyebrow" :title="d.title" :description="d.description" />

      <div v-if="items.length" class="capabilities__grid">
        <article v-for="(item, i) in items" :key="i" class="cap">
          <span class="cap__num">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3 v-if="item.title" class="cap__title">{{ item.title }}</h3>
          <p v-if="item.description" class="cap__desc">{{ item.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.capabilities__grid {
  display: grid;
  gap: 1px;
  margin-block-start: 48px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--line);
}

.cap {
  min-width: 0;
  padding-block: 30px 34px;
  padding-inline: 26px;
  background: var(--bg-alt);
}

.cap__num {
  color: var(--primary-soft);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.16em;
}

.cap__title {
  margin-block-start: 24px;
  font-size: 1.12rem;
  line-height: 1.45;
}

.cap__desc {
  margin-block-start: 12px;
  color: var(--text-dim);
  font-size: 0.88rem;
  line-height: 1.75;
}

@media (min-width: 760px) {
  .capabilities__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1080px) {
  .capabilities__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
