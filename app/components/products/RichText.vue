<script setup lang="ts">
interface Block {
  id: string
  type: string
  data: Record<string, unknown>
  sort_order: number
  is_published: boolean
}
const props = defineProps<{ block: Block }>()
</script>

<template>
  <section class="section rich-text">
    <div class="container rich-text__container">
      <h2 v-if="props.block.data.title" class="rich-text__title">{{ props.block.data.title }}</h2>
      <div class="rich-text__body" v-html="props.block.data.html || ''"></div>
    </div>
  </section>
</template>

<style scoped>
.rich-text__container {
  max-width: 56rem;
}

.rich-text__title {
  margin-block-end: 24px;
  font-size: clamp(1.75rem, 3vw, 2.5rem);
}

.rich-text__body {
  color: var(--text-dim);
  font-size: 1rem;
  line-height: 1.8;
  overflow-wrap: anywhere;
}

.rich-text__body :deep(p) {
  margin-block: 0;
}

.rich-text__body :deep(p + p) {
  margin-block-start: 1em;
}

.rich-text__body :deep(h2),
.rich-text__body :deep(h3),
.rich-text__body :deep(h4) {
  margin-block: 1.6em 0.6em;
  color: var(--text);
}

.rich-text__body :deep(h2) {
  font-size: 1.65rem;
}

.rich-text__body :deep(h3) {
  font-size: 1.3rem;
}

.rich-text__body :deep(h4) {
  font-size: 1.1rem;
}

.rich-text__body :deep(a) {
  color: var(--primary);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
}

.rich-text__body :deep(ul),
.rich-text__body :deep(ol) {
  margin-block: 1.2em;
  padding-block: 0;
  padding-inline-start: 1.5rem;
  padding-inline-end: 0;
}

.rich-text__body :deep(li + li) {
  margin-block-start: 0.4em;
}

.rich-text__body :deep(table) {
  display: block;
  width: 100%;
  max-width: 100%;
  margin-block: 1.5em;
  overflow-x: auto;
  border-collapse: collapse;
  background: var(--surface);
}

.rich-text__body :deep(th),
.rich-text__body :deep(td) {
  min-width: 120px;
  padding-block: 12px;
  padding-inline: 14px;
  border-block-end: 1px solid var(--line-strong);
  text-align: start;
  vertical-align: top;
}

.rich-text__body :deep(th) {
  color: var(--text);
  font-weight: 600;
}

.rich-text__body :deep(img) {
  height: auto;
  margin-block: 1.5em;
  object-fit: contain;
  border-radius: var(--radius);
}
</style>
