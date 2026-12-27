<script setup lang="ts">
import { computed } from 'vue'
const { t, locale } = useI18n()
const route = useRoute()
const siteUrl = useRuntimeConfig().public.siteUrl as string
const localePath = useLocalePath()

const slug = computed(() => String(route.params.solution || ''))
const lang = computed(() => String(locale.value || 'en').toLowerCase().split('-')[0])

const SOLUTION_SLUGS = ['facade-cleaning', 'solar-panel-cleaning', 'heavy-lift-logistics']

const SOLUTION_UI = {
  en: {
    browseSolutions: 'Browse by application',
    products: 'Recommended products',
    applications: 'Typical applications',
    faq: 'Frequently asked questions',
    quote: 'Request a quote',
    viewProduct: 'View product',
    home: 'Home',
    productsCrumb: 'Products',
    solutionsCrumb: 'Solutions',
  },
  es: {
    browseSolutions: 'Explorar por aplicación',
    products: 'Productos recomendados',
    applications: 'Aplicaciones típicas',
    faq: 'Preguntas frecuentes',
    quote: 'Solicitar cotización',
    viewProduct: 'Ver producto',
    home: 'Inicio',
    productsCrumb: 'Productos',
    solutionsCrumb: 'Soluciones',
  },
  de: {
    browseSolutions: 'Nach Anwendung',
    products: 'Empfohlene Produkte',
    applications: 'Typische Anwendungen',
    faq: 'Häufige Fragen',
    quote: 'Angebot anfordern',
    viewProduct: 'Produkt ansehen',
    home: 'Startseite',
    productsCrumb: 'Produkte',
    solutionsCrumb: 'Lösungen',
  },
  fr: {
    browseSolutions: 'Par application',
    products: 'Produits recommandés',
    applications: 'Applications typiques',
    faq: 'Questions fréquentes',
    quote: 'Demander un devis',
    viewProduct: 'Voir le produit',
    home: 'Accueil',
    productsCrumb: 'Produits',
    solutionsCrumb: 'Solutions',
  },
  ar: {
    browseSolutions: 'استعراض حسب التطبيق',
    products: 'المنتجات الموصى بها',
    applications: 'التطبيقات الشائعة',
    faq: 'الأسئلة الشائعة',
    quote: 'طلب عرض سعر',
    viewProduct: 'عرض المنتج',
    home: 'الرئيسية',
    productsCrumb: 'المنتجات',
    solutionsCrumb: 'الحلول',
  },
  pt: {
    browseSolutions: 'Navegar por aplicação',
    products: 'Produtos recomendados',
    applications: 'Aplicações típicas',
    faq: 'Perguntas frequentes',
    quote: 'Solicitar orçamento',
    viewProduct: 'Ver produto',
    home: 'Início',
    productsCrumb: 'Produtos',
    solutionsCrumb: 'Soluções',
  },
}

