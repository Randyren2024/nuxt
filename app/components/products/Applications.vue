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
const items = computed<any[]>(() => (d.value.items ?? []).slice(0, 9))
</script>

<template>
  <section class="section applications">
    <div class="container">
      <header class="section-head">
        <p class="eyebrow">{{ d.eyebrow || 'Applications' }}</p>
        <h2 class="section-title">{{ d.title }}</h2>
        <p v-if="d.description" class="lede">{{ d.description }}</p>
      </header>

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
  margin-top: 44px;
  background: var(--line);
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.app {
  padding: 26px 0;
  background: var(--bg);
}

.app__img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  margin-bottom: 18px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
}

.app--media {
  padding-top: 30px;
}

.app__num {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  color: var(--primary);
}

.app__title {
  margin-top: 12px;
  font-size: 1.1rem;
}

.app__desc {
  margin-top: 8px;
  color: var(--text-dim);
  font-size: 0.95rem;
  line-height: 1.7;
  max-width: 46ch;
}

@media (min-width: 760px) {
  .applications__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 40px;
  }

  .app {
    padding: 30px 0;
    border-bottom: 1px solid var(--line);
  }
}

@media (min-width: 1080px) {
  .applications__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
