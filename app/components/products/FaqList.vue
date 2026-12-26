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
      <SectionHeader
        :eyebrow="d.eyebrow || t('sections.faq')"
        :title="d.title"
        :description="d.description"
      />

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
  border-block-start: 1px solid var(--line-strong);
}

.faq__item {
  border-block-end: 1px solid var(--line-strong);
}

.faq__q {
  display: flex;
  min-height: 44px;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  width: 100%;
  padding-block: 20px;
  padding-inline: 0;
  border: 0;
  background: none;
  color: var(--text);
  font-size: 1rem;
  font-weight: 600;
  text-align: start;
  cursor: pointer;
}

.faq__q:hover {
  color: var(--primary-soft);
}

.faq__q:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 3px;
}

.faq__icon {
  position: relative;
  flex: 0 0 auto;
  width: 14px;
  height: 14px;
  margin-block-start: 5px;
}

.faq__icon::before,
.faq__icon::after {
  content: '';
  position: absolute;
  inset-block-start: 50%;
  inset-inline: 0;
  height: 1.5px;
  background: currentColor;
  transform: translateY(-50%);
  transition: transform var(--duration-base) ease, opacity var(--duration-base) ease;
}

.faq__icon::after {
  transform: translateY(-50%) rotate(90deg);
}

.faq__icon.is-open::after {
  opacity: 0;
  transform: translateY(-50%) rotate(0deg);
}

.faq__a {
  max-width: 72ch;
  padding-block-end: 22px;
  padding-inline: 0;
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
    inset-block-start: calc(var(--nav-h) + 32px);
    align-self: start;
  }
}
</style>
