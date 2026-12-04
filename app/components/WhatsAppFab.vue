<script setup lang="ts">
const analytics = useAnalytics()

const waHref = computed(() => {
  const phone = '8616788684420'
  const text = 'Hi Partdro, I would like a quote.'
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
})

const hidden = ref(false)

function onScroll() {
  const doc = document.documentElement
  hidden.value = window.scrollY + window.innerHeight >= doc.scrollHeight - 80
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})
</script>

<template>
  <a
    class="wa-fab"
    :class="{ 'wa-fab--hidden': hidden }"
    :href="waHref"
    target="_blank"
    rel="noopener"
    aria-label="Chat with Partdro on WhatsApp"
    @click="analytics.whatsappChatInitiated()"
  >
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
      <path
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.97L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.25 1.05.4 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28z"
      />
    </svg>
    <span class="wa-fab__label">WhatsApp</span>
  </a>
</template>

<style scoped>
.wa-fab {
  position: fixed;
  right: 18px;
  bottom: 18px;
  z-index: 1500;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-radius: 999px;
  background: #25d366;
  color: #062b12;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.38);
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.wa-fab:hover {
  transform: translateY(-2px);
}

.wa-fab--hidden {
  opacity: 0;
  pointer-events: none;
  transform: translateY(8px);
}

.wa-fab svg {
  display: block;
  flex: none;
}

@media (max-width: 640px) {
  .wa-fab {
    right: 14px;
    bottom: 14px;
    padding: 12px;
  }

  .wa-fab__label {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wa-fab {
    transition: none;
  }

  .wa-fab:hover {
    transform: none;
  }
}
</style>