<script setup lang="ts">
import BrandLogo from './BrandLogo.vue'
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)
const menuId = 'header-mobile-menu'

function closeMenu(restoreFocus = false) {
  if (!menuOpen.value) return
  menuOpen.value = false
  if (restoreFocus) nextTick(() => menuButton.value?.focus())
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') closeMenu(true)
}

watch(() => route.fullPath, () => closeMenu())
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))

const productCategories = [
  { key: 'agricultural', label: t('products.category.agricultural') },
  { key: 'cargo', label: t('products.category.cargo') },
  { key: 'cleaning', label: t('products.category.cleaning') }
]
</script>

<template>
  <header class="header">
    <div class="container header__inner">
      <router-link :to="localePath('/')" class="header__logo">
        <BrandLogo variant="full" />
      </router-link>

      <nav class="header__nav" :class="{ 'header__nav--open': menuOpen }">
        <ul class="header__nav-list">
          <li>
            <NuxtLink :to="localePath('/')" class="header__nav-link">
              {{ t('nav.home') }}
            </NuxtLink>
          </li>
          <li class="header__dropdown">
            <NuxtLink :to="localePath('/products')" class="header__nav-link header__nav-link--has-children">
              {{ t('nav.products') }}
              <span class="header__nav-arrow" aria-hidden="true">▾</span>
            </NuxtLink>
            <ul class="header__dropdown-menu">
              <li>
                <NuxtLink :to="{ path: localePath('/products'), query: { category: 'all' } }" class="header__dropdown-link">
                  {{ t('products.all') }}
                </NuxtLink>
              </li>
              <li v-for="cat in productCategories" :key="cat.key">
                <NuxtLink :to="{ path: localePath('/products'), query: { category: cat.key } }" class="header__dropdown-link">
                  {{ cat.label }}
                </NuxtLink>
              </li>
            </ul>
          </li>
          <li>
            <NuxtLink :to="localePath('/cases')" class="header__nav-link">
              {{ t('nav.cases') }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink :to="localePath('/news')" class="header__nav-link">
              {{ t('nav.news') }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink :to="localePath('/about')" class="header__nav-link">
              {{ t('nav.about') }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink :to="localePath('/contact')" class="header__nav-link">
              {{ t('nav.contact') }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="header__actions">
        <LanguageSwitcher />
        <NuxtLink :to="localePath('/contact')" class="btn btn--sm header__cta">
          {{ t('nav.contact') }}
          <span class="btn__arrow">▸</span>
        </NuxtLink>
        <button
          ref="menuButton"
          class="header__menu-toggle"
          type="button"
          :aria-expanded="menuOpen"
          :aria-controls="menuId"
          :aria-label="menuOpen ? t('nav.closeMenu') : t('nav.openMenu')"
          @click="menuOpen = !menuOpen"
        >
          <span class="header__menu-icon" :class="{ 'header__menu-icon--open': menuOpen }" aria-hidden="true">
            <span></span><span></span><span></span>
          </span>
        </button>
      </div>
    </div>

    <div v-if="menuOpen" :id="menuId" class="header__mobile">
      <nav class="header__mobile-nav" :aria-label="t('nav.mobileNavigation')">
        <ul>
          <li>
            <NuxtLink :to="localePath('/')" class="header__mobile-link" @click="closeMenu()">
              {{ t('nav.home') }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink :to="localePath('/products')" class="header__mobile-link" @click="closeMenu()">
              {{ t('nav.products') }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink :to="localePath('/cases')" class="header__mobile-link" @click="closeMenu()">
              {{ t('nav.cases') }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink :to="localePath('/news')" class="header__mobile-link" @click="closeMenu()">
              {{ t('nav.news') }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink :to="localePath('/about')" class="header__mobile-link" @click="closeMenu()">
              {{ t('nav.about') }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink :to="localePath('/contact')" class="header__mobile-link btn btn--primary" @click="closeMenu()">
              {{ t('nav.contact') }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid var(--line);
  background: var(--bg);
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(24px, 3vw, 48px);
  width: 100%;
  max-width: var(--container);
  margin-inline: auto;
  padding-inline: var(--gutter);
  height: var(--nav-h);
}

.header__logo {
  display: flex;
  align-items: center;
  flex: none;
}

.header__logo img {
  height: 40px;
  width: auto;
}

.header__nav {
  display: flex;
  align-items: center;
  margin-inline-start: auto;
}

.header__nav-list {
  display: flex;
  align-items: center;
  gap: 28px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.header__nav-link {
  display: inline-flex;
  align-items: center;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-dim);
  text-decoration: none;
  white-space: nowrap;
}

.header__nav-link:hover {
  color: var(--text);
}

.header__nav-link--has-children {
  padding-right: 10px;
}

.header__nav-arrow {
  margin-inline-start: 4px;
  font-size: 0.6em;
}

.header__dropdown {
  position: relative;
}

.header__dropdown-menu {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 200px;
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow-lg);
  padding: 8px 0;
  list-style: none;
  margin: 0;
  z-index: 200;
}

.header__dropdown:hover .header__dropdown-menu {
  display: block;
}

.header__dropdown-link {
  display: block;
  padding: 8px 20px;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-dim);
  text-decoration: none;
  white-space: nowrap;
}

.header__dropdown-link:hover {
  color: var(--text);
  background: rgba(var(--primary-rgb), 0.06);
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header__cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.btn__arrow {
  font-size: 0.6em;
}

.header__menu-toggle {
  display: none;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  color: var(--text);
}

.header__menu-icon {
  position: relative;
  display: block;
  width: 20px;
  height: 14px;
}

.header__menu-icon span {
  position: absolute;
  inset-inline-start: 0;
  width: 100%;
  height: 2px;
  background: currentColor;
  border-radius: 1px;
  transition: transform 0.2s ease, top 0.2s ease;
}

.header__menu-icon span:first-child { top: 0; }
.header__menu-icon span:nth-child(2) { top: 6px; }
.header__menu-icon span:last-child { top: 12px; }

.header__menu-icon--open span:first-child {
  top: 6px;
  transform: rotate(45deg);
}
.header__menu-icon--open span:nth-child(2) {
  opacity: 0;
}
.header__menu-icon--open span:last-child {
  top: 6px;
  transform: rotate(-45deg);
}

.header__mobile {
  max-height: calc(100svh - var(--nav-h));
  overflow-y: auto;
  border-top: 1px solid var(--line);
  background: var(--bg);
}

.header__mobile-nav {
  max-width: var(--container);
  margin-inline: auto;
  padding: 24px var(--gutter) 32px;
}

.header__mobile-link {
  display: block;
  min-height: 52px;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid var(--line);
  color: var(--text);
  font-size: 0.94rem;
  font-weight: 500;
  text-decoration: none;
}

@media (min-width: 1080px) {
  .header__menu-toggle,
  .header__mobile {
    display: none;
  }
  .header__nav {
    display: flex;
  }
}

@media (max-width: 1079px) {
  .header__nav,
  .header__cta {
    display: none;
  }
  .header__menu-toggle {
    display: inline-grid;
  }
}
</style>