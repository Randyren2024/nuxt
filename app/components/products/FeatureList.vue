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
  <section class="section section--alt architecture">
    <div class="container">
      <SectionHeader
        class="architecture__head"
        :eyebrow="d.eyebrow || t('sections.architecture')"
        :title="d.title"
        :description="d.description"
      />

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
  margin-block-start: 44px;
  border-block-start: 1px solid var(--line-strong);
}

.architecture__figure {
  margin: 0;
  overflow: hidden;
  border: 1px solid var(--line);
  border-block-end: 0;
  border-radius: var(--radius);
  background: var(--surface);
}

.architecture__figure img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
}

.pod {
  display: grid;
  gap: 18px;
  padding-block: 28px;
  border-block-end: 1px solid var(--line);
}

.pod__media {
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
}

.pod__media img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  padding: 12px;
  object-fit: contain;
}

.pod__head {
  display: flex;
  align-items: baseline;
  gap: 14px;
}

.pod__num {
  color: var(--primary);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.16em;
}

.pod__title {
  font-size: clamp(1.15rem, 2vw, 1.4rem);
}

.pod__kicker {
  margin-block-start: 8px;
  color: var(--primary-soft);
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.pod__desc {
  max-width: 62ch;
  margin-block-start: 10px;
  color: var(--text-dim);
  line-height: 1.7;
}

@media (min-width: 860px) {
  .pod {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    align-items: center;
    gap: 40px;
    padding-block: 34px;
  }

  .pod--text {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
    padding-block: 30px;
  }

  .pod:nth-child(even) .pod__media {
    order: 2;
  }
}
</style>
