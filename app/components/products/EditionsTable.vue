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
const rows = computed<any[]>(() => (d.value.rows ?? []).slice(0, 20))
const columns = computed<string[]>(() => (d.value.columns ?? []).slice(0, 2))
</script>

<template>
  <section class="section section--alt editions">
    <div class="container">
      <header class="section-head">
        <p class="eyebrow">{{ d.eyebrow || 'Editions' }}</p>
        <h2 class="section-title">{{ d.title }}</h2>
        <p v-if="d.description" class="lede">{{ d.description }}</p>
      </header>

      <div class="editions__table-wrap">
        <table class="editions__table">
          <thead>
            <tr>
              <th scope="col"><span class="sr-only">Feature</span></th>
              <th v-for="(c, ci) in columns" :key="ci" scope="col">
                <span class="editions__col-name">{{ c }}</span>
                <a class="editions__col-cta" :href="d.cta_url || '#'">Request a quote</a>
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
        <h3 class="editions__kit-title">{{ d.kit_title || 'In the standard kit' }}</h3>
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
  margin-top: 44px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow-x: auto;
}

.editions__table {
  width: 100%;
  min-width: 640px;
  border-collapse: collapse;
  background: var(--bg-alt);
}

.editions__table th,
.editions__table td {
  padding: 18px 22px;
  border-bottom: 1px solid var(--line);
  text-align: left;
  font-size: 0.95rem;
  line-height: 1.55;
  vertical-align: top;
}

.editions__table thead th {
  border-bottom: 1px solid var(--line-strong);
  background: var(--bg-deep);
}

.editions__table thead th:not(:first-child) {
  text-align: center;
}

.editions__table tbody th {
  font-weight: 600;
  color: var(--text);
  width: 32%;
}

.editions__table tbody td {
  text-align: center;
  color: var(--text-dim);
}

.editions__table tbody tr:last-child th,
.editions__table tbody tr:last-child td {
  border-bottom: 0;
}

.editions__col-name {
  display: block;
  font-size: 1.02rem;
  font-weight: 600;
}

.editions__col-cta {
  display: inline-block;
  margin-top: 10px;
  padding: 8px 16px;
  border-radius: var(--pill);
  background: var(--primary);
  color: var(--primary-ink);
  font-size: 0.78rem;
  font-weight: 700;
  text-decoration: none;
}

.editions__col-cta:hover {
  background: var(--primary-soft);
}

.editions__kit {
  margin-top: 22px;
  padding: 22px 24px;
  border: 1px dashed var(--line-strong);
  border-radius: var(--radius);
  background: var(--bg-deep);
}

.editions__kit-title {
  font-size: 1.02rem;
}

.editions__kit-text {
  margin-top: 10px;
  color: var(--text-dim);
  font-size: 0.92rem;
  line-height: 1.7;
}
</style>
