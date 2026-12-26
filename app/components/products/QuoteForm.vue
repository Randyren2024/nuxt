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
const showMore = ref(false)

const editions = computed<string[]>(() => (d.value.editions ?? []).filter(Boolean).slice(0, 6))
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
    Object.keys(form).forEach((k) => (form[k as keyof typeof form] = ''))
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
      <div class="quote__intro theme-dark">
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
          <span class="field__label">{{ t('form.email') }} <span class="field__required" aria-hidden="true">*</span></span>
          <input v-model="form.email" type="email" autocomplete="email" :placeholder="t('form.emailPh')" required>
        </label>
        <label class="field">
          <span class="field__label">{{ t('form.phone') }}</span>
          <input v-model="form.phone" type="tel" autocomplete="tel" :placeholder="t('form.phonePh')">
        </label>
        <label class="field field--full">
          <span class="field__label">{{ t('form.message') }}</span>
          <textarea v-model="form.message" rows="4" :placeholder="t('form.messagePh')"></textarea>
        </label>

        <button
          v-if="!showMore"
          type="button"
          class="quote__more"
          :aria-expanded="showMore"
          @click="showMore = true"
        >
          {{ t('form.moreFields') }}
        </button>

        <template v-if="showMore">
          <label class="field">
            <span class="field__label">{{ t('form.company') }}</span>
            <input v-model="form.company" type="text" autocomplete="organization" :placeholder="t('form.companyPh')">
          </label>
          <label class="field">
            <span class="field__label">{{ t('form.country') }}</span>
            <input v-model="form.country" type="text" autocomplete="country-name" :placeholder="t('form.countryPh')">
          </label>
          <label v-if="editions.length" class="field field--full">
            <span class="field__label">{{ d.select_label || t('quote.selectLabel') }}</span>
            <select v-model="form.edition">
              <option value="" disabled>{{ d.select_placeholder || t('quote.selectPlaceholder') }}</option>
              <option v-for="e in editions" :key="e" :value="e">{{ e }}</option>
            </select>
          </label>
        </template>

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
  scroll-margin-top: calc(var(--nav-h) + 16px);
}

.quote__grid {
  display: grid;
  gap: 0;
}

.quote__intro {
  padding-block: 40px 44px;
  padding-inline: 28px;
}

.quote__bullets {
  display: grid;
  gap: 14px;
  margin-block-start: 32px;
  padding: 0;
  list-style: none;
}

.quote__bullets li {
  position: relative;
  padding-inline-start: 22px;
  color: var(--text-dim);
  font-size: 0.88rem;
  line-height: 1.7;
}

.quote__bullets li::before {
  content: '';
  position: absolute;
  inset-block-start: 0.65em;
  inset-inline-start: 0;
  width: 7px;
  height: 7px;
  background: var(--primary);
}

.quote__form {
  display: grid;
  gap: 18px;
  padding-block: 36px 40px;
  padding-inline: 28px;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--brand-white);
  color: var(--brand-ink);
  color-scheme: light;
  --text: var(--brand-ink);
  --text-dim: rgba(13, 13, 13, 0.68);
  --text-mute: rgba(13, 13, 13, 0.52);
  --line: rgba(13, 13, 13, 0.1);
  --line-strong: rgba(13, 13, 13, 0.18);
}

.quote__intro + .quote__form {
  margin-block-start: -20px;
  margin-inline: 12px;
}

.field {
  display: grid;
  min-width: 0;
  gap: 8px;
}

.field__label {
  color: var(--text-mute);
  color: #46515e;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

:lang(ar) .field__label {
  letter-spacing: 0;
  text-transform: none;
}

.field__required {
  color: #b42318;
}

.field input,
.field select,
.field textarea {
  width: 100%;
  min-height: 48px;
  padding-block: 12px;
  padding-inline: 14px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-sm);
  background-color: var(--brand-white);
  color: var(--brand-ink);
  font-size: 1rem;
  line-height: 1.5;
  transition: border-color var(--duration-fast) ease, box-shadow var(--duration-fast) ease;
}

.field textarea {
  min-height: 128px;
  resize: vertical;
}

.field input::placeholder,
.field textarea::placeholder {
  color: #626c79;
  opacity: 1;
}

.field input:focus,
.field select:focus,
.field textarea:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(24, 136, 200, 0.12);
}

.field select {
  appearance: auto;
  padding-inline-end: 14px;
  background-image: none;
}

.quote__more {
  grid-column: 1 / -1;
  justify-self: start;
  padding: 0;
  border: 0;
  background: transparent;
  color: #126da4;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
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
  margin-block-start: 4px;
}

.quote__actions .btn {
  min-width: 190px;
}

.quote__actions .btn:disabled {
  opacity: 0.65;
  cursor: progress;
}

.quote__hint {
  max-width: 38ch;
  color: var(--text-mute);
  font-size: 0.72rem;
  line-height: 1.6;
}

.quote__msg {
  font-size: 0.84rem;
  line-height: 1.6;
}

.quote__msg--ok {
  color: #18794e;
}

.quote__msg--err {
  color: #b42318;
}

@media (max-width: 699px) {
  .quote__form {
    padding-inline: 20px;
  }

  .quote__actions {
    align-items: stretch;
    flex-direction: column;
  }

  .quote__actions .btn {
    width: 100%;
    min-height: 50px;
  }

  .quote__hint {
    max-width: none;
  }
}

@media (min-width: 700px) {
  .quote__form {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }

  .field--full,
  .quote__actions,
  .quote__msg,
  .quote__more {
    grid-column: 1 / -1;
  }
}

@media (min-width: 1000px) {
  .quote__grid {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: var(--radius-lg);
    background: var(--brand-white);
  }

  .quote__intro {
    padding: clamp(40px, 4vw, 60px);
  }

  .quote__form {
    padding: clamp(36px, 4vw, 56px);
    border: 0;
    border-radius: 0;
  }

  .quote__intro + .quote__form {
    margin: 0;
  }
}
</style>