const SOLUTIONS = {
  'facade-cleaning': {
    en: {
      metaTitle: 'Facade & Window Cleaning Drones | D15R & C15 | Partdro',
      metaDescription: 'Tethered drone cleaning for glass facades, curtain walls, stadiums and wind turbine blades. Up to 20 MPa, 1,000 m²/h and 100 m working height. No scaffolding.',
      eyebrow: 'Facade & window cleaning',
      title: 'Clean high-rise facades without scaffolding or rope access',
      lead: 'Partdro tethered cleaning drones wash glass curtain walls, windows, stadium exteriors and wind turbine blades while the operator stays on the ground. High-pressure water, one operator, no working-at-height crew.',
      heroImage: '/images/d15r/case-dongguan.jpg',
      productSlugs: ['d15r', 'c15'],
      outcomes: [
        { value: '20 MPa', label: 'High-pressure washing', desc: 'D15R delivers up to 20 MPa; C15 delivers 16 MPa for facades, glass and wind blades.' },
        { value: '1,000 m²/h', label: 'Cleaning output', desc: 'D15R covers up to 1,000 m² per hour on large facade areas.' },
        { value: '100 m', label: 'Working height', desc: 'D15R uses a 100 m hose; C15 reaches up to 100 m with a 120 m hose.' },
      ],
      applications: [
        { title: 'Glass curtain walls', desc: 'High-rise office and commercial facades.' },
        { title: 'Windows and stadium exteriors', desc: 'Difficult elevations without rope access.' },
        { title: 'Wind turbine blades', desc: 'C15 high-pressure washing at height.' },
        { title: 'Building maintenance', desc: 'Recurring cleaning for facility teams and contractors.' },
      ],
      faq: [
        { q: 'What can a facade cleaning drone clean?', a: 'Glass curtain walls, windows, metal and painted facades, stadium exteriors and, with the C15, wind turbine blades.' },
        { q: 'How high can it reach?', a: 'The D15R uses a 100 m hose and the C15 a 120 m hose with up to 100 m working height.' },
        { q: 'Does it replace scaffolding or rope access?', a: 'The operator stays on the ground and the drone is tethered to a water supply, so routine facade washing does not require scaffolding or rope-access crews.' },
        { q: 'Which model should I choose?', a: 'D15R for large facades where output and 20 MPa pressure matter; C15 for higher reach and wind turbine blades with a 120 m hose.' },
        { q: 'Do you ship internationally?', a: 'Yes. Quotes include configuration, shipping, training and spare parts.' },
      ],
      cta: {
        title: 'Send your building details',
        body: 'Share height, area, surface type and location. We will recommend D15R or C15 and send a configuration quote.',
        button: 'Request a quote',
      },
    },
  },
  'solar-panel-cleaning': {
    en: {
      metaTitle: 'Solar Panel Cleaning Drone | D50R Photovoltaic Cleaning | Partdro',
      metaDescription: 'Autonomous solar panel cleaning drone with a 50 L tank, dual RTK positioning and route planning for utility-scale and rooftop PV plants.',
      eyebrow: 'Solar panel cleaning',
      title: 'Clean solar arrays without sending crews onto the roof',
      lead: 'The D50R combines a 50 L water tank, dual RTK positioning and automated route planning to clean photovoltaic arrays.',
      heroImage: '/images/d50r/hero.jpg',
      productSlugs: ['d50r', 'd15r'],
      outcomes: [
        { value: '50 L', label: 'Water tank', desc: 'On-board tank for continuous cleaning passes across panel rows.' },
        { value: 'Dual RTK', label: 'Centimetre-level positioning', desc: 'Keeps the drone aligned with panel rows during automated routes.' },
        { value: '8–10 MPa', label: 'High-pressure nozzles', desc: 'Lifts dust and soiling without manual work at height.' },
      ],
      applications: [
        { title: 'Utility-scale PV plants', desc: 'Large ground-mounted arrays with repeatable routes.' },
        { title: 'Industrial and rooftop solar', desc: 'Commercial roofs where manual access is slow or unsafe.' },
        { title: 'Dusty and agricultural regions', desc: 'Frequent soiling from dust, pollen and crop work.' },
      ],
      faq: [
        { q: 'What does the D50R clean?', a: 'Photovoltaic panels on ground-mounted and rooftop arrays.' },
        { q: 'Does it need a water supply?', a: 'The D50R carries a 50 L tank and is refilled from a ground vehicle or a fixed water point.' },
        { q: 'Can it handle large solar farms?', a: 'Yes. Automated route planning and dual RTK positioning are designed for large PV plants.' },
      ],
      cta: {
        title: 'Plan a solar cleaning route',
        body: 'Tell us the array size, panel layout, water access and location.',
        button: 'Request a quote',
      },
    },
  },
  'heavy-lift-logistics': {
    en: {
      metaTitle: 'Heavy-Lift Cargo Drones | 80–240 kg Payload | Partdro',
      metaDescription: 'Cargo drones for construction, power-line, mountain and emergency logistics: C500 240 kg / 720 kg cluster, SL80 80 kg, Y160 165 kg tethered lift.',
      eyebrow: 'Heavy-lift logistics',
      title: 'Move heavy payloads where trucks and cranes cannot reach',
      lead: 'Partdro cargo drones cover 62–240 kg payloads, cluster lifting up to 720 kg and tethered lifting for precise placement in construction, power-line, mountain and emergency operations.',
      heroImage: '/images/c500-delivery-drone/hero.png',
      productSlugs: ['c500-delivery-drone', 'sl80-delivery-drone', 'y160-delivery-drone'],
      outcomes: [
        { value: '240 kg', label: 'Single-aircraft payload', desc: 'C500 carries up to 240 kg per flight with 720 kg total thrust.' },
        { value: '720 kg', label: 'Cluster lift', desc: 'Multiple C500 aircraft lift a shared load of up to 720 kg.' },
        { value: '80 kg / 30 min', label: 'Long endurance', desc: 'SL80 with four semi-solid-state batteries for remote resupply.' },
      ],
      applications: [
        { title: 'Construction materials', desc: 'Move tools and materials to floors or sites without crane access.' },
        { title: 'Power tower components', desc: 'Transport hardware in mountainous and remote terrain.' },
        { title: 'Timber and bamboo', desc: 'Extract loads from forests to collection points.' },
      ],
      faq: [
        { q: 'Which drone fits my payload?', a: 'C500 for up to 240 kg per aircraft; SL80 for 80 kg; Y160 for 165 kg tethered lifting.' },
        { q: 'What is cluster lifting?', a: 'Multiple C500 aircraft can lift a shared load of up to 720 kg.' },
        { q: 'What range can the cargo drones achieve?', a: 'The C500 reaches up to 35 km.' },
      ],
      cta: {
        title: 'Tell us the payload and route',
        body: 'Share the load, distance, terrain and landing constraints.',
        button: 'Request a quote',
      },
    },
  },
}

