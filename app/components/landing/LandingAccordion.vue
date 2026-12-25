<script setup lang="ts">
interface Block {
  id: string
  type: string
  data: Record<string, unknown>
  sort_order: number
  is_published: boolean
}
interface AccordionItem {
  title: string
  text?: string
}

const props = defineProps<{ block: Block }>()
const d = computed(() => props.block.data as Record<string, any>)
const items = computed<AccordionItem[]>(() =>
  (Array.isArray(d.value.items) ? d.value.items : []).filter((i: AccordionItem) => i && i.title)
)
const activeIndex = ref<number>(d.value.open_first === false ? -1 : 0)
const uid = computed(() => String(props.block.id || 'accordion'))

function toggle(i: number) {
  activeIndex.value = activeIndex.value === i ? -1 : i
}
</script>

<template>
  <section v-if="items.length" class="landing-accordion">
    <div class="container landing-accordion__inner">
      <div v-if="d.image_url" class="landing-accordion__visual">
        <img :src="d.image_url" :alt="d.image_alt || ''" loading="lazy">
      </div>

      <div class="landing-accordion__list">
        <div v-for="(item, i) in items" :key="i" class="landing-accordion__item">
          <h3 class="landing-accordion__heading">
            <button
              :id="`accordion-${uid}-btn-${i}`"
              type="button"
              :aria-expanded="activeIndex === i"
              :aria-controls="`accordion-${uid}-panel-${i}`"
              @click="toggle(i)"
            >
              <span>{{ item.title }}</span>
              <span class="landing-accordion__icon" aria-hidden="true">{{ activeIndex === i ? '−' : '+' }}</span>
            </button>
          </h3>
          <div
            v-if="item.text"
            v-show="activeIndex === i"
            :id="`accordion-${uid}-panel-${i}`"
            class="landing-accordion__detail"
            role="region"
            :aria-labelledby="`accordion-${uid}-btn-${i}`"
          >
            <p>{{ item.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.landing-accordion {
  padding-block: clamp(56px, 6.5vw, 100px) 0;
}

.landing-accordion__inner {
  display: grid;
  grid-template-columns: minmax(0, 1.36fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(36px, 5vw, 64px);
}

.landing-accordion__visual {
  position: relative;
  aspect-ratio: 726 / 541;
  overflow: hidden;
  border-radius: var(--radius);
  background: #090909;
}

.landing-accordion__visual img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.landing-accordion__item {
  border-bottom: 1px solid var(--line-strong);
}

.landing-accordion__heading {
  margin: 0;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
}

.landing-accordion__item button {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  width: 100%;
  padding: 24px 0;
  border: 0;
  background: none;
  color: var(--text);
  font-family: inherit;
  font-size: clamp(1rem, 1.3vw, 1.1rem);
  font-weight: 500;
  line-height: 1.45;
  text-align: start;
  cursor: pointer;
}

.landing-accordion__item button:hover {
  color: var(--primary-soft);
}

.landing-accordion__icon {
  flex: none;
  color: var(--text-dim);
  font-size: 1.15rem;
  font-weight: 400;
  line-height: 1.35;
}

.landing-accordion__detail {
  padding-block-end: 24px;
  padding-inline-end: 40px;
}

.landing-accordion__detail p {
  color: var(--text-dim);
  font-size: 0.9rem;
  line-height: 1.7;
}

@media (max-width: 1100px) {
  .landing-accordion__inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 36px;
  }
}
</style>
