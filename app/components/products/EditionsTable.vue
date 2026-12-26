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
const rows = computed<any[]>(() => (d.value.rows ?? []).slice(0, 20))
const columns = computed<string[]>(() => (d.value.columns ?? []).slice(0, 2))
</script>

<template>
  <section class="section section--alt editions">
    <div class="container">
      <SectionHeader
        :eyebrow="d.eyebrow || t('sections.editions')"
        :title="d.title"
        :description="d.description"
      />

      <div class="editions__table-wrap">
        <table class="editions__table">
          <thead>
            <tr>
              <th scope="col"><span class="sr-only">{{ t('sections.feature') }}</span></th>
              <th v-for="(c, ci) in columns" :key="ci" scope="col">
                <span class="editions__col-name">{{ c }}</span>
                <a class="editions__col-cta" :href="d.cta_url || '#'">{{ t('nav.quoteCta') }}</a>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rows" :key="row.feature">
              <th scope="row">{{ row.feature }}</th>
              <td v-for="(c, ci) in columns" :key="ci">{{ row.values?.[ci] || '' }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="d.kit" class="editions__kit">
        <h3 class="editions__kit-title">{{ d.kit_title || t('sections.kit') }}</h3>
        <p class="editions__kit-text">{{ d.kit }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

.editions__table-wrap {
  max-width: 100%;
  margin-block-start: 44px;
  overflow-x: auto;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius);
  background: var(--surface);
}

.editions__table {
  width: 100%;
  min-width: 640px;
  border-collapse: collapse;
  background: var(--surface);
}

.editions__table th,
.editions__table td {
  padding-block: 18px;
  padding-inline: 22px;
  border-block-end: 1px solid var(--line-strong);
  font-size: 0.95rem;
  line-height: 1.55;
  text-align: start;
  vertical-align: top;
}

.editions__table thead th {
  border-block-end: 2px solid var(--primary);
  background: var(--brand-graphite);
  color: var(--brand-white);
}

.editions__table tbody th {
  width: 32%;
  color: var(--text);
  font-weight: 600;
}

.editions__table tbody td {
  color: var(--text-dim);
  text-align: start;
}

.editions__table tbody tr:last-child th,
.editions__table tbody tr:last-child td {
  border-block-end: 0;
}

.editions__col-name {
  display: block;
  font-size: 1.02rem;
  font-weight: 600;
}

.editions__col-cta {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  margin-block-start: 10px;
  padding-block: 8px;
  padding-inline: 16px;
  border-radius: var(--radius-sm);
  background: var(--primary);
  color: var(--primary-ink);
  font-size: 0.78rem;
  font-weight: 700;
  text-decoration: none;
}

.editions__col-cta:hover {
  background: var(--primary-hover);
}

.editions__kit {
  margin-block-start: 22px;
  padding-block: 22px;
  padding-inline: 24px;
  border: 1px dashed var(--line-strong);
  border-radius: var(--radius);
  background: var(--surface);
}

.editions__kit-title {
  font-size: 1.02rem;
}

.editions__kit-text {
  margin-block-start: 10px;
  color: var(--text-dim);
  font-size: 0.92rem;
  line-height: 1.7;
}
</style>