const ui = computed(() => SOLUTION_UI[lang.value] ?? SOLUTION_UI.en)
const copy = computed(() => {
  const s = SOLUTIONS[slug.value]
  if (!s) return null
  return s[lang.value] ?? s.en
})

const uiCopy = computed(() => ui.value)

const SITE = computed(() => siteUrl.replace(/\/$/, ''))
function absolute(path: string) {
  return path.startsWith('http') ? path : `${SITE.value}${path.startsWith('/') ? '' : '/'}${path}`
}

const localizedPath = computed(() => {
  const l = lang.value
  const prefix = l === 'en' ? '' : `/${l}`
  return `${prefix}/solutions/${slug.value}`
})

const seoHead = computed(() => {
  const c = copy.value
  if (!c) return {}
  const l = lang.value
  const prefix = l === 'en' ? '' : `/${l}`
  const url = `${SITE.value}${prefix}/solutions/${slug.value}`
  return {
    title: c.metaTitle,
    meta: [
      { name: 'description', content: c.metaDescription },
      { property: 'og:title', content: c.metaTitle },
      { property: 'og:description', content: c.metaDescription },
      { property: 'og:url', content: url },
      { property: 'og:image', content: absolute(c.heroImage) },
      { name: 'twitter:title', content: c.metaTitle },
      { name: 'twitter:description', content: c.metaDescription },
      { name: 'twitter:image', content: absolute(c.heroImage) },
    ],
    link: [{ rel: 'canonical', href: url }],
  }
})

useSeoMeta({
  title: () => copy.value?.metaTitle || t('nav.solutions'),
  description: () => copy.value?.metaDescription || '',
  ogTitle: () => copy.value?.metaTitle || t('nav.solutions'),
  ogDescription: () => copy.value?.metaDescription || '',
  ogType: 'website',
  ogImage: () => copy.value ? absolute(copy.value.heroImage) : undefined,
  twitterCard: 'summary_large_image',
  twitterTitle: () => copy.value?.metaTitle || t('nav.solutions'),
  twitterDescription: () => copy.value?.metaDescription || '',
  twitterImage: () => copy.value ? absolute(copy.value.heroImage) : undefined,
})

useHead({
  link: [
    { rel: 'canonical', href: () => {
      const c = copy.value
      if (!c) return ''
      const l = lang.value
      const prefix = l === 'en' ? '' : `/${l}`
      return `${SITE.value}${prefix}/solutions/${slug.value}`
    }}
  ]
})
</script>

