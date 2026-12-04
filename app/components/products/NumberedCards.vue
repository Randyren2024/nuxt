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
const items = computed<any[]>(() => (d.value.items ?? []).slice(0, 6))
</script>

<template>
  <section class="section section--alt envelope">
    <div class="container">
      <div v-if="d.image" class="envelope__split">
        <header class="section-head">
          <p class="eyebrow">{{ d.eyebrow || 'Flight envelope' }}</p>
          <h2 class="section-title">{{ d.title }}</h2>
          <p v-if="d.description" class="lede">{{ d.description }}</p>
        </header>
        <figure class="envelope__figure">
          <img :src="d.image" :alt="d.title" loading="lazy">
        </figure>
      </div>

      <header v-else class="section-head">
        <p class="eyebrow">{{ d.eyebrow || 'Flight envelope' }}</p>
        <h2 class="section-title">{{ d.title }}</h2>
        <p v-if="d.description" class="lede">{{ d.description }}</p>
      </header>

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
  margin: 44px 0 0;
  padding: 0;
  list-style: none;
  background: var(--line);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
}

.cell {
  padding: 26px 24px 28px;
  background: var(--bg-alt);
}

.cell--media {
  display: flex;
  flex-direction: column;
  padding: 0;
}

.cell--media .cell__body {
  padding: 22px 24px 26px;
}

.cell__img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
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
  background: var(--bg-deep);
}

.envelope__figure img {
  display: block;
  width: 100%;
  height: auto;
}

.cell__num {
  display: block;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  color: var(--primary);
}

.cell__title {
  margin-top: 14px;
  font-size: clamp(1.05rem, 1.8vw, 1.25rem);
}

.cell__desc {
  margin-top: 8px;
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
    margin-bottom: 12px;
  }
}
</style>
