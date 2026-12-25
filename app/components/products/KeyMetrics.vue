<script setup lang="ts">
interface Block {
  id: string
  type: string
  data: Record<string, unknown>
  sort_order: number
  is_published: boolean
}
const props = defineProps<{ block: Block }>()
const metrics = computed(() => (props.block.data.metrics as any[] | undefined ?? []).slice(0, 4))
</script>

<template>
  <section v-if="metrics.length" class="stats theme-dark">
    <div class="container">
      <dl class="stats__row">
        <div v-for="m in metrics" :key="m.label" class="stats__item">
          <dt class="stats__label">{{ m.label }}</dt>
          <dd class="stats__value">
            {{ m.value }}<span v-if="m.unit" class="stats__unit">{{ m.unit }}</span>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.stats {
  position: relative;
  z-index: 3;
  margin-block-start: -1px;
  background: var(--bg-deep);
}

.stats__row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;
  border-block-start: 1px solid var(--line);
}

.stats__item {
  min-width: 0;
  padding-block: 26px 24px;
  border-block-end: 1px solid var(--line);
}

.stats__label {
  color: var(--text-mute);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.stats__value {
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin: 0;
  margin-block-start: 10px;
  font-family: Poppins, system-ui, sans-serif;
  font-size: clamp(1.75rem, 3vw, 2.4rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1;
  overflow-wrap: anywhere;
}

.stats__unit {
  color: var(--text-dim);
  font-size: 0.9rem;
  font-weight: 600;
}

@media (min-width: 720px) {
  .stats__row {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .stats__item {
    padding-block: 34px 32px;
    padding-inline: 28px;
    border-block-end: 0;
    border-inline-end: 1px solid var(--line);
  }

  .stats__item:first-child {
    padding-inline-start: 0;
  }

  .stats__item:last-child {
    padding-inline-end: 0;
    border-inline-end: 0;
  }
}
</style>
