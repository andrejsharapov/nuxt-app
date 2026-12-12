<template lang="pug">
.page__pricing-index
  s-history-back

  s-layout-components-back-image(:page='page')
    template(#back-image)
      s-back-waves-line-three(
        absolute,
        right='0',
        bottom='-7',
        left='0',
        :width='null',
        :height='null'
      )

  v-container
    v-row.mb-6
      //- SECTION COOPERATION
      v-col(cols='12', sm='8')
        s-section-heading-anchor(
          :title='$t("pages.pricing.sections.cooperation.heading")',
          anchor='cooperation'
        )
        v-row.my-0
          v-col(cols='12')
            h3.mb-3.text-h4.font-weight-medium.text-uppercase {{ $t("pages.pricing.sections.cooperation.variants[0].heading") }}
            p {{ $t("pages.pricing.sections.cooperation.variants[0].message") }}

          v-col(cols='12')
            h3.mb-3.text-h4.font-weight-medium.text-uppercase {{ $t("pages.pricing.sections.cooperation.variants[1].heading") }}
            p
              | {{ $t("pages.pricing.sections.cooperation.variants[1].message") }}
              v-tooltip(bottom, max-width='500')
                template(#activator='{ on: comment }')
                  v-icon.cursor-help(
                    right,
                    size='18',
                    color='indigo lighten-2',
                    v-on='comment'
                  ) {{ mdiHelpCircleOutline }}
                span {{ $t("pages.pricing.sections.cooperation.variants[1].comment") }}
      v-col.z-index-2(cols='12', sm='4')
        .mt-sm-n15
          s-fish-pages-pricing.mt-md-n15(width='270', :height='null')
      //- /SECTION

      //- SECTION DEADLINE
      v-col(cols='12')
        s-section-heading-anchor(
          :title='$t("pages.pricing.sections.deadline.heading")',
          anchor='deadline'
        )
        v-card.mb-4.gradient-page(dark, flat)
          .d-flex.flex-no-wrap.justify-space-between
            v-avatar.d-none.d-sm-block.ma-4.rounded(size='125', tile) 
              v-icon {{ mdiClock }}
            div
              v-card-title.text-break-word.font-weight-bold {{ $t("pages.pricing.sections.deadline.calculate.question") }}
              v-card-text.text-body-1 {{ $t("pages.pricing.sections.deadline.calculate.message") }}

        p {{ $t("pages.pricing.sections.deadline.message") }}
      //- /SECTION

      //- SECTION COST
      v-col(cols='12')
        s-section-heading-anchor(
          :title='$t("pages.pricing.sections.cost.heading")',
          anchor='cost'
        )
        v-card.gradient-page(dark, flat)
          .d-flex.flex-no-wrap.justify-space-between
            v-avatar.d-none.d-sm-block.ma-4.rounded(size='125', tile)
              v-icon {{ mdiCalculator }}
            div
              v-card-title.text-break-word.font-weight-bold {{ $t("pages.pricing.sections.cost.calculate.question") }}
              v-card-text.text-body-1 {{ $t("pages.pricing.sections.cost.calculate.message") }}
      //- /SECTION

      //- SECTION SERVICES
      v-col(cols='12')
        s-section-heading-anchor(
          :title='$t("pages.pricing.sections.services.heading")',
          anchor='services'
        )
        lazy-s-pages-pricing-services-expansion-panels(
          v-if='services.list.length',
          :headers='services.headers',
          :items='services.list',
          :categories='services.categories'
        )
        lazy-s-works-not-found(v-else, message='...')
      //- /SECTION

  v-container.pb-6.rounded-lg
    v-row
      v-col.text-center.d-flex.flex-column.justify-center.align-center.white--text.gradient-page(
        cols='12'
      )
        .pa-8
          h3.mb-12.text-h5.text-sm-h4.font-weight-medium.text-uppercase {{ $t("pages.pricing.sections.cta.question") }}
          p.text-h6.text-uppercase
            v-hover(v-slot='{ hover }')
              v-btn.transition.transform(
                x-large,
                :href='`mailto:an.sharapov90@gmail.com?subject=`',
                :block='$vuetify.breakpoint.xs',
                :class='hover ? "shadow-xl scale-125 -translate-y-1" : "shadow-md"',
                color='primary'
              )
                v-icon(left, size='32') {{ mdiEmailArrowRight }}
                | {{ $t("pages.pricing.sections.cta.action") }}
</template>

<script>
import {
  mdiShopping,
  mdiHelpCircleOutline,
  mdiEmailArrowRight,
  mdiClock,
  mdiCalculator,
} from '@mdi/js'
import { pricing } from '~/lib/page-meta'
import { pricingServicesRu } from '~/lib/pricing-services'
import pricingCalculate from '~/assets/images/pricing-calculate.svg?inline'

export default {
  name: 'PricingIndex',
  components: {
    pricingCalculate,
  },
  data() {
    return {
      page: pricing(this),
      services: pricingServicesRu(),
      mdiShopping,
      mdiHelpCircleOutline,
      mdiEmailArrowRight,
      mdiClock,
      mdiCalculator,
    }
  },
  head() {
    return {
      title: this.page.title,
      titleTemplate: `%s · ${this.$t('author.name')}`,
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: this.page.description,
        },
      ],
    }
  },
}
</script>

<style scoped>
.page__pricing-index {
  --stop-color-one: #5b62e0;
  --stop-color-two: #5731a1;
}

.transition {
  transition-property: all;
  transition-duration: var(--base-time);
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

.transform {
  --scale-x: 1;
  --scale-y: 1;
  --translate-x: 0;
  --translate-y: 0;
  transform: translateX(var(--translate-x)) translateY(var(--translate-y))
    scaleX(var(--scale-x)) scaleY(var(--scale-y));
}

.scale-125 {
  --scale-x: 1.25;
  --scale-y: 1.25;
}

.-translate-y-1 {
  --translate-y: -0.25rem;
}

.gradient-page {
  background-image: linear-gradient(
    45deg,
    var(--stop-color-one),
    var(--stop-color-two)
  );
}
</style>
