<script setup lang="ts">
const { t, locale } = useI18n()
const route = useRoute()
const siteUrl = useRuntimeConfig().public.siteUrl as string
const localePath = useLocalePath()

const form = reactive({
  name: '',
  email: '',
  phone: '',
  company: '',
  country: '',
  message: '',
  website: ''
})
const sending = ref(false)
const status = ref<'idle' | 'ok' | 'error'>('idle')
const msg = ref('')

const localizedPath = computed(() => (locale.value === 'en' ? '/contact' : `/${locale.value}/contact`))
const baseUrl = computed(() => siteUrl.replace(/\/$/, ''))
const defaultOgImage = computed(() => `${baseUrl.value}/og-default.jpg`)

useSeoMeta({
  title: () => t('meta.contact.title'),
  description: () => t('meta.contact.description'),
  ogTitle: () => t('meta.contact.title'),
  ogDescription: () => t('meta.contact.description'),
  ogType: 'website',
  ogImage: () => defaultOgImage.value,
  twitterCard: 'summary_large_image',
  twitterTitle: () => t('meta.contact.title'),
  twitterDescription: () => t('meta.contact.description'),
  twitterImage: () => defaultOgImage.value
})

useHead({
  link: [
    { rel: 'canonical', href: `${baseUrl.value}${localizedPath.value}` }
  ]
})

async function submit(e: Event) {
  e.preventDefault()
  if (sending.value) return
  sending.value = true
  status.value = 'idle'

  const body = {
    ...form,
    source: 'landing',
    product_id: null,
    form_name: 'contact_form',
    locale: locale.value
  }

  try {
    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
    if (!res.ok) throw new Error('failed')
    status.value = 'ok'
    msg.value = t('form.ok')
    Object.keys(form).forEach((k) => (form[k as keyof typeof form] = ''))
  } catch {
    status.value = 'error'
    msg.value = t('form.error')
  } finally {
    sending.value = false
  }
}

const contactInfo = [
  {
    icon: '📞',
    label: t('contact.info.phoneLabel'),
    value: t('contact.info.phoneValue'),
    href: `tel:${t('contact.info.phoneValue')}`
  },
  {
    icon: '✉️',
    label: t('contact.info.emailLabel'),
    value: t('contact.info.emailValue'),
    href: `mailto:${t('contact.info.emailValue')}`
  },
  {
    icon: '📍',
    label: t('contact.info.addressLabel'),
    value: t('contact.info.addressValue'),
    href: ''
  },
  {
    icon: '🕒',
    label: t('contact.info.hoursLabel'),
    value: t('contact.info.hoursValue'),
    href: ''
  }
]
</script>

<template>
  <div class="contact-page">
    <SiteHeader :anchors="[]" quote-href="#contact-form" />

    <div class="page-header">
      <div class="container">
        <h1>{{ t('contact.title') }}</h1>
        <p>{{ t('contact.subtitle') }}</p>
      </div>
    </div>

    <section class="page-section contact-section" id="contact-form">
      <div class="container">
        <div class="contact-layout">
          <div class="contact-form-panel">
            <form class="contact-form" @submit.prevent="submit">
              <div class="form-row">
                <label class="field">
                  <span class="field__label">{{ t('contact.name') }}</span>
                  <input v-model="form.name" type="text" name="name" autocomplete="name" maxlength="120" required />
                </label>
                <label class="field">
                  <span class="field__label">{{ t('contact.email') }} <span class="field__required" aria-hidden="true">*</span></span>
                  <input v-model="form.email" type="email" name="email" autocomplete="email" maxlength="254" required />
                </label>
              </div>

              <div class="form-row">
                <label class="field">
                  <span class="field__label">{{ t('contact.phone') }}</span>
                  <input v-model="form.phone" type="tel" name="phone" autocomplete="tel" maxlength="40" />
                </label>
                <label class="field field--full">
                  <span class="field__label">{{ t('contact.company') }}</span>
                  <input v-model="form.company" type="text" name="company" autocomplete="organization" maxlength="160" />
                </label>
              </div>

              <div class="form-row">
                <label class="field field--full">
                  <span class="field__label">{{ t('contact.country') }}</span>
                  <input v-model="form.country" type="text" name="country" autocomplete="country-name" maxlength="120" required />
                </label>
              </div>

              <label class="field field--full">
                <span class="field__label">{{ t('contact.message') }}</span>
                <textarea v-model="form.message" name="message" rows="4" maxlength="2000" :placeholder="t('contact.messagePlaceholder')" required></textarea>
              </label>

              <label class="honeypot" aria-hidden="true">
                <span>{{ t('contact.honeypot') }}</span>
                <input v-model="form.website" type="text" name="website" tabindex="-1" autocomplete="off" />
              </label>

              <p class="privacy">{{ t('contact.privacy') }}</p>

              <div class="form-actions">
                <button type="submit" class="btn btn--primary" :disabled="sending">
                  {{ sending ? t('contact.submitting') : t('contact.submit') }}
                </button>
                <p class="form-hint">{{ t('contact.hint') }}</p>
              </div>

              <p v-if="status === 'ok'" class="status status--ok" role="status">{{ msg }}</p>
              <p v-if="status === 'error'" class="status status--error" role="alert">{{ msg }}
                <a :href="`mailto:${t('contact.info.emailValue')}`" class="status-link">{{ t('contact.fallbackLink') }}</a>
              </p>
            </form>
          </div>

          <aside class="contact-info-sidebar">
            <h2>{{ t('contact.info.heading') }}</h2>
            <div v-for="item in contactInfo" :key="item.label" class="info-item">
              <span class="info-icon">{{ item.icon }}</span>
              <div>
                <p class="info-label">{{ item.label }}</p>
                <p v-if="item.href" class="info-value"><a :href="item.href">{{ item.value }}</a></p>
                <p v-else class="info-value">{{ item.value }}</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact-page {
  min-height: 100vh;
  background: var(--bg);
}

