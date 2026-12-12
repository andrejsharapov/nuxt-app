import { localeCodes } from '../locales/i18n'

const langs = localeCodes

// Сортировка по алфавиту

// Design
// const desApp = []

const desEmail = [
  //
  'email-im-kosmetik',
  'email-lamoda',
  'email-ostin',
]

const desLogo = [
  'logo-angel-wings',
  'logo-bullking',
  'logo-click',
  'logo-doors',
  'logo-eleganto',
  'logo-photofood',
  'logo-progbooks',
  'logo-rpn-sphere',
  'logo-rpn-sphere-blue',
  'logo-wine',
]

const desQuiz = [
  //
  'quiz-coffee',
  'quiz-nutitravel',
]

const desWebsite = [
  'design-christmas-agency',
  'design-alpari',
  'design-cactus',
  'design-forest-fi',
  'design-nuti-travel',
  'design-sk-design',
  'design-unicorn-school',
]

// Development
const devSite = [
  'develop-landing-ecology',
  'develop-transfer-rpn-sphere',
  'redesign-lab-ccha',
  'redesign-lab-ric',
  'redesign-ngbezopasnost',
]

const devBanner = [
  'advertising-240x400',
  'alpari-728x90',
  'chatovod-240x400',
  'gk-rte-240x400',
  'looking-for-a-job-240x400',
  'ucalc-240x400',
  'ucalc-728x90',
]

// const devEmail = []

const buildRoutes = (section, pages) =>
  langs.flatMap((lang) =>
    pages.map((page) => `/${lang}/cases/${section}/${page}/`)
  )

// export const casesDesignApp = () => buildRoutes('design/apps', desApp)
export const casesDesignEmail = () => buildRoutes('design/email', desEmail)
export const casesDesignLogo = () => buildRoutes('design/logo', desLogo)
export const casesDesignQuiz = () => buildRoutes('design/quiz', desQuiz)
export const casesDesignWebsite = () =>
  buildRoutes('design/websites', desWebsite)

export const casesDevBanners = () => buildRoutes('dev/banners', devBanner)
// export const casesDevEmail = () => buildRoutes('dev/email', devEmail)
export const casesDevWebsite = () => buildRoutes('dev/websites', devSite)

export const allDynamicPages = () => [
  // ...casesDesignApp(),
  ...casesDesignEmail(),
  ...casesDesignLogo(),
  ...casesDesignQuiz(),
  ...casesDesignWebsite(),
  ...casesDevBanners(),
  // ...casesDevEmail(),
  ...casesDevWebsite(),
]
