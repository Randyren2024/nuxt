<script setup lang="ts">
interface Block {
  id: string
  type: string
  data: Record<string, unknown>
  sort_order: number
  is_published: boolean
}
interface PackageItem {
  title: string
  variant?: string
  text?: string
  image_url?: string
  image_alt?: string
}

const props = defineProps<{ block: Block }>()
const d = computed(() => props.block.data as Record<string, any>)
const items = computed<PackageItem[]>(() =>
  (Array.isArray(d.value.items) ? d.value.items : []).filter((i: PackageItem) => i && i.title)
)
</script>

<template>
  <section v-if="items.length || d.title" class="landing-packages">
    <div class="container">
      <header v-if="d.title || d.description" class="landing-packages__head">
        <h2 class="landing-packages__title" :class="{ 'gradient-text': d.gradient !== false }">{{ d.title }}</h2>
        <p v-if="d.description" class="landing-packages__lead">{{ d.description }}</p>
      </header>

      <div class="landing-packages__grid">
        <article v-for="(item, i) in items" :key="i" class="package">
          <img
            v-if="item.image_url"
            class="package__image"
            :src="item.image_url"
            :alt="item.image_alt || item.title"
            loading="lazy"
          >
          <div class="package__copy">
            <h3>{{ item.title }}</h3>
            <p v-if="item.variant" class="package__variant">{{ item.variant }}</p>
            <p v-if="item.text">{{ item.text }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.landing-packages {
  padding-block: clamp(64px, 7vw, 110px) 0;
}

.landing-packages__head {
  text-align: center;
}

.landing-packages__title {
  font-size: clamp(1.7rem, 3.2vw, 2.75rem);
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1.18;
}

.landing-packages__lead {
  max-width: 62ch;
  margin: 16px auto 0;
  color: var(--text-dim);
  line-height: 1.75;
}

.landing-packages__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
  margin-block-start: clamp(36px, 4.5vw, 60px);
}

.package__image {
  width: 100%;
  aspect-ratio: 1200 / 1042;
  object-fit: cover;
  border-radius: var(--radius);
  background: var(--surface);
}

.package__copy {
  padding: 18px 4px 4px;
}

.package__copy h3 {
  margin-block-end: 6px;
  font-size: 1.25rem;
  font-weight: 500;
  letter-spacing: -0.02em;
}

.package__copy p {
  color: var(--text-dim);
  font-size: 0.94rem;
  line-height: 1.65;
}

.package__copy .package__variant {
  margin-block-end: 8px;
  color: var(--text-mute);
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

:lang(ar) .package__copy .package__variant {
  letter-spacing: 0;
  text-transform: none;
}

@media (max-width: 960px) {
  .landing-packages__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
