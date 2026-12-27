<script setup lang="ts">
import BrandLogo from './BrandLogo.vue'

const props = withDefaults(
  defineProps<{
    anchors?: Array<{ id: string; label: string }>
    quoteHref?: string
    productLabel?: string
    showCatalogLink?: boolean
  }>(),
  {
    anchors: () => [],
    quoteHref: '',
    productLabel: '',
    showCatalogLink: false
  }
)

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const menuOpen = ref(false)
const dropdownOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)
const dropdownButton = ref<HTMLButtonElement | null>(null)
const menuId = 'header-mobile-menu'
const dropdownId = 'header-products-dropdown'

const defaultQuoteHref = computed(() => props.quoteHref || `${localePath('/')}#home-quote`)

function closeMenu(restoreFocus = false) {
  if (!menuOpen.value) return
  menuOpen.value = false
  if (restoreFocus) nextTick(() => menuButton.value?.focus())
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    if (dropdownOpen.value) {
      dropdownOpen.value = false
      dropdownButton.value?.focus()
      return
    }
    closeMenu(true)
  }
}

function onDocumentClick(event: MouseEvent) {
  if (!dropdownOpen.value) return
  const target = event.target as Element | null
  if (target && !target.closest('.header__dropdown')) dropdownOpen.value = false
}

function isActive(path: string) {
  const target = localePath(path)
  if (path === '/') return route.path === target
  return route.path === target || route.path.startsWith(`${target}/`)
}

watch(
  () => route.fullPath,
  () => {
    closeMenu()
    dropdownOpen.value = false
  }
)
onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  document.addEventListener('click', onDocumentClick)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.removeEventListener('click', onDocumentClick)
})

const productCategories = computed(() => [
  { key: 'agricultural', label: t('products.category.agricultural') },
  { key: 'cargo', label: t('products.category.cargo') },
  { key: 'cleaning', label: t('products.category.cleaning') }
])
</script>