<template>
  <div v-if="copy" class="solution-page">
    <SiteHeader :anchors="[]" quote-href="#solution-cta" />

    <header class="solution-hero">
      <div class="container solution-hero__inner">
        <div class="solution-hero__copy">
          <p class="solution-hero__eyebrow">{{ copy.eyebrow }}</p>
          <h1>{{ copy.title }}</h1>
          <p class="solution-hero__lead">{{ copy.lead }}</p>
          <div class="solution-hero__actions">
            <a :href="localePath('/contact')" class="solution-btn solution-btn--primary">
              {{ copy.cta.button }}
            </a>
            <a href="#products" class="solution-btn solution-btn--ghost">{{ ui.products }}</a>
          </div>
        </div>
        <div class="solution-hero__media">
          <img :src="copy.heroImage" :alt="copy.title" fetchpriority="high" />
        </div>
      </div>
    </header>

    <section class="solution-section">
      <div class="container">
        <ul class="solution-outcomes">
          <li v-for="item in copy.outcomes" :key="item.label">
            <strong>{{ item.value }}</strong>
            <span>{{ item.label }}</span>
            <p>{{ item.desc }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section id="products" class="solution-section solution-section--muted">
      <div class="container">
        <h2 class="solution-title">{{ ui.products }}</h2>
        <div class="solution-products">
          <a
            v-for="productSlug in copy.productSlugs"
            :key="productSlug"
            :href="localePath(`/products/${productSlug}`)"
            class="solution-product"
          >
            <img :src="`/images/${productSlug}/hero.jpg`" :alt="productSlug" loading="lazy" />
            <div class="solution-product__body">
              <h3>{{ productSlug }}</h3>
              <p>{{ t('products.all') }}</p>
              <span>{{ ui.viewProduct }} →</span>
            </div>
          </a>
        </div>
      </div>
    </section>

    <section class="solution-section">
      <div class="container">
        <h2 class="solution-title">{{ ui.applications }}</h2>
        <div class="solution-apps">
          <div v-for="item in copy.applications" :key="item.title" class="solution-app">
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="solution-section solution-section--muted">
      <div class="container solution-faq">
        <h2 class="solution-title">{{ ui.faq }}</h2>
        <details v-for="item in copy.faq" :key="item.q" class="solution-faq__item">
          <summary>{{ item.q }}</summary>
          <p>{{ item.a }}</p>
        </details>
      </div>
    </section>

    <section class="solution-section solution-cta" id="solution-cta">
      <div class="container">
        <h2>{{ copy.cta.title }}</h2>
        <p>{{ copy.cta.body }}</p>
        <a :href="localePath('/contact')" class="solution-btn solution-btn--primary">
          {{ copy.cta.button }}
        </a>
      </div>
    </section>
  </div>

  <div v-else class="page-section container">
    <p>{{ t('common.pageNotFound') }}</p>
    <NuxtLink :to="localePath('/')">{{ t('nav.home') }}</NuxtLink>
  </div>
</template>

<style scoped>
.solution-page {
  min-height: 100vh;
  background: var(--bg);
}

.solution-hero {
  padding: clamp(48px, 6vw, 76px) 0;
  background: radial-gradient(ellipse at 82% 12%, color-mix(in srgb, var(--primary) 10%, transparent), transparent 36%), var(--bg-alt);
}

.solution-hero__inner {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: clamp(26px, 4vw, 52px);
  align-items: center;
}

.solution-hero__eyebrow {
  margin: 0 0 14px;
  color: var(--primary);
  font-weight: 600;
  font-size: 14px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.solution-hero h1 {
  margin: 0 0 18px;
  font-size: clamp(30px, 4vw, 48px);
  line-height: 1.15;
  color: var(--text);
}

.solution-hero__lead {
  margin: 0 0 28px;
  font-size: 17px;
  line-height: 1.75;
  color: var(--text-mute);
  max-width: 640px;
}

.solution-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.solution-hero__media img {
  width: 100%;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  display: block;
}

.solution-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 13px 26px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 15px;
  text-decoration: none;
  transition: transform 0.2s, box-shadow 0.2s;
}

.solution-btn:hover {
  transform: translateY(-2px);
}

.solution-btn--primary {
  background: var(--primary);
  color: #fff;
  box-shadow: 0 8px 22px color-mix(in srgb, var(--primary) 22%, transparent);
}

.solution-btn--ghost {
  border: 1px solid var(--line-strong);
  color: var(--text);
  background: var(--surface);
}

.solution-btn--ghost:hover {
  color: var(--primary);
  border-color: var(--primary);
}

.solution-section {
  padding: clamp(52px, 7vw, 84px) 0;
}

.solution-section--muted {
  background: var(--bg-alt);
}

.solution-title {
  margin: 0 0 28px;
  font-size: clamp(24px, 3vw, 34px);
  color: var(--text);
  font-family: var(--font-display, inherit);
  letter-spacing: var(--pd-tracking-display, normal);
}

.solution-outcomes {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.solution-outcomes li {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 24px;
  box-shadow: var(--shadow-sm);
}

.solution-outcomes strong {
  display: block;
  font-size: 26px;
  color: var(--primary);
  line-height: 1.2;
}

.solution-outcomes span {
  display: block;
  margin: 8px 0 10px;
  font-weight: 600;
  color: var(--text);
}

.solution-outcomes p {
  margin: 0;
  color: var(--text-mute);
  line-height: 1.65;
  font-size: 14px;
}

.solution-products {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.solution-product {
  display: flex;
  gap: 20px;
  background: var(--surface);
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid var(--line);
  box-shadow: var(--shadow-sm);
  text-decoration: none;
  color: inherit;
  transition: transform 0.25s, box-shadow 0.25s;
}

.solution-product:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow);
  border-color: color-mix(in srgb, var(--primary) 42%, var(--line));
}

.solution-product img {
  width: 42%;
  min-height: 190px;
  object-fit: cover;
  background: var(--bg-alt);
}

.solution-product__body {
  padding: 22px 22px 22px 0;
}

.solution-product__body h3 {
  margin: 0 0 8px;
  font-size: 19px;
  color: var(--text);
}

.solution-product__body p {
  margin: 0 0 14px;
  color: var(--text-mute);
  font-size: 14px;
  line-height: 1.65;
}

.solution-product__body span {
  color: var(--primary);
  font-weight: 600;
  font-size: 14px;
}

.solution-apps {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
}

.solution-app {
  padding: 22px;
  border-left: 3px solid var(--primary);
  background: var(--surface);
  border-radius: var(--radius);
}

.solution-app h3 {
  margin: 0 0 8px;
  font-size: 17px;
  color: var(--text);
}

.solution-app p {
  margin: 0;
  color: var(--text-mute);
  line-height: 1.65;
  font-size: 14px;
}

.solution-faq {
  max-width: 880px;
}

.solution-faq__item {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 18px 22px;
  margin-bottom: 12px;
}

.solution-faq__item summary {
  cursor: pointer;
  font-weight: 600;
  color: var(--text);
}

.solution-faq__item p {
  margin: 12px 0 0;
  color: var(--text-mute);
  line-height: 1.75;
}

.solution-cta {
  text-align: center;
  background: radial-gradient(circle at 85% 0%, rgba(255, 106, 26, 0.18), transparent 34%), linear-gradient(125deg, #111315, #202426);
  color: #fff;
}

.solution-cta h2 {
  margin: 0 0 12px;
  font-size: clamp(24px, 3vw, 34px);
  color: #fff;
}

.solution-cta p {
  margin: 0 auto 24px;
  max-width: 680px;
  line-height: 1.75;
  color: rgba(248, 247, 244, 0.76);
}

@media (max-width: 980px) {
  .solution-hero__inner {
    grid-template-columns: 1fr;
  }
  .solution-hero__media {
    order: -1;
  }
  .solution-outcomes,
  .solution-apps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .solution-products {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .solution-outcomes,
  .solution-apps {
    grid-template-columns: 1fr;
  }
  .solution-product {
    flex-direction: column;
  }
  .solution-product img {
    width: 100%;
    min-height: 180px;
  }
  .solution-product__body {
    padding: 0 22px 22px;
  }
}
</style>
