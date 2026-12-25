const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://droneworld.tech'

// 301 map: legacy live-site product URLs -> new app slugs (applied per locale prefix)
const redirectMap: Record<string, string> = {
  '/products/c500-partdro-eavision': '/products/c500',
  '/products/c500-delivery-drone': '/products/c500',
  '/products/u15-multi-mission-drone': '/products/u15',
  '/products/vf50p-long-endurance-vtol-uav': '/products/vf50p',
  '/products/airlink-p39-drone-ground-station': '/products',
  '/products/aq600-multispectral-camera': '/products',
  '/products/b100p-industrial-drone': '/products',
  '/products/c15': '/products',
  '/products/chcnav-alphaair-10-lightweight-uav-lidar-rgb-system': '/products',
  '/products/d10-multi-rotor-drone': '/products',
  '/products/d50r': '/products',
  '/products/d60-multi-rotor-drone': '/products',
  '/products/d900-integrated-reconnaissance-and-strike-drone': '/products',
  '/products/d1200-integrated-reconnaissance-and-strike-drone': '/products',
  '/products/d2000-transport-drone': '/products',
  '/products/feima-d20-multi-mission-drone': '/products',
  '/products/feima-v10-multi-mission-uav': '/products',
  '/products/fimi-x8-mini-v2': '/products',
  '/products/fimi-x8t-v640': '/products',
  '/products/fp800-agricultural-drone': '/products',
  '/products/hexacopter-f1200': '/products',
  '/products/hexacopter-f1800': '/products',
  '/products/hexacopter-f1800pro': '/products',
  '/products/hexacopter-f2000': '/products',
  '/products/jolidar-120-ultimate-uav-lidar-system': '/products',
  '/products/ly-150pro-150max-heavy-lift-multifunctional-drone': '/products',
  '/products/p39-drone-ground-station': '/products',
  '/products/quadcopter-drone-d1800': '/products',
  '/products/slam100-handheld-lidar-scanner': '/products',
  '/products/t900-mini-t05-dual-serial-data-radio': '/products',
  '/products/ts-a8-military-octocopter-tethered-drone-system': '/products',
  '/products/ts-a12-heavy-duty-military-tethered-drone-system': '/products',
  '/products/ts-x12-tethered-drone-system': '/products',
  '/products/txc-3k-multispectral-target-recognition-tracking-system': '/products',
  '/products/ztx65-tethered-drone-system': '/products',
  '/products/ztx260-tethered-drone-system': '/products',
  '/products/zv150p-hybrid-composite-wing-uav-system': '/products',
  '/products/zy-e4-tethered-drone-lighting-system': '/products',
  '/products/zy-gz140-coaxial-dual-rotor-drone-system': '/products'
}
const localePrefixes = ['', '/fr', '/de', '/es', '/pt', '/ar']
const routeRules: Record<string, { redirect: { to: string; statusCode: 301 } }> = {}
for (const [from, to] of Object.entries(redirectMap)) {
  for (const prefix of localePrefixes) {
    routeRules[`${prefix}${from}`] = { redirect: { to: `${prefix}${to}`, statusCode: 301 } }
  }
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  nitro: {
    preset: 'cloudflare-pages'
  },
  routeRules,
  app: {
    head: {
      meta: [
        { name: 'theme-color', content: '#0D0D0D' },
        { name: 'msapplication-TileColor', content: '#0D0D0D' },
        { name: 'msapplication-config', content: '/browserconfig.xml' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap'
        },
        { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' }
      ]
    }
  },
  modules: ['@nuxt/scripts', '@nuxtjs/i18n', '@nuxtjs/robots', '@nuxtjs/sitemap', '@sidebase/nuxt-auth'],

  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    baseUrl: siteUrl,
    restructureDir: 'app',
    langDir: 'locales',
    locales: [
      { code: 'en', language: 'en-US', dir: 'ltr', name: 'English', file: 'en.json' },
      { code: 'fr', language: 'fr-FR', dir: 'ltr', name: 'Français', file: 'fr.json' },
      { code: 'de', language: 'de-DE', dir: 'ltr', name: 'Deutsch', file: 'de.json' },
      { code: 'es', language: 'es-ES', dir: 'ltr', name: 'Español', file: 'es.json' },
      { code: 'pt', language: 'pt-PT', dir: 'ltr', name: 'Português', file: 'pt.json' },
      { code: 'ar', language: 'ar', dir: 'rtl', name: 'العربية', file: 'ar.json' }
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root'
    }
  },

  sitemap: {
    siteUrl,
    autoLastmod: true,
    sources: ['/api/content/sitemap-urls']
  },

  robots: {
    siteUrl,
    sitemap: '/sitemap.xml'
  },

  scripts: {
    registry: {
      googleTagManager: {
        id: 'GTM-KJ7GJ3V5',
        trigger: 'onNuxtReady'
      }
    }
  },

  auth: {
    provider: {
      type: 'authjs',
      trustHost: true,
      defaultProvider: 'google'
    },
    globalAppMiddleware: false
  },

  runtimeConfig: {
    supabaseUrl: '',
    supabaseSecretKey: '',
    auth: {
      secret: ''
    },
    oauth: {
      google: {
        clientId: '',
        clientSecret: ''
      }
    },
    public: {
      siteUrl,
      brandLogoUrl: '/droneworld_logo.png',
      brandMarkUrl: '/droneworld_favicon.png'
    }
  }
})