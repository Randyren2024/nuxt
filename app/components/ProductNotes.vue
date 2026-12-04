<script setup lang="ts">
const props = defineProps<{
  notes?: string[]
  productName?: string | null
}>()

const items = computed(() =>
  (props.notes ?? []).map((note) => {
    const text = String(note)
    const m = text.match(/^(\*{1,3}|\d+\.)\s+/)
    return m ? { mark: m[1], text: text.slice(m[0].length) } : { mark: '', text }
  })
)
const logoUrl = computed(() => useRuntimeConfig().public.brandLogoUrl as string)
const analytics = useAnalytics()
const { t } = useI18n()
</script>

<template>
  <footer class="notes">
    <div class="container">
      <ol v-if="items.length" class="notes__list">
        <li v-for="(note, i) in items" :key="i">
          <span v-if="note.mark" class="notes__mark">{{ note.mark }}</span>
          {{ note.text }}
        </li>
      </ol>

      <div class="notes__bar">
        <div class="notes__brand">
          <img class="notes__logo" :src="logoUrl" alt="Partdro" width="320" height="107">
        </div>
        <p class="notes__meta">
          {{ props.productName || 'Partdro' }} · {{ t('notes.meta') }}
        </p>
        <a class="notes__mail" href="mailto:info@droneworld.tech" @click="analytics.emailClick()">info@droneworld.tech</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.notes {
  padding: 64px 0 72px;
  border-top: 1px solid var(--line);
  background: var(--bg-deep);
}

.notes__list {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
  max-width: 78ch;
}

.notes__list li {
  position: relative;
  padding-left: 34px;
  font-size: 0.78rem;
  line-height: 1.65;
  color: var(--text-mute);
}

.notes__mark {
  position: absolute;
  left: 0;
  top: 0;
  color: var(--text-mute);
}

.notes__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 28px;
  margin-top: 44px;
  padding-top: 26px;
  border-top: 1px solid var(--line);
}

.notes__brand {
  display: flex;
  align-items: center;
}

.notes__logo {
  height: 26px;
  width: auto;
}

.notes__meta {
  font-size: 0.76rem;
  color: var(--text-mute);
}

.notes__mail {
  margin-left: auto;
  font-size: 0.78rem;
  color: var(--text-dim);
  border-bottom: 1px solid var(--line-strong);
}

.notes__mail:hover {
  color: var(--primary-soft);
}
</style>
