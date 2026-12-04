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
const items = computed<any[]>(() => (d.value.items ?? []).slice(0, 12))
const open = ref<number[]>([0])

function toggle(index: number) {
  open.value = open.value.includes(index)
    ? open.value.filter((i) => i !== index)
    : [...open.value, index]
}
</script>

<template>
  <section class="section section--alt faq">
    <div class="container faq__grid">
      <header class="section-head">
        <p class="eyebrow">{{ d.eyebrow || 'FAQ' }}</p>
        <h2 class="section-title">{{ d.title }}</h2>
      </header>

      <div class="faq__list">
        <div v-for="(item, i) in items" :key="item.question" class="faq__item">
          <button
            type="button"
            class="faq__q"
            :aria-expanded="open.includes(i)"
            :aria-controls="`faq-panel-${props.block.id}-${i}`"
            @click="toggle(i)"
          >
            <span>{{ item.question }}</span>
            <span class="faq__icon" :class="{ 'is-open': open.includes(i) }" aria-hidden="true"></span>
          </button>
          <div
            v-show="open.includes(i)"
            :id="`faq-panel-${props.block.id}-${i}`"
            class="faq__a"
          >
            <p>{{ item.answer }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq__grid {
  display: grid;
  gap: 32px;
}

.faq__list {
  border-top: 1px solid var(--line);
}

.faq__item {
  border-bottom: 1px solid var(--line);
}

.faq__q {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  width: 100%;
  padding: 20px 0;
  border: 0;
  background: none;
  color: var(--text);
  font-size: 1rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}

.faq__q:hover {
  color: var(--primary-soft);
}

.faq__icon {
  position: relative;
  flex: 0 0 auto;
  width: 14px;
  height: 14px;
  margin-top: 5px;
}

.faq__icon::before,
.faq__icon::after {
  content: '';
  position: absolute;
  inset: 50% 0 auto;
  height: 1.5px;
  background: currentColor;
  transform: translateY(-50%);
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.faq__icon::after {
  transform: translateY(-50%) rotate(90deg);
}

.faq__icon.is-open::after {
  opacity: 0;
  transform: translateY(-50%) rotate(0deg);
}

.faq__a {
  padding: 0 0 22px;
  max-width: 72ch;
  color: var(--text-dim);
  line-height: 1.75;
}

@media (min-width: 960px) {
  .faq__grid {
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
    gap: 64px;
  }

  .faq__grid .section-head {
    position: sticky;
    top: calc(var(--nav-h) + 32px);
    align-self: start;
  }
}
</style>
