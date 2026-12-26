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
const { t } = useI18n()
const rows = computed<any[]>(() => (d.value.rows ?? []).slice(0, 40))
</script>

<template>
  <section class="section specs">
    <div class="container">
      <SectionHeader
        :eyebrow="d.eyebrow || t('sections.specifications')"
        :title="d.title"
        :description="d.description"
      />

      <div class="specs__table-wrap">
        <dl class="specs__table">
          <div v-for="row in rows" :key="row.key" class="specs__row">
            <dt class="specs__key">{{ row.key }}</dt>
            <dd class="specs__value">{{ row.value }}</dd>
          </div>
        </dl>
      </div>

      <p v-if="d.note" class="specs__note">{{ d.note }}</p>
    </div>
  </section>
</template>

<style scoped>
.specs__table-wrap {
  max-width: 100%;
  margin-block-start: 40px;
  overflow-x: auto;
  border-block-start: 1px solid var(--line-strong);
  background: var(--surface);
}

.specs__table {
  display: grid;
  margin: 0;
}

.specs__row {
  display: grid;
  gap: 4px;
  padding-block: 16px;
  padding-inline: 16px;
  border-block-end: 1px solid var(--line-strong);
  text-align: start;
}

.specs__key {
  color: var(--text-dim);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.specs__value {
  margin: 0;
  color: var(--text);
  font-size: 1rem;
  overflow-wrap: anywhere;
  text-align: start;
}

.specs__note {
  margin-block-start: 20px;
  color: var(--text-mute);
  font-size: 0.8rem;
}

@media (min-width: 760px) {
  .specs__row {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    gap: 24px;
    align-items: baseline;
    padding-block: 18px;
  }
}
</style>
