<script setup lang="ts">
import BrandLogo from './BrandLogo.vue'
const { t } = useI18n()
const localePath = useLocalePath()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <section class="footer-cta">
      <div class="container">
        <div class="cta-card">
          <div class="cta-card__copy">
            <div class="cta-eyebrow">{{ t('footer.cta.eyebrow') }}</div>
            <h2 class="cta-card__title">{{ t('footer.cta.title') }}</h2>
            <p class="cta-card__text">{{ t('footer.cta.text') }}</p>
          </div>
          <div class="cta-card__actions">
            <a class="btn" :href="`${localePath('/')}#home-quote`">
              {{ t('nav.quoteCta') }}
            </a>
            <NuxtLink class="btn btn--ghost cta-btn--on-dark" :to="localePath('/products')">
              {{ t('footer.cta.visit') }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <div class="footer">
      <div class="container">
        <div class="footer__grid">
          <div class="footer__col">
            <NuxtLink :to="localePath('/')" class="footer__logo" :aria-label="t('brand.home')">
              <BrandLogo variant="full" on-dark />
            </NuxtLink>
            <p class="footer__statement">{{ t('footer.statement') }}</p>
          </div>

          <div class="footer__col">
            <h4 class="footer__title">{{ t('footer.explore') }}</h4>
            <ul>
              <li><NuxtLink :to="localePath('/products')">{{ t('footer.products') }}</NuxtLink></li>
              <li><NuxtLink :to="localePath('/solutions/facade-cleaning')">{{ t('footer.solutions') }}</NuxtLink></li>
              <li><NuxtLink :to="localePath('/cases')">{{ t('nav.cases') }}</NuxtLink></li>
            </ul>
          </div>

          <div class="footer__col">
            <h4 class="footer__title">{{ t('footer.support') }}</h4>
            <ul>
              <li><NuxtLink :to="localePath('/documents')">{{ t('footer.documents') }}</NuxtLink></li>
              <li><NuxtLink :to="localePath('/contact')">{{ t('nav.contact') }}</NuxtLink></li>
            </ul>
          </div>

          <div class="footer__col">
            <h4 class="footer__title">{{ t('footer.company') }}</h4>
            <ul>
              <li><NuxtLink :to="localePath('/about')">{{ t('footer.about') }}</NuxtLink></li>
              <li><NuxtLink :to="localePath('/news')">{{ t('footer.news') }}</NuxtLink></li>
            </ul>
          </div>

          <div class="footer__col">
            <h4 class="footer__title">{{ t('contact.title') }}</h4>
            <ul class="footer__contact-list">
              <li>
                <span class="footer__contact-label">{{ t('footer.contactLabels.phone') }}</span>
                <a :href="'tel:' + t('footer.contact.phone')">{{ t('footer.contact.phone') }}</a>
              </li>
              <li>
                <span class="footer__contact-label">{{ t('footer.contactLabels.email') }}</span>
                <a :href="'mailto:' + t('footer.contact.email')">{{ t('footer.contact.email') }}</a>
              </li>
              <li>
                <span class="footer__contact-label">{{ t('footer.contactLabels.location') }}</span>
                {{ t('footer.contact.address') }}
              </li>
            </ul>
          </div>
        </div>

        <div class="footer__bottom">
          <p>{{ t('footer.copyright', { year }) }}</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background: var(--bg-deep);
  color: var(--brand-white);
}

.footer-cta {
  padding-block: clamp(56px, 8vw, 96px);
  border-block-end: 1px solid var(--brand-graphite);
}

.cta-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 36px;
  flex-wrap: wrap;
  padding: clamp(28px, 4vw, 56px);
  border: 1px solid var(--brand-graphite);
  border-radius: var(--radius);
  background: var(--brand-graphite);
}

.cta-card__copy {
  flex: 1 1 440px;
}

.cta-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--brand-fog);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.cta-eyebrow::before {
  content: "";
  width: 26px;
  height: 2px;
  background: var(--primary);
  display: block;
}

.cta-card__title {
  margin-block-start: 14px;
  color: var(--brand-white);
  font-size: clamp(1.7rem, 3.2vw, 2.6rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
  font-weight: 600;
}

.cta-card__text {
  margin-block-start: 12px;
  color: var(--brand-fog);
  max-width: 640px;
  font-size: 1.02rem;
  line-height: 1.7;
}

.cta-card__actions {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  flex: 0 1 auto;
}

.cta-btn--on-dark {
  --btn-fg: var(--brand-white);
  border-color: rgba(255, 255, 255, 0.4);
}

.cta-btn--on-dark:hover {
  --btn-bg: rgba(255, 255, 255, 0.1);
  border-color: var(--primary);
  box-shadow: none;
}

.footer {
  padding-block: 48px 28px;
}

.footer__grid {
  display: grid;
  grid-template-columns: 1.5fr repeat(4, minmax(0, 1fr));
  gap: 32px;
}

.footer__col {
  min-width: 0;
}

.footer__logo {
  display: inline-flex;
  margin-block-end: 20px;
}

.footer__statement {
  max-width: 40ch;
  color: var(--brand-fog);
  font-size: 0.88rem;
  line-height: 1.75;
}

.footer__title {
  margin-block: 8px 16px;
  color: var(--brand-fog);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.footer__col ul {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer__col li,
.footer__col a {
  color: var(--brand-fog);
  font-size: 0.86rem;
  overflow-wrap: anywhere;
}

.footer__col a:hover {
  color: var(--brand-white);
}

.footer__contact-list li {
  display: grid;
  gap: 4px;
}

.footer__contact-label {
  color: var(--brand-fog);
  font-size: 0.72rem;
  opacity: 0.72;
}

.footer__bottom {
  margin-block-start: 40px;
  padding-block-start: 20px;
  border-block-start: 1px solid var(--brand-graphite);
  color: var(--brand-fog);
  font-size: 0.72rem;
}

:lang(ar) .footer__title,
:lang(ar) .cta-eyebrow {
  letter-spacing: 0;
  text-transform: none;
}

@media (max-width: 992px) {
  .footer__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .cta-card {
    flex-direction: column;
    align-items: flex-start;
  }

  .cta-card__actions {
    width: 100%;
  }
}

@media (max-width: 576px) {
  .footer__grid {
    grid-template-columns: 1fr;
  }

  .cta-card {
    gap: 24px;
  }

  .cta-card__actions {
    flex-direction: column;
    width: 100%;
  }

  .cta-card__actions .btn {
    width: 100%;
  }
}
</style>
