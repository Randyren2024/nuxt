<script setup lang="ts">
const analytics = useAnalytics()
const { t } = useI18n()

const waHref = computed(() => {
  const phone = '8616788684420'
  const text = t('whatsapp.message')
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
})

const hidden = ref(false)
let quoteObserver: IntersectionObserver | undefined

function onScroll() {
  const doc = document.documentElement
  const nearPageEnd = window.scrollY + window.innerHeight >= doc.scrollHeight - 80
  const quoteVisible = document.querySelector('.quote')?.getAttribute('data-wa-visible') === 'true'
  hidden.value = nearPageEnd || quoteVisible
}

onMounted(() => {
  onScroll()
  const quoteSection = document.querySelector('.quote')
  if (quoteSection && 'IntersectionObserver' in window) {
    quoteObserver = new IntersectionObserver(([entry]) => {
      quoteSection.setAttribute('data-wa-visible', String(entry.isIntersecting))
      onScroll()
    }, { threshold: 0.12 })
    quoteObserver.observe(quoteSection)
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})

onBeforeUnmount(() => {
  quoteObserver?.disconnect()
  document.querySelector('.quote')?.removeAttribute('data-wa-visible')
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})
</script>

<template>
  <a
    class="wa-fab"
    :class="{ 'wa-fab--hidden': hidden }"
    :aria-hidden="hidden ? 'true' : undefined"
    :tabindex="hidden ? -1 : 0"
    :href="waHref"
    target="_blank"
    rel="noopener"
    :aria-label="t('whatsapp.aria')"
    @click="analytics.whatsappChatInitiated()"
  >
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
      <path
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.97L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.25 1.05.4 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28z"
      />
    </svg>
    <span class="wa-fab__label">{{ t('whatsapp.label') }}</span>
  </a>
</template>

<style scoped>
.wa-fab {
  position: fixed;
  z-index: 1500;
  inset-inline-start: auto;
  inset-inline-end: max(18px, env(safe-area-inset-right));
  inset-block-end: max(18px, env(safe-area-inset-bottom));
  display: inline-flex;
  min-width: 48px;
  min-height: 48px;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding-block: 12px;
  padding-inline: 16px;
  border-radius: var(--pill);
  background: #25d366;
  color: #062b12;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.28);
  font-size: 0.78rem;
  font-weight: 600;
  transition: transform var(--duration-base) var(--ease-out), opacity var(--duration-fast) ease, visibility var(--duration-fast) ease;
}

.wa-fab:hover {
  transform: translateY(-2px);
}

.wa-fab--hidden {
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
  transform: translateY(8px);
}

.wa-fab svg {
  display: block;
  flex: none;
}

@media (max-width: 640px) {
  .wa-fab {
    inset-inline-end: max(14px, env(safe-area-inset-right));
    inset-block-end: max(14px, env(safe-area-inset-bottom));
    padding-inline: 12px;
  }

  .wa-fab__label {
    display: none;
  }
}

[dir='rtl'] .wa-fab {
  inset-inline-end: max(18px, env(safe-area-inset-left));
}

@media (max-width: 640px) {
  [dir='rtl'] .wa-fab {
    inset-inline-end: max(14px, env(safe-area-inset-left));
  }
}

@media (prefers-reduced-motion: reduce) {
  .wa-fab:hover {
    transform: none;
  }
}
</style>
