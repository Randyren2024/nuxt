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
const items = computed<any[]>(() => (d.value.items ?? []).slice(0, 12))
</script>

<template>
  <section class="section section--alt payloads">
    <div class="container">
      <SectionHeader
        :eyebrow="d.eyebrow || t('sections.payloads')"
        :title="d.title"
        :description="d.description"
      />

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
  margin: 0;
  margin-block-start: 44px;
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--line);
  list-style: none;
}

.payload {
  padding-block: 24px 26px;
  padding-inline: 22px;
  background: var(--surface);
}

.payload__code {
  display: inline-block;
  padding-block: 4px;
  padding-inline: 10px;
  border: 1px solid var(--line-strong);
  border-radius: var(--pill);
  background: var(--bg-alt);
  color: var(--primary-soft);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.12em;
}

.payload__name {
  margin-block-start: 12px;
  font-size: 1.08rem;
  overflow-wrap: anywhere;
}

.payload__desc {
  margin-block-start: 8px;
  color: var(--text-dim);
  font-size: 0.92rem;
  line-height: 1.65;
}

.payloads__note {
  margin-block-start: 22px;
  color: var(--text-mute);
  font-size: 0.82rem;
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
