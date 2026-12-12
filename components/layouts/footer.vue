<template lang="pug">
v-footer.layout__footer.pa-0(color='transparent')
  v-card.fill-width(flat, tile)
    v-row(no-gutters)
      v-col(cols='12', md='8', :class='leftPos')
        v-card-text.d-block.text-center.d-md-flex.align-center.text-md-left.fill-height.py-2
          span &copy; 2016–{{ now }}
          span &nbsp;· {{ $t('author.self-employed') }}
          span &nbsp;· {{ $t('author.inn.name') + ': ' + $t('author.inn.value') }}
          span &nbsp;· {{ $t("author.region") }}
      v-col(cols='12', md='4', :class='rightPos')
        v-card-text.py-2.d-flex.justify-center.justify-md-end
          lazy-s-social-icons.d-flex.flex-wrap.justify-center.d-sm-block(plain)
  lazy-s-layout-footer-color(:class='leftPos')
</template>

<script>
import { mdiOpenInNew } from '@mdi/js'

export default {
  name: 'LayoutFooter',
  props: {
    miniVariant: {
      type: Boolean,
      default: false,
    },
    drawer: {
      type: Boolean,
      default: true,
    },
    rightDrawer: {
      type: Boolean,
      default: false,
    },
    position: {
      type: Number,
      default: 1,
    },
  },
  data: () => ({
    mdiOpenInNew,
    now: new Date().getFullYear(),
  }),
  computed: {
    leftPos() {
      if (this.$vuetify.breakpoint.lgAndUp) {
        if (this.drawer && this.position === 1) {
          if (this.miniVariant) {
            return 'pl-56'
          } else {
            return 'pl-255'
          }
        }

        if (this.position === 0 && this.rightDrawer) {
          return 'pl-300'
        } else {
          return null
        }
      } else {
        return null
      }
    },
    rightPos() {
      if (this.$vuetify.breakpoint.lgAndUp) {
        if (this.rightDrawer && this.position === 1) {
          return 'pr-300'
        }

        if (this.position === 0 && this.drawer) {
          return 'pr-255'
        } else {
          return null
        }
      } else {
        return null
      }
    },
  },
}
</script>

<style scoped lang="scss">
.layout {
  &__footer {
    transition: all 0.2s var(--cubic-default) forwards !important;

    .pr-255 {
      padding-right: 255px;
      padding-left: 0;
    }

    .pl-255 {
      padding-right: 0;
      padding-left: 255px;
    }

    .pl-56 {
      padding-right: 0;
      padding-left: 56px;
    }

    .pr-300 {
      padding-right: 300px;
      padding-left: 0;
    }

    .pl-300 {
      padding-right: 0;
      padding-left: 300px;
    }
  }
}
</style>
