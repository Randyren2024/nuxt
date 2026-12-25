<script setup lang="ts">
const { t, locale, locales } = useI18n()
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
  <select class="lang" :value="locale" :aria-label="t('nav.language')" @change="onChange">
    <option v-for="opt in options" :key="opt.code" :value="opt.code" :aria-label="opt.label">{{ opt.short }}</option>
  </select>
</template>

<style scoped>
.lang {
  display: inline-flex;
  min-width: 54px;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  padding-block: 8px;
  padding-inline: 10px;
  border: 1px solid var(--line-strong);
  border-radius: var(--pill);
  background: var(--brand-white);
  color: var(--brand-graphite);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color-scheme: light;
  cursor: pointer;
  transition: color var(--duration-fast) ease, border-color var(--duration-fast) ease;
}

.lang option {
  background: var(--brand-white);
  color: var(--brand-ink);
  font-weight: 600;
}

.lang:hover,
.lang:focus {
  border-color: var(--primary);
  color: var(--primary);
}
</style>
