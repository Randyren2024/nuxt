<script setup lang="ts">
const { t, locale } = useI18n()
const route = useRoute()
const siteUrl = useRuntimeConfig().public.siteUrl as string
const localePath = useLocalePath()

const lang = computed(() => String(locale.value || 'en').toLowerCase().split('-')[0])

const openWhatsApp = () => {
  const message = 'Hello! I would like to learn more about Partdro drone solutions.'
  window.open(`https://wa.me/8616788684420?text=${encodeURIComponent(message)}`, '_blank')
}

const journeyItems = computed(() =>
  [0, 1, 2, 3].map((i) => ({
    year: t(`about.journey.items.${i}.year`),
    title: t(`about.journey.items.${i}.title`),
    desc: t(`about.journey.items.${i}.desc`),
  })),
)

const teamMembers = computed(() =>
  [0, 1].map((i) => ({
    name: t(`about.team.members.${i}.name`),
    position: t(`about.team.members.${i}.position`),
    bio1: t(`about.team.members.${i}.bio1`),
    bio2: t(`about.team.members.${i}.bio2`),
    img: i === 0 ? '/images/mr-gan.webp' : '/images/randy-at-dji.webp',
  })),
)

const valueItems = computed(() =>
  [0, 1, 2, 3].map((i) => ({
    title: t(`about.values.items.${i}.title`),
    desc: t(`about.values.items.${i}.desc`),
  })),
)

const statItems = computed(() =>
  [0, 1, 2, 3].map((i) => ({
    title: t(`about.stats.items.${i}.title`),
    desc: t(`about.stats.items.${i}.desc`),
  })),
)

const localizedPath = computed(() => (locale.value === 'en' ? '/about' : `/${locale.value}/about`))
const baseUrl = computed(() => siteUrl.replace(/\/$/, ''))
const defaultOgImage = computed(() => `${baseUrl.value}/og-default.jpg`)

useSeoMeta({
  title: () => t('meta.about.title'),
  description: () => t('meta.about.description'),
  ogTitle: () => t('meta.about.title'),
  ogDescription: () => t('meta.about.description'),
  ogType: 'website',
  ogImage: () => defaultOgImage.value,
  twitterCard: 'summary_large_image',
  twitterTitle: () => t('meta.about.title'),
  twitterDescription: () => t('meta.about.description'),
  twitterImage: () => defaultOgImage.value
})

useHead({
  link: [
    { rel: 'canonical', href: `${baseUrl.value}${localizedPath.value}` }
  ]
})
</script>

