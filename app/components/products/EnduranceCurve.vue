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
const points = computed<any[]>(() => (d.value.points ?? []).slice(0, 6))

const hours = (value: unknown) => {
  const n = parseFloat(String(value ?? '').replace(',', '.'))
  return Number.isFinite(n) ? n : 0
}
const max = computed(() => Math.max(...points.value.map((p) => hours(p.value)), 1))
const width = (p: any) => `${Math.max((hours(p.value) / max.value) * 100, 8)}%`
</script>

<template>
  <section class="section endurance">
    <div class="container endurance__grid">
      <header class="section-head">
        <p class="eyebrow">{{ d.eyebrow || 'Endurance' }}</p>
        <h2 class="section-title">{{ d.title }}</h2>
        <p v-if="d.description" class="lede">{{ d.description }}</p>
      </header>

      <div class="endurance__body">
        <p v-if="d.caption" class="endurance__caption">{{ d.caption }}</p>

        <ul class="bars">
          <li v-for="p in points" :key="p.label" class="bar">
            <div class="bar__row">
              <span class="bar__value">{{ p.value }}</span>
              <span class="bar__label">{{ p.label }}</span>
            </div>
            <div class="bar__track">
              <span class="bar__fill" :style="{ width: width(p) }"></span>
            </div>
          </li>
        </ul>

        <div v-if="d.callout" class="callout" :class="{ 'callout--media': d.callout.image }">
          <img v-if="d.callout.image" class="callout__img" :src="d.callout.image" :alt="d.callout.title" loading="lazy">
          <div class="callout__body">
            <h3 class="callout__title">{{ d.callout.title }}</h3>
            <p class="callout__desc">{{ d.callout.description }}</p>
          </div>
        </div>

        <p v-if="d.note" class="endurance__note">{{ d.note }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.endurance__grid {
  display: grid;
  gap: 32px;
}

.endurance__body {
  display: grid;
  gap: 24px;
}

.endurance__caption {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--text-mute);
}

.bars {
  display: grid;
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.bar__row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 10px;
}

.bar__value {
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1;
}

.bar__label {
  font-size: 0.85rem;
  color: var(--text-mute);
  letter-spacing: 0.06em;
}

.bar__track {
  height: 8px;
  border-radius: var(--pill);
  background: rgba(255, 255, 255, 0.07);
  overflow: hidden;
}

.bar__fill {
  display: block;
  height: 100%;
  border-radius: var(--pill);
  background: linear-gradient(90deg, var(--primary), #ffb066);
}

.callout {
  padding: 24px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--bg-alt);
}

.callout--media {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 18px;
  padding: 0;
  overflow: hidden;
}

.callout__img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}

.callout__body {
  padding: 22px 24px 26px;
}

.callout__title {
  font-size: 1.1rem;
}

.callout__desc {
  margin-top: 8px;
  color: var(--text-dim);
  line-height: 1.7;
}

.endurance__note {
  font-size: 0.8rem;
  line-height: 1.65;
  color: var(--text-mute);
}

@media (min-width: 960px) {
  .endurance__grid {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    gap: 64px;
    align-items: start;
  }

  .callout--media {
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    align-items: stretch;
  }
}
</style>
