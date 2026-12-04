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
  <section class="section section--alt architecture">
    <div class="container">
      <header class="section-head architecture__head">
        <p class="eyebrow">{{ d.eyebrow || 'VTOL architecture' }}</p>
        <h2 class="section-title">{{ d.title }}</h2>
        <p v-if="d.description" class="lede">{{ d.description }}</p>
      </header>

      <div class="architecture__list">
        <figure v-if="d.image" class="architecture__figure">
          <img :src="d.image" :alt="d.title" loading="lazy">
        </figure>

        <article v-for="(item, i) in items" :key="item.title" class="pod" :class="{ 'pod--text': !item.image }">
          <div class="pod__media" v-if="item.image">
            <img :src="item.image" :alt="item.title" loading="lazy">
          </div>
          <div class="pod__body">
            <div class="pod__head">
              <span class="pod__num">{{ String(i + 1).padStart(2, '0') }}</span>
              <h3 class="pod__title">{{ item.title }}</h3>
            </div>
            <p v-if="item.kicker" class="pod__kicker">{{ item.kicker }}</p>
            <p v-if="item.description" class="pod__desc">{{ item.description }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.architecture__list {
  display: grid;
  gap: 0;
  margin-top: 44px;
  border-top: 1px solid var(--line);
}

.architecture__figure {
  margin: 0;
  overflow: hidden;
  border: 1px solid var(--line);
  border-bottom: 0;
  border-radius: var(--radius) var(--radius) 0 0;
  background: var(--bg-deep);
}

.architecture__figure img {
  display: block;
  width: 100%;
  height: auto;
}

.pod {
  display: grid;
  gap: 18px;
  padding: 28px 0;
  border-bottom: 1px solid var(--line);
}

.pod__media {
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--bg-deep);
}

.pod__media img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.pod__head {
  display: flex;
  align-items: baseline;
  gap: 14px;
}

.pod__num {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: var(--primary);
}

.pod__title {
  font-size: clamp(1.15rem, 2vw, 1.4rem);
}

.pod__kicker {
  margin-top: 8px;
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--primary-soft);
}

.pod__desc {
  margin-top: 10px;
  max-width: 62ch;
  color: var(--text-dim);
  line-height: 1.7;
}

@media (min-width: 860px) {
  .pod {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    align-items: center;
    gap: 40px;
    padding: 34px 0;
  }

  .pod--text {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
    padding: 30px 0;
  }

  .pod:nth-child(even) .pod__media {
    order: 2;
  }
}
</style>
