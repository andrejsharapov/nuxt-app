import { appMeta, appColors } from './config/app'
import { allDynamicPages } from './lib/routes'
import { locales, defaultLocale } from './locales/i18n'

export default {
  server: {
    port: 8080,
    host: '0.0.0.0',
  },
  ssr: false,
  target: 'static',
  telemetry: true,
  loading: '~/components/loading.vue',
  buildModules: [
    '@nuxtjs/vuetify',
    '@nuxt/components',
    '@nuxtjs/html-validator',
    '@nuxtjs/eslint-module',
    '@nuxtjs/stylelint-module',
    '@nuxtjs/svg',
    '@nuxtjs/style-resources',
    '@nuxtjs/google-analytics',
  ],
  modules: [
    'cookie-universal-nuxt',
    '@nuxtjs/axios',
    '@nuxt/content',
    '@nuxtjs/google-fonts',
    '@nuxtjs/markdownit',
    'nuxt-i18n',
    '@nuxtjs/pwa',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    '@nuxtjs/gtm',
    '@nuxtjs/yandex-metrika',
  ],
  plugins: [
    { src: '~/plugins/locales' },
    { src: '~/plugins/vue-notifications-server', mode: 'server' },
    { src: '~/plugins/vue-notifications-client', mode: 'client' },
    { src: '~/plugins/vue-perfect-scrollbar' },
    { src: '~/plugins/markdown-theme-prism' },
    { src: '~/plugins/vue-cookieconsent' },
    { src: '~/plugins/vue-clipboard' },
    { src: '~/plugins/vue-disqus' },
    { src: '~/plugins/vue-box-shadows' },
    { src: '~/plugins/theme.client.js', mode: 'client' },
    { src: '~/plugins/yandex-in-image.client.js', mode: 'client' },
  ],
  vuetify: {
    customVariables: ['~/assets/variables.scss'],
    defaultAssets: false,
    optionsPath: '~/plugins/vuetify-options.js', // frameworkOptions
    treeShake: true,
  },
  head: {
    title: appMeta.app[defaultLocale].title,
    meta: [
      {
        hid: 'title',
        name: 'title',
        property: 'title',
        content: appMeta.app[defaultLocale].title,
      },
      {
        hid: 'twitter:title',
        name: 'twitter:title',
        content: appMeta.host.name,
      },
      {
        hid: 'twitter:image',
        name: 'twitter:image',
        content: appMeta.host.url + appMeta.app.share,
      },
      {
        hid: 'twitter:url',
        name: 'twitter:url',
        content: appMeta.app.twitter,
      },
    ],
    link: [
      {
        rel: 'icon',
        type: 'image/x-icon',
        href: '/favicon.ico',
        hid: 'icon-favicon',
      },
      { rel: 'image_src', href: appMeta.host.url + appMeta.app.share },
      { rel: 'dns-prefetch', href: 'https://images.unsplash.com' },
    ],
  },
  i18n: {
    locales,
    defaultLocale,
    strategy: 'prefix_except_default',
    lazy: true,
    langDir: 'locales/',
    detectBrowserLanguage: false,
    vueI18n: {
      fallbackLocale: defaultLocale,
    },
    seo: true,
    baseUrl: `${appMeta.host.url}`,
  },
  pwa: {
    meta: {
      lang: false,
      canonical: false,
      author: appMeta.app.en.author.name,
      name: appMeta.app.en.author.name,
      viewport:
        'width=device-width, initial-scale=1, maximum-scale=5, user-scalable=1',
      nativeUI: true,
      ogHost: appMeta.host.name,
      ogImage: {
        path: appMeta.host.url + appMeta.app.share,
        width: 1200,
        height: 630,
        type: 'image/jpg',
      },
      theme_color: appColors.default,
      twitterCard: 'summary_large_image',
      twitterSite: appMeta.app.twitter,
    },
    icon: {
      source: 'static/icon.png',
      fileName: 'app-icon.png',
      sizes: [32, 64, 76, 120, 144, 152, 167, 180, 192, 384, 512],
    },
    manifest: {
      lang: 'en',
      background_color: appColors.default,
      display: 'standalone',
      icons: [64, 76, 120, 144, 152, 167, 180, 192, 384, 512],
      name: appMeta.app.en.author.name,
      short_name: `${appMeta.app.short}`,
      theme_color: appColors.default,
      useWebmanifestExtension: true,
    },
    workbox: {
      cleanupOutdatedCaches: true,
    },
  },
  script: [
    {
      hid: 'yandex-rtb-init',
      innerHTML: 'window.yaContextCb = window.yaContextCb || [];',
      type: 'text/javascript',
      charset: 'utf-8',
    },
    {
      hid: 'yandex-rtb-loader',
      src: 'https://yandex.ru/ads/system/context.js',
      async: true,
    },
  ],
  __dangerouslyDisableSanitizersByTagID: {
    'yandex-rtb-init': ['innerHTML'],
  },
  yandexMetrika: {
    id: 70815118,
    accurateTrackBounce: true,
    clickmap: true,
    trackHash: true,
    trackLinks: true,
    webvisor: true,
  },
  router: {
    trailingSlash: true,
    middleware: [
      //
      'strict-locale-detect',
      'legacy-ru-redirect',
    ],
  },
  sitemap: {
    hostname: `${appMeta.host.url}`,
    gzip: true,
    exclude: [
      '/test',
      '/en/test',
      'articles',
      'en/articles',
      'conferences',
      'en/conferences',
      'podcasts',
      'en/podcasts',
      'interviews',
      'en/interviews',
      'guest-live-streams',
      'en/guest-live-streams',
      'works',
      'en/works',
      // 'pricing',
      'en/pricing',
    ],
  },
  robots: {
    UserAgent: '*',
    // Disallow: '/',
    Host: `${appMeta.host.url}`,
    Sitemap: `${appMeta.host.url}/sitemap.xml`,
  },
  gtm: {
    id: 'GTM-MTQTSSX',
    enabled: true,
  },
  googleAnalytics: {
    id: 'UA-186185621-1',
    checkDuplicatedScript: true,
  },
  googleFonts: {
    prefetch: true,
    families: {
      Commissioner: [300, 400, 500, 700, 900],
      Manrope: [400, 500, 700],
      'Montserrat+Alternates': {
        wght: [400, 500, 700, 900],
        ital: [400],
      },
      Raleway: {
        wght: [300, 400, 500, 700, 900],
        ital: [400, 500],
      },
    },
  },
  styleResources: {
    css: '~/assets/css/utils/*.css',
    scss: '~/assets/sass/utils/*.scss',
  },
  css: [
    { src: '~/assets/css/app' },
    { src: '~/assets/stylus/resets', lang: 'styl' },
    { src: '~/assets/css/theme/light' },
    { src: '~/assets/css/theme/dark' },
    { src: '~/assets/sass/extends/nuxt-content', lang: 'sass' },
    { src: '~/assets/sass/extends/card-image', lang: 'scss' },
    { src: '~/assets/sass/extends/vuetify-css-grid', lang: 'sass' },
  ],
  htmlValidator: {
    usePrettier: true,
    options: {
      rules: {
        'attribute-empty-style': 'off',
        'element-permitted-content': 'off',
        'element-required-attributes': 'off',
      },
    },
  },
  axios: {},
  content: {
    dir: 'api/',
    liveEdit: true,
    markdown: {
      prism: {
        theme: false,
      },
    },
  },
  markdownit: {
    preset: 'default',
    html: true,
    linkify: true,
    breaks: true,
    use: ['markdown-it-div', 'markdown-it-attrs'],
    injected: true,
    xhtmlOut: true,
    // langPrefix: 'language-',
  },
  components: [
    { path: '~/components/components/', prefix: 's' },
    { path: '~/components/components/back-image/', prefix: 's-back' },
    { path: '~/components/fishes/', prefix: 's-fish' },
    { path: '~/components/global/', prefix: 's' },
    { path: '~/components/layouts/', prefix: 's-layout' },
    { path: '~/components/pages/', prefix: 's-pages' },
    { path: '~/components/pages/articles/', prefix: 's-articles' },
    { path: '~/components/charts/', prefix: 's-chart' },
    '~/components/',
  ],
  env: {
    LAST_COMMIT_REF: process.env.LAST_COMMIT_REF,
    LAST_COMMIT_DATE: process.env.LAST_COMMIT_DATE,
  },
  build: {
    // extend(config, { isDev, isClient }) {
    //   if (isDev && isClient) { }
    // },
    // analyze: true,
    devtools: true,
    extractCSS: true,
    babel: {
      compact: true,
    },
    postcss: {
      plugins: {
        'postcss-custom-media': {},
        'postcss-hexrgba': {},
        'postcss-mixins': {},
        'postcss-nested': {},
        'postcss-responsive-type': {},
        'postcss-sorting': {},
        'postcss-url': {},
        'postcss-utilities': {},
      },
      preset: {
        features: {
          'nesting-rules': true,
          'custom-media-queries': true,
        },
      },
    },
  },
  generate: {
    dir: 'dist',
    fallback: true,
    routes: allDynamicPages(),
    subFolders: true,
  },
}
