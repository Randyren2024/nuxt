<script setup lang="ts">
interface Block {
  id: string
  type: string
  data: Record<string, unknown>
  sort_order: number
  is_published: boolean
}
const props = defineProps<{ block: Block }>()
const d = computed(() => props.block.data as Record<string, any>)
const items = computed<any[]>(() => (d.value.items ?? []).slice(0, 12))
</script>

<template>
  <section class="section section--alt payloads">
    <div class="container">
      <header class="section-head">
        <p class="eyebrow">{{ d.eyebrow || 'Payload ecosystem' }}</p>
        <h2 class="section-title">{{ d.title }}</h2>
        <p v-if="d.description" class="lede">{{ d.description }}</p>
      </header>

      <ul class="payloads__grid">
        <li v-for="item in items" :key="item.code" class="payload">
          <span v-if="item.code" class="payload__code">{{ item.code }}</span>
          <h3 class="payload__name">{{ item.name }}</h3>
          <p v-if="item.desc" class="payload__desc">{{ item.desc }}</p>
        </li>
      </ul>

      <p v-if="d.note" class="payloads__note">{{ d.note }}</p>
    </div>
  </section>
</template>

<style scoped>
.payloads__grid {
  display: grid;
  gap: 1px;
  margin: 44px 0 0;
  padding: 0;
  list-style: none;
  background: var(--line);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
}

.payload {
  padding: 24px 22px 26px;
  background: var(--bg-alt);
}

.payload__code {
  display: inline-block;
  padding: 4px 10px;
  border: 1px solid var(--line-strong);
  border-radius: var(--pill);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--primary-soft);
  background: rgba(255, 106, 26, 0.07);
}

.payload__name {
  margin-top: 12px;
  font-size: 1.08rem;
}

.payload__desc {
  margin-top: 8px;
  color: var(--text-dim);
  font-size: 0.92rem;
  line-height: 1.65;
}

.payloads__note {
  margin-top: 22px;
  font-size: 0.82rem;
  color: var(--text-mute);
  line-height: 1.65;
}

@media (min-width: 720px) {
  .payloads__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1080px) {
  .payloads__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
