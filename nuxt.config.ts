import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  modules: [
    '@nuxt/ui',
    '@nuxtjs/google-fonts',
    '@vueuse/nuxt',
  ],

  googleFonts: {
    families: {
      Outfit: [300, 400, 500, 600, 700, 800, 900],
      Inter: [300, 400, 500, 600, 700, 800],
      'Noto Sans Thai': [300, 400, 500, 600, 700],
    },
    display: 'swap',
    preload: true,
  },

  css: ['~/assets/css/main.css'],

  colorMode: {
    preference: 'light',
    fallback: 'light',
    classSuffix: '',
  },

  app: {
    head: {
      title: 'Keenix — ระบบบริหารจัดการคลินิกแบบครบวงจร',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'จัดการนัดหมาย ข้อมูลคนไข้ บัญชีการเงิน และสต็อกสินค้า ทั้งหมดในระบบเดียว สำหรับคลินิกความงาม ทันตกรรม และสัตวแพทย์',
        },
        { property: 'og:title', content: 'Keenix — All-in-One Clinic Management' },
        { property: 'og:type', content: 'website' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  devtools: { enabled: true },

  vite: {
    server: {
      allowedHosts: true,
    },
  },

  typescript: {
    strict: false,
  },
})
