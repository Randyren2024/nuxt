<script setup lang="ts">
interface Block {
  id: string
  type: string
  data: Record<string, unknown>
  sort_order: number
  is_published: boolean
}
const props = defineProps<{ block: Block; productId?: string | null }>()
const d = computed(() => props.block.data as Record<string, any>)
const { t, locale } = useI18n()

const form = reactive({ name: '', email: '', phone: '', company: '', country: '', edition: '', message: '', website: '' })
const sending = ref(false)
const status = ref<'idle' | 'ok' | 'error'>('idle')
const msg = ref('')

const editions = computed<string[]>(() => (d.value.editions ?? ['Standard', 'Pro']).slice(0, 6))
const bullets = computed<string[]>(() => d.value.bullets ?? [])
const analytics = useAnalytics()

async function submit(e: Event) {
  e.preventDefault()
  if (sending.value) return
  sending.value = true
  const body = { ...form, source: 'landing', product_id: props.productId ?? null, form_name: 'quote_form', locale: locale.value }
  try {
    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
    if (!res.ok) throw new Error('failed')
    status.value = 'ok'
    msg.value = t('form.ok')
    analytics.contactFormSubmission('quote', 'quote_form')
    Object.keys(form).forEach((k) => (form[k] = ''))
  } catch {
    status.value = 'error'
    msg.value = t('form.error')
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <section class="section quote">
    <div class="container quote__grid">
      <div class="quote__intro">
        <p class="eyebrow">{{ d.eyebrow || t('quote.eyebrow') }}</p>
        <h2 class="section-title">{{ d.title || t('quote.title') }}</h2>
        <p v-if="d.description" class="lede">{{ d.description }}</p>

        <ul v-if="bullets.length" class="quote__bullets">
          <li v-for="b in bullets" :key="b">{{ b }}</li>
        </ul>
      </div>

      <form class="quote__form" @submit.prevent="submit">
        <label class="field">
          <span class="field__label">{{ t('form.name') }}</span>
          <input v-model="form.name" type="text" autocomplete="name" :placeholder="t('form.namePh')">
        </label>
        <label class="field">
          <span class="field__label">{{ t('form.email') }}</span>
          <input v-model="form.email" type="email" autocomplete="email" :placeholder="t('form.emailPh')" required>
        </label>
        <label class="field">
          <span class="field__label">{{ t('form.phone') }}</span>
          <input v-model="form.phone" type="tel" autocomplete="tel" :placeholder="t('form.phonePh')">
        </label>
        <label class="field">
          <span class="field__label">{{ t('form.company') }}</span>
          <input v-model="form.company" type="text" autocomplete="organization" :placeholder="t('form.companyPh')">
        </label>
        <label class="field">
          <span class="field__label">{{ t('form.country') }}</span>
          <input v-model="form.country" type="text" autocomplete="country-name" :placeholder="t('form.countryPh')">
        </label>
        <label class="field">
          <span class="field__label">{{ d.select_label || t('quote.selectLabel') }}</span>
          <select v-model="form.edition">
            <option value="" disabled>{{ d.select_placeholder || t('quote.selectPlaceholder') }}</option>
            <option v-for="e in editions" :key="e" :value="e">{{ e }}</option>
          </select>
        </label>
        <label class="field field--full">
          <span class="field__label">{{ t('form.message') }}</span>
          <textarea v-model="form.message" rows="4" :placeholder="t('form.messagePh')"></textarea>
        </label>

        <label class="honeypot" aria-hidden="true">
          <span>Website</span>
          <input v-model="form.website" type="text" tabindex="-1" autocomplete="off">
        </label>

        <div class="quote__actions">
          <button type="submit" class="btn" :disabled="sending">
            {{ sending ? t('form.sending') : t('form.submit') }}
          </button>
          <p class="quote__hint">{{ t('form.hint') }}</p>
        </div>

        <p v-if="status === 'ok'" class="quote__msg quote__msg--ok" role="status">{{ msg }}</p>
        <p v-if="status === 'error'" class="quote__msg quote__msg--err" role="alert">{{ msg }}</p>
      </form>
    </div>
  </section>
</template>

<style scoped>
.quote {
  background: var(--bg-alt);
  padding-top: clamp(72px, 8vw, 112px);
  padding-bottom: clamp(64px, 7vw, 96px);
}

.quote__grid {
  display: grid;
  gap: 40px;
}

.quote__bullets {
  display: grid;
  gap: 12px;
  margin: 28px 0 0;
  padding: 0;
  list-style: none;
}

.quote__bullets li {
  position: relative;
  padding-left: 22px;
  color: var(--text-dim);
  line-height: 1.6;
}

.quote__bullets li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.55em;
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--primary);
}

.quote__form {
  display: grid;
  gap: 16px;
}

.field {
  display: grid;
  gap: 7px;
}

.field__label {
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--text-mute);
}

.field input,
.field select,
.field textarea {
  width: 100%;
  padding: 13px 15px;
  border: 1px solid var(--line-strong);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.03);
  color: var(--text);
  font: inherit;
  font-size: 0.95rem;
  transition: border-color 0.18s ease, background 0.18s ease;
}

.field textarea {
  resize: vertical;
  min-height: 120px;
}

.field input::placeholder,
.field textarea::placeholder {
  color: rgba(244, 245, 246, 0.32);
}

.field input:focus,
.field select:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--primary);
  background: rgba(255, 255, 255, 0.05);
}

.field select {
  appearance: none;
  background-image: linear-gradient(45deg, transparent 50%, var(--text-mute) 50%),
    linear-gradient(135deg, var(--text-mute) 50%, transparent 50%);
  background-position: calc(100% - 20px) 50%, calc(100% - 15px) 50%;
  background-size: 5px 5px, 5px 5px;
  background-repeat: no-repeat;
}

.honeypot {
  position: absolute;
  inset-block-start: 0;
  inset-inline-start: 0;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  border: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
}

.quote__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  margin-top: 4px;
}

.quote__actions .btn {
  min-width: 190px;
}

.quote__actions .btn:disabled {
  opacity: 0.65;
  cursor: progress;
}

.quote__hint {
  font-size: 0.76rem;
  color: var(--text-mute);
}

.quote__msg {
  font-size: 0.86rem;
}

.quote__msg--ok {
  color: #58d68d;
}

.quote__msg--err {
  color: #ff7a7a;
}

@media (min-width: 760px) {
  .quote__form {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px 20px;
  }

  .field--full,
  .quote__actions,
  .quote__msg {
    grid-column: 1 / -1;
  }
}

@media (min-width: 1000px) {
  .quote__grid {
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    gap: 72px;
    align-items: start;
  }
}
</style>
