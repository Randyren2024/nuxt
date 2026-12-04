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
  <section class="rich-text" style="padding:3rem 1rem;">
    <div class="container" style="maxWidth:900px;margin:0 auto;">
      <h2 v-if="props.block.data.title" style="fontSize:1.75rem;fontWeight:700;marginBottom:1rem;">{{ props.block.data.title }}</h2>
      <div v-html="props.block.data.html || ''" style="lineHeight:1.7;color:#333;"></div>
    </div>
  </section>
</template>