.page-header {
  padding-block: 72px var(--section-y);
}

.page-header .container {
  max-width: 740px;
}

.page-header h1 {
  font-size: clamp(2.4rem, 6vw, 4.75rem);
  font-weight: 600;
  letter-spacing: -0.045em;
  margin-block-start: 14px;
}

.page-header p {
  color: var(--text-mute);
  font-size: 1.125rem;
  line-height: 1.7;
}

.page-section {
  min-height: 70vh;
  padding-block: 72px var(--section-y);
}

.contact-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  align-items: start;
}

.contact-form-panel {
  min-width: 0;
  padding: clamp(20px, 3vw, 34px);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}

.contact-form {
  display: grid;
  gap: 18px;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  grid-column: 1 / -1;
}

.field {
  display: grid;
  gap: 8px;
}

.field__label {
  font-size: 12px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-mute);
  font-weight: 600;
}

.field__required {
  color: #b42318;
}

.field input,
.field textarea {
  width: 100%;
  padding: 13px 15px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  color: var(--text);
  font-family: inherit;
  font-size: 14px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.field input::placeholder,
.field textarea::placeholder {
  color: var(--text-mute);
  opacity: 0.7;
}

.field input:focus,
.field textarea:focus {
  border-color: var(--primary);
  outline: none;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 20%, transparent);
}

.field textarea {
  resize: vertical;
  min-height: 110px;
}

.field--full {
  grid-column: 1 / -1;
}

.honeypot {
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

.privacy {
  font-size: 12px;
  line-height: 1.6;
  color: var(--text-mute);
  grid-column: 1 / -1;
}

.form-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  margin-block-start: 4px;
  grid-column: 1 / -1;
}

.form-actions .btn {
  min-width: 190px;
}

.form-hint {
  max-width: 38ch;
  color: var(--text-mute);
  font-size: 0.72rem;
  line-height: 1.6;
  margin: 0;
}

.status {
  font-size: 0.84rem;
  line-height: 1.6;
  grid-column: 1 / -1;
}

.status--ok {
  color: #18794e;
}

.status--error {
  color: #d14343;
}

.status-link {
  color: var(--primary);
  text-decoration: underline;
  margin-left: 6px;
}

.contact-info-sidebar {
  height: 100%;
  padding: clamp(24px, 3vw, 34px);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
}

.contact-info-sidebar h2 {
  margin: 0 0 28px;
  color: var(--text);
  font-size: 26px;
  font-weight: 750;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  margin-bottom: 24px;
}

.info-item:last-child {
  margin-bottom: 0;
}

.info-icon {
  flex: 0 0 auto;
  margin-top: 3px;
  color: var(--primary);
  font-size: 20px;
}

.info-item > div {
  min-width: 0;
}

.info-label {
  margin: 0 0 3px;
  color: var(--text-mute);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.info-value {
  margin: 0;
  color: var(--text);
  font-size: 15px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.info-value a {
  color: var(--primary);
  font-weight: 650;
}

.info-value a:hover {
  text-decoration: underline;
}

@media (max-width: 991px) {
  .contact-layout {
    grid-template-columns: 1fr;
  }
  .contact-form-panel {
    padding: 22px;
  }
}

@media (max-width: 575px) {
  .contact-form-panel,
  .contact-info-sidebar {
    padding: 20px;
  }
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
