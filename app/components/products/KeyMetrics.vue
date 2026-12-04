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
  <section v-if="metrics.length" class="stats">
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
  margin-top: -1px;
  background: var(--bg);
}

.stats__row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  margin: 0;
  border-top: 1px solid var(--line);
}

.stats__item {
  padding: 26px 0 24px;
  border-bottom: 1px solid var(--line);
}

.stats__label {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--text-mute);
}

.stats__value {
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin: 10px 0 0;
  font-size: clamp(1.75rem, 3vw, 2.4rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1;
}

.stats__unit {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-dim);
}

@media (min-width: 720px) {
  .stats__row {
    grid-template-columns: repeat(4, 1fr);
  }

  .stats__item {
    padding: 34px 28px 32px;
    border-bottom: 0;
    border-right: 1px solid var(--line);
  }

  .stats__item:first-child {
    padding-left: 0;
  }

  .stats__item:last-child {
    border-right: 0;
  }
}
</style>
