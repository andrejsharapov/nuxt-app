<template lang="pug">
v-app(v-resize='onResize')
  //- v-system-bar(absolute, color='warning')
  //-   .text-caption.white--text

  //- SECTION[epic=layout] HEADER
  v-app-bar(
    app,
    :clipped-left='clipped',
    fixed,
    :flat='!clipped',
    :hide-on-scroll='!clipped'
  )
    nuxt-link.mr-3(v-if='$vuetify.breakpoint.xs', :to='localePath("/")')
      img(
        src='~/assets/images/app-logo.svg?data',
        :alt='$t("host.name")',
        width='40',
        height='40'
      )
    s-layout-navbar-prepend.ml-n4(
      v-if='$vuetify.breakpoint.smAndUp && (clipped || !drawer)'
    )

    v-tooltip(v-if='$vuetify.breakpoint.mdAndUp', bottom)
      template(#activator='{ on: sidebar }')
        v-btn(
          icon,
          v-on='{ ...sidebar }',
          :class='{ "order-4": rightPosition === 0 }',
          :aria-label='$t("site.navbar.name")'
          @click.stop='drawer = !drawer'
        )
          v-icon {{ drawer ? mdiSegment : mdiSortVariant }}
      span {{ $t("site.navbar.name") }}

    v-spacer(
      v-if="$vuetify.breakpoint.smAndDown"
      :class='{ "order-1": rightPosition === 0 }')
    
    lazy-s-layout-recent-projects(:class='{ "order-2": rightPosition === 0 }')
    lazy-s-layout-job-offer(:class='{ "order-3": rightPosition === 0 }')

    v-tooltip(bottom)
      template(#activator='{ on: telegram }')
        v-btn.d-grid.place-items-center.mx-2(
          v-if='$i18n.locale === "ru"',
          icon,
          dark,
          color='blue',
          href='https://t.me/andrejsharapov',
          target='_blank',
          rel='noopener noreferrer',
          aria-label='Написать в телеграм'
          :class='{ "order-1": rightPosition === 0 }',
          v-on='telegram'
        )
          v-icon $telegramOutline
      span Написать в телеграм

    v-spacer(:class='{ "order-4": rightPosition === 0 }')
    
    v-tooltip(left)
      template(#activator='{ on: settings }')
        v-btn(
          icon,
          :aria-label='$t("app.appearance.name")'
          :class='{ "order-0": rightPosition === 0 }',
          v-on='settings',
          @click.stop='rightDrawer = !rightDrawer'
        )
          v-icon {{ mdiCogOutline }}
      span {{ $t("app.appearance.name") }}
  //- /SECTION

  //- SECTION[epic=layout] NAVIGATION
  s-layout-navbar-bottom(
    v-if='$vuetify.breakpoint.smAndDown',
    :navbar='navbarBottom'
  )
  v-navigation-drawer.layout__navbar(
    v-else,
    v-model='drawer',
    :mini-variant='miniVariant',
    :clipped='clipped',
    app,
    fixed,
    floating,
    :right='!right'
  )
    template(#prepend)
      s-layout-navbar-prepend(v-if='!clipped')

    perfect-scrollbar
      lazy-s-layout-navbar-list(:mini-variant='miniVariant', :navbar='navbar')
  //- /SECTION

  //- SECTION[epic=layout] MAIN
  v-main
    nuxt
  //- /SECTION

  //- SECTION[epic=layout] RIGHT NAVIGATION
  v-navigation-drawer.right-navigation.layout__navbar(
    v-model='rightDrawer',
    :right='right',
    fixed,
    app,
    tag='aside',
    width='300',
    :class='{ "right-navigation__left": !right }'
  )
    template(#prepend)
      v-toolbar.text-h6.font-weight-medium.text--primary(flat)
        | {{ $t("app.appearance.name") }}
        v-spacer
        v-btn(icon, @click='rightDrawer = !rightDrawer')
          v-icon $mdiClose
      v-divider

    perfect-scrollbar
      v-container
        //- ANCHOR LANG
        .mb-2
          v-list-item-title.mb-2.font-weight-bold
            v-icon(left) {{ mdiTranslate }}
            | {{ $t("app.lang.name") }}

          v-list-item-group.row.row--dense.mx-0(
            :value='$i18n.locale',
            mandatory,
            active-class='primary white--text'
          )
            v-row.ma-0(dense)
              v-col(cols='6')
                v-list-item.align-center.justify-space-between.rounded.hidden(
                  value='ru',
                  @click='switchLocale("ru")'
                )
                  .text-body-2.font-weight-medium {{ $t("app.lang.ru") }}

              v-col(cols='6')
                v-list-item.align-center.justify-space-between.rounded.hidden(
                  value='en',
                  @click='switchLocale("en")'
                )
                  .text-body-2.font-weight-medium {{ $t("app.lang.en") }}

        //- ANCHOR THEMES
        v-divider.my-4(inset)
        v-list-item-title.mb-2.font-weight-bold
          v-icon(left) {{ mdiThemeLightDark }}
          | {{ $t("app.themes.name") }}
        lazy-s-color-mode-picker

        //- ANCHOR HEADER
        v-divider.my-4(inset)
        v-list-item-title.mb-2.font-weight-bold
          v-icon(left) {{ mdiPageLayoutHeader }}
          | {{ $t("site.header.name") }}

        v-list-item-group.row.row--dense.mx-0(
          mandatory,
          active-class='primary white--text'
        )
          v-row.ma-0(dense)
            v-col(cols='6')
              v-list-item.align-center.justify-space-between.rounded.hidden(
                @click.stop='clipped = false'
              )
                .text-body-2.font-weight-medium {{ $t("site.header.scroll") }}
                v-icon.ml-2 {{ mdiTableRowRemove }}

            v-col(cols='6')
              v-list-item.align-center.justify-space-between.rounded.hidden(
                @click.stop='clipped = true'
              )
                .text-body-2.font-weight-medium {{ $t("site.header.sticky") }}
                v-icon.ml-2 {{ mdiTableRow }}

        //- ANCHOR NAVIGATION
        template(v-if='$vuetify.breakpoint.mdAndUp')
          v-divider.my-4(inset)
          v-list-item-title.mb-2.font-weight-bold
            v-icon(left) {{ mdiPageLayoutSidebarLeft }}
            | {{ $t("site.navbar.name") }}

          v-list-item-group.row.row--dense.mx-0(
            mandatory,
            active-class='primary white--text'
          )
            v-row.ma-0(dense)
              v-col(cols='6')
                v-list-item.align-center.justify-space-between.rounded.hidden(
                  @click.stop='miniVariant = false'
                )
                  .text-body-2.font-weight-medium {{ $t("size.full") }}
                  v-icon.ml-2 {{ mdiArrowExpandHorizontal }}

              v-col(cols='6')
                v-list-item.align-center.justify-space-between.rounded.hidden(
                  @click.stop='miniVariant = true'
                )
                  .text-body-2.font-weight-medium {{ $t("size.mini") }}
                  v-icon.ml-2 {{ mdiArrowCollapseHorizontal }}

        //- ANCHOR POSITION NAVBAR
        .d-none
          v-divider.my-4(inset)
          v-list-item-title.mb-2.font-weight-bold
            v-icon(left) {{ mdiPageLayoutSidebarRight }}
            | {{ $t("site.navbar.right") }}

          v-list-item-group.row.row--dense.mx-0(
            v-model='rightPosition',
            mandatory,
            active-class='primary white--text'
          )
            v-row.ma-0(dense)
              v-col(cols='6')
                v-list-item.align-center.justify-space-between.rounded.hidden(
                  @click.native='right = false'
                )
                  v-list-item-title {{ $tc("position.left", 1) }}
                  v-icon(right) {{ mdiTableColumnPlusAfter }}

              v-col(cols='6')
                v-list-item.align-center.justify-space-between.rounded.hidden(
                  @click.native='right = true'
                )
                  v-list-item-title {{ $tc("position.right", 1) }}
                  v-icon(right) {{ mdiTableColumnPlusBefore }}
  //- /SECTION

  //- SECTION[epic=layout] FOOTER
  s-layout-footer(
    :mini-variant='miniVariant',
    :drawer='drawer',
    :right-drawer='rightDrawer',
    :position='rightPosition'
  )
  //- /SECTION

  v-fab-transition(v-if='$vuetify.breakpoint.mdAndUp')
    v-btn(
      v-show='goToTop',
      v-scroll='onScroll',
      fixed,
      bottom,
      right,
      fab,
      dark,
      color='primary',
      @click='toTop'
    )
      v-icon {{ mdiArrowUpBoldOutline }}

  //- lazy-s-chat
  lazy-s-cookie-box

  notifications(group='translation', position='bottom right')
  notifications(group='copy-to-clipboard', position='top center')
  notifications(group='case-switch-dates', position='top right')
  notifications(group='skillset-item', position='bottom center')
</template>

<script>
import {
  mdiSortVariant,
  mdiSegment,
  mdiArrowUpBoldOutline,
  mdiCogOutline,
  mdiTranslate,
  mdiThemeLightDark,
  mdiPageLayoutHeader,
  mdiPageLayoutSidebarLeft,
  mdiPageLayoutSidebarRight,
  mdiArrowExpandHorizontal,
  mdiArrowCollapseHorizontal,
  mdiTableColumnPlusBefore,
  mdiTableColumnPlusAfter,
  mdiTableRow,
  mdiTableRowRemove,
} from '@mdi/js'

export default {
  name: 'LayoutDefault',
  data() {
    return {
      windowSize: {
        x: 0,
        y: 0,
      },
      clipped: false,
      drawer: false,
      fixed: false,
      miniVariant: false,
      right: true,
      rightDrawer: false,
      goToTop: false,
      rightPosition: 1,
      mdiSortVariant,
      mdiSegment,
      mdiArrowUpBoldOutline,
      mdiCogOutline,
      mdiTranslate,
      mdiThemeLightDark,
      mdiPageLayoutHeader,
      mdiPageLayoutSidebarLeft,
      mdiPageLayoutSidebarRight,
      mdiArrowExpandHorizontal,
      mdiArrowCollapseHorizontal,
      mdiTableColumnPlusBefore,
      mdiTableColumnPlusAfter,
      mdiTableRow,
      mdiTableRowRemove,
      navbar: {},
      navbarBottom: {},
    }
  },
  async fetch() {
    this.navbar = await this.$content(
      `${this.$i18n.locale}/navbar/side`
    ).fetch()

    this.navbarBottom = await this.$content(
      `${this.$i18n.locale}/navbar/bottom`
    ).fetch()
  },
  head() {
    const i18nSeo = this.$nuxtI18nSeo()

    return {
      htmlAttrs: {
        ...i18nSeo.htmlAttrs,
        lang: i18nSeo.htmlAttrs?.lang || this.$i18n.locale,
      },
      meta: [
        {
          hid: 'og:title',
          property: 'og:title',
          content: this.$i18n.t('app.meta.title'),
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: this.$i18n.t('app.meta.description'),
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content: this.$i18n.t('app.meta.title'),
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content: this.$i18n.t('app.meta.description'),
        },
        {
          hid: 'twitter:creator',
          name: 'twitter:creator',
          content: this.$i18n.t('author.name'),
        },

        ...i18nSeo.meta,
      ],
    }
  },
  watch: {
    '$i18n.locale'() {
      this.$fetch()
    },
  },
  mounted() {
    this.onResize()
    this.windowDrawer()
  },
  methods: {
    windowDrawer() {
      if (this.windowSize.x >= 1024) {
        this.drawer = true
      } else {
        this.drawer = false
      }
    },
    onResize() {
      this.windowSize = { x: window.innerWidth, y: window.innerHeight }
    },
    switchLocale(code) {
      if (this.$i18n.locale === code) return
      this.$switchLocale(code)
      if (code === 'en') this.noTranslation()
    },
    noTranslation() {
      if (process.client && localStorage.getItem('translation-warned')) return
      if (process.client) localStorage.setItem('translation-warned', '1')

      this.$notify({
        group: 'translation',
        type: 'warn',
        title: 'Attention!',
        duration: 6000,
        text: 'Some pages may not be translated into this language. We are working on this and will try to translate as soon as possible.',
      })
    },
    onScroll(e) {
      if (typeof window === 'undefined') return
      const top = window.pageYOffset || e.target.goToTop || 0
      this.goToTop = top > 50
    },
    toTop() {
      this.$vuetify.goTo(0)
    },
  },
}
</script>
