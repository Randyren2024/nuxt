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
const paragraphs = computed<string[]>(() =>
  (Array.isArray(d.value.paragraphs) ? d.value.paragraphs : []).filter((p: unknown) => Boolean(p))
)
const showcase = computed(() => (d.value.showcase && typeof d.value.showcase === 'object' ? d.value.showcase : null))
</script>

<template>
  <section class="landing-intro">
    <div class="container">
      <div v-if="paragraphs.length" class="landing-intro__copy">
        <p v-for="(p, i) in paragraphs" :key="i">{{ p }}</p>
      </div>

      <div v-if="showcase" class="landing-intro__showcase">
        <h2 v-if="showcase.heading" class="landing-intro__heading">{{ showcase.heading }}</h2>
        <img
          v-if="showcase.image_url"
          class="landing-intro__image"
          :src="showcase.image_url"
          :alt="showcase.image_alt || showcase.heading || ''"
          loading="lazy"
        >
        <p v-if="showcase.caption" class="landing-intro__caption">{{ showcase.caption }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.landing-intro {
  padding-block: clamp(56px, 6.5vw, 96px) 0;
}

.landing-intro__copy {
  display: grid;
  gap: 20px;
  max-width: 900px;
  margin-inline: auto;
  color: var(--text-dim);
  font-size: clamp(0.96rem, 1.25vw, 1.06rem);
  line-height: 1.8;
  text-align: center;
}

.landing-intro__showcase {
  margin-block-start: clamp(40px, 4.5vw, 60px);
  text-align: center;
}

.landing-intro__heading {
  font-size: clamp(1.4rem, 2.4vw, 2.1rem);
  font-weight: 500;
  letter-spacing: -0.02em;
}

.landing-intro__image {
  width: 100%;
  margin-block-start: 28px;
  border-radius: var(--radius);
  background: var(--surface);
}

.landing-intro__caption {
  max-width: 900px;
  margin: 18px auto 0;
  color: var(--text-dim);
  font-size: 0.95rem;
  line-height: 1.75;
}
</style>
