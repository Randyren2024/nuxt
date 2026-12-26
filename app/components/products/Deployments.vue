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
const items = computed<any[]>(() => (d.value.items ?? []).slice(0, 6))
</script>

<template>
  <section class="section deployments">
    <div class="container">
      <SectionHeader
        :eyebrow="d.eyebrow || t('sections.deployments')"
        :title="d.title"
        :description="d.description"
      />

      <ol class="deployments__grid">
        <li v-for="(item, i) in items" :key="item.title" class="project">
          <div class="project__head">
            <span v-if="item.tag" class="project__tag">{{ item.tag }}</span>
            <span class="project__index">{{ String(i + 1).padStart(2, '0') }}</span>
          </div>
          <h3 class="project__title">{{ item.title }}</h3>
          <p v-if="item.desc" class="project__desc">{{ item.desc }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.deployments__grid {
  display: grid;
  gap: 18px;
  margin: 0;
  margin-block-start: 44px;
  padding: 0;
  list-style: none;
}

.project {
  display: grid;
  gap: 10px;
  align-content: start;
  padding-block: 26px;
  padding-inline: 24px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
}

.project__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.project__tag {
  color: var(--primary-soft);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.project__index {
  color: var(--text-mute);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.12em;
}

.project__title {
  font-size: clamp(1.1rem, 1.9vw, 1.3rem);
  overflow-wrap: anywhere;
}

.project__desc {
  color: var(--text-dim);
  font-size: 0.95rem;
  line-height: 1.7;
}

@media (min-width: 860px) {
  .deployments__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1px;
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--line);
  }

  .project {
    border: 0;
    border-radius: 0;
  }
}
</style>
