<script setup lang="ts">
interface Block {
  id: string
  type: string
  data: Record<string, unknown>
  sort_order: number
  is_published: boolean
}
interface AppItem {
  title: string
  image_url?: string
  image_alt?: string
}

const props = defineProps<{ block: Block }>()
const d = computed(() => props.block.data as Record<string, any>)
const items = computed<AppItem[]>(() =>
  (Array.isArray(d.value.items) ? d.value.items : []).filter((i: AppItem) => i && i.title)
)
</script>

<template>
  <section v-if="items.length || d.title" class="landing-apps">
    <div class="container">
      <header v-if="d.title || d.description" class="landing-apps__head">
        <h2 class="landing-apps__title" :class="{ 'gradient-text': d.gradient !== false }">{{ d.title }}</h2>
        <p v-if="d.description" class="landing-apps__desc">{{ d.description }}</p>
      </header>

      <div class="landing-apps__grid">
        <article v-for="(item, i) in items" :key="i" class="app-card">
          <img
            v-if="item.image_url"
            :src="item.image_url"
            :alt="item.image_alt || item.title"
            loading="lazy"
          >
          <h3>{{ item.title }}</h3>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.landing-apps {
  padding-block: clamp(64px, 7vw, 110px) 0;
}

.landing-apps__head {
  text-align: center;
}

.landing-apps__title {
  font-size: clamp(1.7rem, 3.2vw, 2.75rem);
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1.18;
}

.landing-apps__desc {
  max-width: 62ch;
  margin: 16px auto 0;
  color: var(--text-dim);
  line-height: 1.75;
}

.landing-apps__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  margin-block-start: clamp(36px, 4.5vw, 60px);
}

.app-card {
  position: relative;
  isolation: isolate;
  aspect-ratio: 590 / 314;
  overflow: hidden;
  border-radius: var(--radius);
  background: #090909;
}

.app-card img {
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 600ms var(--ease-out);
}

.app-card:hover img {
  transform: scale(1.03);
}

.app-card h3 {
  position: absolute;
  inset-block-start: 0;
  inset-inline: 0;
  padding: clamp(22px, 3vw, 38px) clamp(22px, 3vw, 38px) 52px;
  background: linear-gradient(rgba(6, 6, 6, 0.7), rgba(6, 6, 6, 0));
  color: #fff;
  font-size: clamp(1.05rem, 1.5vw, 1.3rem);
  font-weight: 500;
  letter-spacing: -0.01em;
  line-height: 1.3;
}

@media (max-width: 960px) {
  .landing-apps__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
