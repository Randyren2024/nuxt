<script setup lang="ts">
useHead(useLocaleSeoHead())
const { t } = useI18n()
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <a class="skip-link" href="#main-content">{{ t('common.skipToContent') }}</a>
    <NuxtPage />
    <SiteFooter />
    <WhatsAppFab />
  </div>
</template>
