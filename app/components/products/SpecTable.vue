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
const rows = computed<any[]>(() => (d.value.rows ?? []).slice(0, 40))
</script>

<template>
  <section class="section specs">
    <div class="container">
      <header class="section-head">
        <p class="eyebrow">{{ d.eyebrow || 'Specifications' }}</p>
        <h2 class="section-title">{{ d.title }}</h2>
        <p v-if="d.description" class="lede">{{ d.description }}</p>
      </header>

      <dl class="specs__table">
        <div v-for="row in rows" :key="row.key" class="specs__row">
          <dt class="specs__key">{{ row.key }}</dt>
          <dd class="specs__value">{{ row.value }}</dd>
        </div>
      </dl>

      <p v-if="d.note" class="specs__note">{{ d.note }}</p>
    </div>
  </section>
</template>

<style scoped>
.specs__table {
  display: grid;
  margin: 40px 0 0;
  border-top: 1px solid var(--line);
}

.specs__row {
  display: grid;
  gap: 4px;
  padding: 16px 0;
  border-bottom: 1px solid var(--line);
}

.specs__key {
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-mute);
}

.specs__value {
  margin: 0;
  font-size: 1rem;
  color: var(--text);
}

.specs__note {
  margin-top: 20px;
  font-size: 0.8rem;
  color: var(--text-mute);
}

@media (min-width: 760px) {
  .specs__row {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    gap: 24px;
    align-items: baseline;
    padding: 18px 0;
  }

  .specs__value {
    text-align: right;
  }
}
</style>
