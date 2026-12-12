import designWebsite from './design-website'
import development from './development'
import designArt from './design-art'
import modeling from './modeling'
import print from './print'
import promotion from './promotion'
import outdoor from './outdoor'
import games from './games'
import branding from './branding'

// Справочник категорий. Порядок = порядок чипов в UI.
export const categories = [
  { cat: 900, value: 'branding', text: 'Branding' },
  { cat: 100, value: 'design-website', text: 'Дизайн сайтов' },
  { cat: 200, value: 'development', text: 'Разработка сайтов' },
  { cat: 300, value: 'promotion', text: 'Реклама и Маркетинг' },
  { cat: 400, value: 'outdoor', text: 'Наружная реклама' },
  { cat: 500, value: 'print', text: 'Полиграфия' },
  { cat: 600, value: 'design-art', text: 'Дизайн и Арт' },
  { cat: 700, value: 'modeling', text: '3D-моделирование' },
  { cat: 800, value: 'games', text: 'Разработка игр' },
]

export const allServices = [
  ...branding,
  ...designWebsite,
  ...development,
  ...promotion,
  ...outdoor,
  ...print,
  ...designArt,
  ...modeling,
  ...games,
].filter((el) => !el.hidden)

export const headers = [
  { text: 'Услуга', value: 'title', sortable: true },
  { text: 'Категория', value: 'categoryTitle', sortable: false },
  { text: 'Стоимость (руб.)', value: 'price.cost', sortable: true },
  { text: 'Сроки (сутки)', value: 'deadline', sortable: false },
  { text: '', value: 'data-table-expand', sortable: false },
]

export const pricingServicesRu = () => ({
  headers,
  categories,
  list: allServices,
})
