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
  <label class="lang">
    <span class="visually-hidden">{{ t('nav.language') }}</span>
    <select :value="locale" :aria-label="t('nav.language')" @change="onChange">
      <option v-for="opt in options" :key="opt.code" :value="opt.code">
        {{ opt.short }}
      </option>
    </select>
  </label>
</template>

<style scoped>
.lang {
  display: inline-flex;
  position: relative;
}

.lang select {
  display: inline-flex;
  min-width: 56px;
  min-height: 40px;
  align-items: center;
  justify-content: center;
  padding-block: 8px;
  padding-inline: 12px 28px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-sm);
  background: var(--surface);
  color: var(--text);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  cursor: pointer;
  appearance: none;
  background-image: linear-gradient(45deg, transparent 50%, currentColor 50%),
    linear-gradient(135deg, currentColor 50%, transparent 50%);
  background-position: calc(100% - 14px) 50%, calc(100% - 10px) 50%;
  background-size: 4px 4px, 4px 4px;
  background-repeat: no-repeat;
  transition: color var(--duration-fast) ease, border-color var(--duration-fast) ease;
}

.lang select:hover,
.lang select:focus {
  border-color: var(--primary);
  color: var(--primary);
}

.lang option {
  background: var(--brand-white);
  color: var(--brand-ink);
  font-weight: 600;
}
</style>