<template>
  <div class="about-page">
    <SiteHeader :anchors="[]" quote-href="#about-cta" />

    <!-- Hero Section -->
    <section class="hero-section" id="about-hero">
      <div class="hero-image-container">
        <img
          src="/images/c500-delivery-drone/hero.png"
          alt="Partdro - About Us"
          class="hero-img"
          onerror="this.src='/images/placeholder.svg'"
        />
        <div class="hero-overlay">
          <h1 class="hero-title">{{ t('about.hero.title') }}</h1>
          <p class="hero-subtitle">{{ t('about.hero.subtitle') }}</p>
        </div>
      </div>
    </section>

    <!-- Company Introduction -->
    <section class="intro-section" id="about-intro">
      <div class="section-container">
        <div class="section-header">
          <h2 class="section-title">{{ t('about.intro.title') }}</h2>
          <p class="section-subtitle">{{ t('about.intro.subtitle') }}</p>
        </div>
        <div class="intro-content">
          <div class="intro-text">
            <p class="intro-paragraph">{{ t('about.intro.p1') }}</p>
            <p class="intro-paragraph">{{ t('about.intro.p2') }}</p>
          </div>
          <div class="intro-image">
            <img
              src="/images/y160-delivery-drone/hero.png"
              alt="Partdro drone technology"
              onerror="this.src='/images/placeholder.svg'"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Company Journey Timeline -->
    <section class="timeline-section" id="about-journey">
      <div class="section-container">
        <div class="section-header">
          <h2 class="section-title">{{ t('about.journey.title') }}</h2>
          <p class="section-subtitle">{{ t('about.journey.subtitle') }}</p>
        </div>
        <div class="timeline">
          <div
            v-for="(item, index) in journeyItems"
            :key="index"
            class="timeline-item"
          >
            <div class="timeline-logo" aria-hidden="true">
              <span class="timeline-logo-icon">🏁</span>
            </div>
            <div class="timeline-year">{{ item.year }}</div>
            <div class="timeline-content">
              <h3 class="timeline-title">{{ item.title }}</h3>
              <p class="timeline-description">{{ item.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Leadership Team -->
    <section class="team-section" id="about-team">
      <div class="section-container">
        <div class="section-header">
          <h2 class="section-title">{{ t('about.team.title') }}</h2>
          <p class="section-subtitle">{{ t('about.team.subtitle') }}</p>
        </div>
        <div class="team-grid">
          <div v-for="(m, index) in teamMembers" :key="index" class="team-card">
            <div class="team-image">
              <img
                v-if="m.img"
                :src="m.img"
                :alt="m.name"
                class="team-photo"
                onerror="this.src='/images/placeholder.svg'"
              />
              <span v-else class="team-avatar">👤</span>
            </div>
            <div class="team-info">
              <h3 class="team-name">{{ m.name }}</h3>
              <p class="team-position">{{ m.position }}</p>
              <div class="team-bio">
                <p>{{ m.bio1 }}</p>
                <p>{{ m.bio2 }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Company Values -->
    <section class="values-section" id="about-values">
      <div class="section-container">
        <div class="section-header">
          <h2 class="section-title">{{ t('about.values.title') }}</h2>
          <p class="section-subtitle">{{ t('about.values.subtitle') }}</p>
        </div>
        <div class="values-grid">
          <div class="value-card" v-for="(value, index) in valueItems" :key="index">
            <div class="value-icon" :class="`value-${index + 1}`" aria-hidden="true">
              <span class="value-icon-emoji">★</span>
            </div>
            <h3 class="value-title">{{ value.title }}</h3>
            <p class="value-description">{{ value.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Statistics -->
    <section class="stats-section" id="about-stats">
      <div class="section-container">
        <div class="section-header">
          <h2 class="section-title">{{ t('about.stats.title') }}</h2>
          <p class="section-subtitle">{{ t('about.stats.subtitle') }}</p>
        </div>
        <div class="stats-grid">
          <div class="stat-card" v-for="(stat, index) in statItems" :key="index">
            <div class="stat-icon" aria-hidden="true">
              <span class="stat-icon-emoji">📊</span>
            </div>
            <h3 class="stat-title">{{ stat.title }}</h3>
            <p class="stat-description">{{ stat.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact CTA -->
    <section class="contact-section" id="about-cta">
      <div class="section-container">
        <div class="contact-content">
          <h2 class="contact-title">{{ t('about.cta.title') }}</h2>
          <p class="contact-description">{{ t('about.cta.description') }}</p>
          <div class="contact-actions">
            <a class="btn contact-btn" :href="localePath('/contact')">
              {{ t('about.cta.contactBtn') }}
            </a>
            <a class="btn btn--ghost secondary-btn" @click="openWhatsApp">
              {{ t('about.cta.demoBtn') }}
            </a>
          </div>
          <div class="contact-info">
            <p class="contact-detail">{{ t('about.cta.email') }}</p>
            <p class="contact-detail">{{ t('about.cta.phone') }}</p>
            <p class="contact-detail">{{ t('about.cta.location') }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.about-page {
  min-height: 100vh;
  background: var(--bg);
}

.hero-section {
  position: relative;
  height: clamp(320px, 42vw, 500px);
  margin-bottom: 0;
}

.hero-image-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(17, 19, 21, 0.5), rgba(17, 19, 21, 0.05));
  display: flex;
  align-items: flex-start;
  text-align: left;
  padding: clamp(28px, 7vw, 100px);
  color: #fff;
}

.hero-title {
  max-width: 900px;
  font-family: var(--font-display, inherit);
  font-size: clamp(38px, 5.2vw, 68px);
  line-height: 1.02;
  letter-spacing: var(--pd-tracking-display, normal);
  margin: 0 0 16px;
  color: #fff;
}

.hero-subtitle {
  max-width: 650px;
  color: rgba(255, 255, 255, 0.82);
  font-size: clamp(16px, 1.7vw, 21px);
  line-height: 1.65;
  margin: 0;
}

.section-container {
  width: min(var(--container, 1240px), calc(100% - 48px));
  margin: 0 auto;
  padding: 0 24px;
}

.section-header {
  text-align: center;
  margin-bottom: clamp(28px, 4vw, 48px);
}

.section-title {
  margin: 0 0 12px;
  color: var(--text);
  font-family: var(--font-display, inherit);
  font-size: clamp(30px, 3.6vw, 44px);
  line-height: 1.06;
  letter-spacing: var(--pd-tracking-display, normal);
}

.section-subtitle {
  max-width: 68ch;
  margin-inline: auto;
  color: var(--text-mute);
  font-size: clamp(15px, 1.4vw, 18px);
  line-height: 1.7;
}

.intro-section {
  padding: clamp(54px, 7vw, 88px) 0;
  background: var(--bg-alt);
}

.intro-content {
  display: flex;
  align-items: center;
  gap: clamp(28px, 5vw, 64px);
  flex-wrap: wrap;
}

.intro-text {
  flex: 1;
  min-width: min(100%, 300px);
}

.intro-paragraph {
  color: var(--text-mute);
  font-size: clamp(15px, 1.35vw, 17px);
  line-height: 1.85;
  margin-bottom: 20px;
}

.intro-image {
  flex: 1;
  min-width: min(100%, 300px);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}

.intro-image img {
  display: block;
  width: 100%;
  max-height: 440px;
  object-fit: cover;
}

.timeline-section {
  padding: clamp(54px, 7vw, 88px) 0;
  background: var(--bg);
}

.timeline {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 40px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--line-strong);
}

.timeline-item {
  position: relative;
  margin-bottom: 40px;
  padding-left: 100px;
}

.timeline-logo {
  position: absolute;
  left: 0;
  top: 0;
  width: 80px;
  height: 80px;
  background: var(--primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 0 4px var(--bg);
  border: 4px solid var(--bg);
  z-index: 1;
}

.timeline-logo-icon {
  font-size: 32px;
  color: var(--primary-ink);
}

.timeline-year {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 80px;
  height: 20px;
  background: var(--primary);
  color: var(--primary-ink);
  border-radius: 0 0 40px 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 11px;
  text-align: center;
}

.timeline-content {
  background: var(--surface);
  padding: 25px;
  border-radius: var(--radius);
  border: 1px solid var(--line);
  border-left: 3px solid var(--primary);
  box-shadow: var(--shadow-sm);
}

.timeline-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 10px;
  font-family: var(--font-display, inherit);
}

.timeline-description {
  font-size: 16px;
  line-height: 1.6;
  color: var(--text-mute);
}

.team-section {
  padding: clamp(54px, 7vw, 88px) 0;
  background: var(--bg-alt);
}

.team-grid {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(18px, 2.4vw, 30px);
}

.team-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.team-image {
  height: 400px;
  overflow: hidden;
  background: var(--bg-alt);
  display: flex;
  align-items: center;
  justify-content: center;
}

.team-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
}

.team-avatar {
  font-size: 120px;
  color: var(--text-mute);
}

.team-info {
  padding: clamp(22px, 3vw, 36px);
  flex: 1;
  display: flex;
  flex-direction: column;
}

.team-name {
  font-size: 28px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 8px;
  font-family: var(--font-display, inherit);
}

.team-position {
  font-size: 18px;
  color: var(--primary);
  font-weight: 600;
  margin-bottom: 20px;
}

.team-bio {
  font-size: 16px;
  line-height: 1.75;
  color: var(--text-mute);
  flex: 1;
}

.team-bio p {
  margin-bottom: 15px;
}

.values-section {
  padding: clamp(54px, 7vw, 88px) 0;
  background: var(--bg);
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
}

.value-card {
  text-align: center;
  padding: clamp(26px, 3vw, 38px) 22px;
  border-radius: var(--radius-lg);
  background: var(--surface);
  border: 1px solid var(--line);
  box-shadow: var(--shadow-sm);
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.value-card:hover {
  transform: translateY(-4px);
  border-color: color-mix(in srgb, var(--primary) 42%, var(--line));
  box-shadow: var(--shadow);
}

.value-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: color-mix(in srgb, var(--primary) 11%, var(--surface));
}

.value-icon-emoji {
  font-size: 40px;
  color: var(--primary);
}

.value-title {
  font-family: var(--font-display, inherit);
  font-size: 20px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 12px;
}

.value-description {
  font-size: 16px;
  line-height: 1.5;
  color: var(--text-mute);
}

.stats-section {
  padding: clamp(54px, 7vw, 88px) 0;
  background: var(--bg-alt);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(14px, 2vw, 24px);
  max-width: 1200px;
  margin: 0 auto;
}

.stat-card {
  background: var(--surface);
  border-radius: var(--radius-lg);
  padding: clamp(22px, 2.6vw, 32px) 18px;
  text-align: center;
  border: 1px solid var(--line);
  box-shadow: var(--shadow-sm);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow);
}

.stat-icon {
  margin-bottom: 16px;
}

.stat-icon-emoji {
  font-size: 48px;
  color: var(--primary);
}

.stat-title {
  font-family: var(--font-display, inherit);
  font-size: 20px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 12px;
}

.stat-description {
  font-size: 14px;
  color: var(--text-mute);
  line-height: 1.6;
}

.contact-section {
  padding: clamp(54px, 7vw, 88px) 24px;
  background: var(--bg);
}

.contact-content {
  max-width: 1120px;
  margin: 0 auto;
  padding: clamp(34px, 5vw, 64px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: var(--radius-lg);
  background: radial-gradient(circle at 90% 0%, rgba(255, 106, 26, 0.18), transparent 36%), linear-gradient(125deg, #111315, #202426);
  box-shadow: var(--shadow-sm);
  color: #fff;
  text-align: center;
}

.contact-title {
  color: #fff;
  font-family: var(--font-display, inherit);
  font-size: clamp(30px, 4vw, 46px);
  margin: 0 0 12px;
}

.contact-description {
  color: rgba(248, 247, 244, 0.72);
  margin: 0 auto 24px;
  max-width: 680px;
  line-height: 1.75;
  font-size: 17px;
}

.contact-actions {
  display: flex;
  gap: 14px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.contact-btn {
  background: var(--primary) !important;
  border-color: var(--primary) !important;
  color: #fff !important;
}

.secondary-btn {
  background: transparent !important;
  border-color: rgba(255, 255, 255, 0.28) !important;
  color: #fff !important;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: rgba(248, 247, 244, 0.72);
}

.contact-detail {
  margin: 0;
  font-size: 15px;
}

@media (max-width: 900px) {
  .team-grid {
    grid-template-columns: 1fr;
    max-width: 680px;
  }
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .hero-section {
    height: 360px;
  }
  .hero-overlay {
    padding: 24px;
  }
  .hero-title {
    font-size: clamp(32px, 9vw, 44px);
  }
  .section-container {
    width: calc(100% - 32px);
  }
  .intro-section, .timeline-section, .team-section, .values-section, .stats-section {
    padding: 52px 0;
  }
  .team-grid, .values-grid, .stats-grid {
    grid-template-columns: 1fr;
  }
  .team-image {
    height: 280px;
  }
  .contact-content {
    padding: 30px 22px;
  }
}
</style>
