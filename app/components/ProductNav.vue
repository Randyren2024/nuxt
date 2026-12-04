<script setup lang="ts">
const props = defineProps<{
  productName?: string | null
  model?: string | null
  anchors?: { id: string; label: string }[]
  quoteHref?: string
}>()

const { t } = useI18n()
const navAnchors = computed(() => props.anchors ?? [])
const logoUrl = computed(() => useRuntimeConfig().public.brandLogoUrl as string)
</script>

<template>
  <header class="nav">
    <div class="nav__inner">
      <NuxtLink to="/" class="brand" aria-label="Partdro home">
        <img class="brand__logo" :src="logoUrl" alt="Partdro" width="320" height="107">
      </NuxtLink>

      <span class="nav__sep" aria-hidden="true"></span>
      <span class="nav__product">{{ props.model || props.productName }}</span>

      <nav class="nav__links" aria-label="Section navigation">
        <a v-for="item in navAnchors" :key="item.id" :href="`#${item.id}`">{{ item.label }}</a>
      </nav>

      <div class="nav__actions">
        <LanguageSwitcher />
        <a :href="props.quoteHref || '#vf50p-quote'" class="btn btn--sm nav__cta">{{ t('nav.quoteCta') }}</a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto;
  z-index: 50;
  height: var(--nav-h);
  border-bottom: 1px solid var(--line);
  background: linear-gradient(180deg, rgba(6, 7, 8, 0.92), rgba(6, 7, 8, 0.62));
  backdrop-filter: blur(14px);
}

.nav__inner {
  display: flex;
  align-items: center;
  gap: 16px;
  height: 100%;
  max-width: var(--container);
  margin: 0 auto;
  padding: 0 var(--gutter);
}

.brand {
  display: flex;
  align-items: center;
}

.brand__logo {
  height: 32px;
  width: auto;
}

.nav__sep {
  width: 1px;
  height: 22px;
  background: var(--line-strong);
}

.nav__product {
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--text-dim);
  white-space: nowrap;
}

.nav__links {
  display: none;
  align-items: center;
  gap: 22px;
  margin-left: auto;
  font-size: 0.82rem;
  color: var(--text-dim);
}

.nav__links a:hover {
  color: var(--text);
}

.nav__actions {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: auto;
}

.nav__lang {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 40px;
  border: 1px solid var(--line-strong);
  border-radius: var(--pill);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--text-dim);
}

.nav__cta {
  height: 36px;
  padding: 0 16px;
  font-size: 0.78rem;
}

@media (min-width: 720px) {
  .nav__cta {
    height: 40px;
    padding: 0 20px;
    font-size: 0.82rem;
  }
}

@media (max-width: 430px) {
  .nav__product,
  .nav__sep {
    display: none;
  }
}

@media (min-width: 1040px) {
  .nav__links {
    display: flex;
    margin-left: 40px;
  }

  .nav__actions {
    margin-left: auto;
  }
}
</style>
