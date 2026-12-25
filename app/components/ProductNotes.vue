<script setup lang="ts">
const props = defineProps<{
  notes?: string[]
  productName?: string | null
}>()

const { t } = useI18n()
const items = computed(() =>
  (props.notes ?? []).map((note) => {
    const text = String(note)
    const match = text.match(/^(\*{1,4}|\d+\.)\s+/)
    return match ? { mark: match[1], text: text.slice(match[0].length) } : { mark: '', text }
  })
)
</script>

<template>
  <section v-if="items.length" class="notes" :aria-label="t('notes.label')">
    <div class="container">
      <ol class="notes__list">
        <li v-for="(note, index) in items" :key="index">
          <span v-if="note.mark" class="notes__mark">{{ note.mark }}</span>
          {{ note.text }}
        </li>
      </ol>
      <p class="notes__meta">{{ props.productName || 'Drone World' }} · {{ t('notes.meta') }}</p>
    </div>
  </section>
</template>

<style scoped>
.notes {
  padding-block: 40px 48px;
  border-block-start: 1px solid var(--line);
  background: var(--bg-alt);
  color: var(--text);
}

.notes__list {
  display: grid;
  max-width: 82ch;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.notes__list li {
  position: relative;
  padding-inline-start: 34px;
  color: var(--text-mute);
  font-size: 0.76rem;
  line-height: 1.7;
}

.notes__mark {
  position: absolute;
  inset-block-start: 0;
  inset-inline-start: 0;
}

.notes__meta {
  margin-block-start: 24px;
  padding-block-start: 20px;
  border-block-start: 1px solid var(--line);
  color: var(--text-mute);
  font-size: 0.72rem;
}
</style>
