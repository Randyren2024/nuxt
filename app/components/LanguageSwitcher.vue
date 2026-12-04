<script setup lang="ts">
const { locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const router = useRouter()

const options = computed(() =>
  (locales.value as Array<{ code: string; name?: string }>).map((l) => ({
    code: l.code,
    label: (l.name || l.code).trim(),
    short: l.code.toUpperCase()
  }))
)

function onChange(event: Event) {
  const code = (event.target as HTMLSelectElement).value
  if (code && code !== locale.value) {
    router.push(switchLocalePath(code))
  }
}
</script>

<template>
  <select class="lang" :value="locale" aria-label="Language" @change="onChange">
    <option v-for="opt in options" :key="opt.code" :value="opt.code">{{ opt.short }}</option>
  </select>
</template>

<style scoped>
.lang {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  min-width: 52px;
  padding: 0 10px;
  border: 1px solid var(--line-strong);
  border-radius: var(--pill);
  background: transparent;
  color: var(--text-dim);
  font: inherit;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  cursor: pointer;
  color-scheme: dark;
  transition: color 0.18s ease, border-color 0.18s ease;
}

.lang option {
  background-color: var(--bg-alt);
  color: var(--text);
  font-weight: 600;
}

.lang:hover,
.lang:focus {
  color: var(--text);
  border-color: var(--primary);
  outline: none;
}
</style>