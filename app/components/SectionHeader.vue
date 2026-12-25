<script setup lang="ts">
defineProps<{
  eyebrow?: string
  title?: string
  description?: string
}>()
</script>

<template>
  <header class="section-head">
    <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
    <h2 v-if="title" class="section-title">{{ title }}</h2>
    <p v-if="description" class="lede">{{ description }}</p>
  </header>
</template>