<template>
  <header class="header">
    <div class="container header__inner">
      <NuxtLink :to="localePath('/')" class="header__logo" :aria-label="t('brand.home')">
        <BrandLogo variant="full" />
      </NuxtLink>

      <nav class="header__nav" :aria-label="t('nav.primary')">
        <ul class="header__nav-list">
          <li>
            <NuxtLink
              :to="localePath('/')"
              class="header__nav-link"
              :class="{ 'header__nav-link--active': isActive('/') }"
            >
              {{ t('nav.home') }}
            </NuxtLink>
          </li>
          <li
            class="header__dropdown"
            @mouseenter="dropdownOpen = true"
            @mouseleave="dropdownOpen = false"
          >
            <button
              ref="dropdownButton"
              type="button"
              class="header__nav-link header__nav-link--has-children"
              :class="{ 'header__nav-link--active': isActive('/products') }"
              aria-haspopup="true"
              :aria-expanded="dropdownOpen"
              :aria-controls="dropdownId"
              @click="dropdownOpen = !dropdownOpen"
            >
              {{ t('nav.products') }}
              <span class="header__nav-arrow" aria-hidden="true">▾</span>
            </button>
            <ul
              v-show="dropdownOpen"
              :id="dropdownId"
              class="header__dropdown-menu"
            >
              <li>
                <NuxtLink
                  :to="{ path: localePath('/products'), query: { category: 'all' } }"
                  class="header__dropdown-link"
                  @click="dropdownOpen = false"
                >
                  {{ t('products.all') }}
                </NuxtLink>
              </li>
              <li v-for="cat in productCategories" :key="cat.key">
                <NuxtLink
                  :to="{ path: localePath('/products'), query: { category: cat.key } }"
                  class="header__dropdown-link"
                  @click="dropdownOpen = false"
                >
                  {{ cat.label }}
                </NuxtLink>
              </li>
            </ul>
          </li>
          <li v-for="anchor in props.anchors" :key="anchor.id">
            <a class="header__nav-link" :href="`#${anchor.id}`">{{ anchor.label }}</a>
          </li>
          <li>
            <NuxtLink :to="localePath('/cases')" class="header__nav-link" @click="dropdownOpen = false">
              {{ t('nav.cases') }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink :to="localePath('/documents')" class="header__nav-link" @click="dropdownOpen = false">
              {{ t('nav.documents') }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink :to="localePath('/news')" class="header__nav-link" @click="dropdownOpen = false">
              {{ t('nav.news') }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink :to="localePath('/about')" class="header__nav-link" @click="dropdownOpen = false">
              {{ t('nav.about') }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink :to="localePath('/contact')" class="header__nav-link" @click="dropdownOpen = false">
              {{ t('nav.contact') }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="header__actions">
        <LanguageSwitcher />
        <a :href="defaultQuoteHref" class="btn btn--sm header__cta">
          {{ t('nav.quoteCta') }}
        </a>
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
              {{ t('products.all') }}
            </NuxtLink>
          </li>
          <li v-for="cat in productCategories" :key="cat.key">
            <NuxtLink
              :to="{ path: localePath('/products'), query: { category: cat.key } }"
              class="header__mobile-link header__mobile-link--sub"
              @click="closeMenu()"
            >
              {{ cat.label }}
            </NuxtLink>
          </li>
          <li v-for="anchor in props.anchors" :key="anchor.id">
            <a class="header__mobile-link" :href="`#${anchor.id}`" @click="closeMenu()">
              {{ anchor.label }}
            </a>
          </li>
          <li>
            <NuxtLink :to="localePath('/cases')" class="header__mobile-link" @click="closeMenu()">
              {{ t('nav.cases') }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink :to="localePath('/documents')" class="header__mobile-link" @click="closeMenu()">
              {{ t('nav.documents') }}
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
            <NuxtLink :to="localePath('/contact')" class="header__mobile-link" @click="closeMenu()">
              {{ t('nav.contact') }}
            </NuxtLink>
          </li>
          <li>
            <a class="header__mobile-link btn" :href="defaultQuoteHref" @click="closeMenu()">
              {{ t('nav.quoteCta') }}
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  /* The header stays light even when rendered inside a .theme-dark product
     page, so reset the inherited theme tokens on the header itself. */
  --bg: #ffffff;
  --bg-alt: #f2f4f7;
  --surface: #ffffff;
  --surface-raised: #ffffff;
  --text: #0d0d0d;
  --text-dim: rgba(13, 13, 13, 0.68);
  --text-mute: rgba(13, 13, 13, 0.52);
  --primary-soft: #1474ad;
  --line: rgba(13, 13, 13, 0.1);
  --line-strong: rgba(13, 13, 13, 0.18);
  --shadow-lg: 0 24px 64px rgba(13, 13, 13, 0.16);
  color-scheme: light;
  color: var(--text);
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.92);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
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
  background: transparent;
  border: 0;
  padding: 0;
  cursor: pointer;
  font: inherit;
}

.header__nav-link:hover,
.header__nav-link--active {
  color: var(--text);
}

.header__nav-link--active {
  font-weight: 600;
}

.header__nav-link--has-children {
  padding-inline-end: 10px;
}

.header__nav-arrow {
  margin-inline-start: 4px;
  font-size: 0.6em;
}

.header__dropdown {
  position: relative;
}

.header__dropdown-menu {
  position: absolute;
  top: calc(100% + 8px);
  inset-inline-start: 0;
  min-width: 200px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow-lg);
  padding: 8px 0;
  list-style: none;
  margin: 0;
  z-index: 200;
}

/* Invisible bridge keeps the hover dropdown open while the pointer crosses
   the 8px gap between the trigger and the menu. */
.header__dropdown-menu::before {
  content: '';
  position: absolute;
  inset-inline: 0;
  top: -8px;
  height: 8px;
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
  background: rgba(var(--primary-rgb), 0.08);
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

.header__mobile-nav ul {
  list-style: none;
  margin: 0;
  padding: 0;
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

.header__mobile-link--sub {
  padding-inline-start: 16px;
  color: var(--text-dim);
  font-size: 0.88rem;
}

.header__mobile-link.btn {
  margin-block-start: 16px;
  border-bottom: 0;
  text-align: center;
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
  .header__nav {
    display: none;
  }
  .header__menu-toggle {
    display: inline-grid;
    min-width: 44px;
    min-height: 44px;
    place-items: center;
  }
}

@media (min-width: 640px) and (max-width: 1079px) {
  .header__cta {
    display: inline-flex;
  }
}

@media (max-width: 639px) {
  .header__cta {
    display: none;
  }
}
</style>
