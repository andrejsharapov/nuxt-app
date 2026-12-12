<template lang="pug">
v-card.services-expansion-panels.mb-6(v-box-shadow='$vuetify.theme.dark ? 3 : 6')
  v-data-table(
    v-model='selected',
    :loading='!items',
    :loading-text='$t("app.chat.loading.message")',
    :headers='headers',
    :items='filteredItems',
    :items-per-page='-1',
    :search='search',
    :item-class='itemClass',
    show-expand,
    :single-expand='singleExpand',
    :expanded.sync='expanded',
    show-select,
    item-key='id',
    hide-default-footer,
    style='background-color: var(--sheet)'
  )
    template(#no-results)
      | {{ $t("search.no-results") }}

    template(#top)
      .d-flex.py-1.flex-column.flex-sm-row.align-stretch.align-sm-center(
        flat,
        color='transparent'
      )
        v-text-field.mx-4.mx-sm-3.mt-0.pt-0(
          v-model='search',
          :prepend-inner-icon='mdiMagnify',
          :label='$t("search.label")',
          :placeholder='$t("search.placeholder")',
          single-line,
          :solo='$vuetify.breakpoint.smAndUp',
          flat,
          :hide-details='$vuetify.breakpoint.smAndUp',
          :full-width='$vuetify.breakpoint.xs'
        )

        v-spacer

        .px-3.d-flex.align-center.justify-end.justify-md-start
          v-btn-toggle(
            group,
            mandatory,
            tile,
            v-model='showDesc',
            color='primary'
          )
            v-tooltip(top)
              template(#activator='{on: collapse}') 
                v-btn.rounded(
                  icon,
                  aria-label='collapse All',
                  v-on='collapse',
                  @click='collapseAll'
                )
                  v-icon {{ mdiViewSequential }}
              span Свернуть все
            v-tooltip(top)
              template(#activator='{on: expand}') 
                v-btn.rounded(
                  icon,
                  aria-label='expand All',
                  v-on='expand',
                  @click='expandAll'
                )
                  v-icon {{ mdiFormatLineWeight }}
              span Развернуть все
          
          v-tooltip(top)
            template(#activator='{on: singleOpen}')
              v-btn.ml-1.rounded(
                v-model='singleExpand',
                aria-label='single Expand',
                icon,
                width='48',
                height='48',
                active-class='primary--text',
                v-on='singleOpen',
                @click='singleExpand = !singleExpand'
              )
                v-icon {{ singleExpand ? mdiCollapseAllOutline : mdiExpandAllOutline }}
            span Открывать по одному

      //- ФИЛЬТР КАТЕГОРИЙ (порядок = порядок в пропсе categories)
      .d-flex.flex-wrap.align-center.px-3.pb-3.gap-2
        v-chip.mr-1.mb-1(
          :input-value='activeCategories.length === 0',
          :color='activeCategories.length === 0 ? "primary" : undefined',
          :dark='activeCategories.length === 0',
          outlined,
          small,
          @click='clearCategories'
        )
          v-icon(left, small) {{ mdiFilterVariant }}
          | Все

        v-chip.mr-1.mb-1(
          v-for='cat in categories',
          :key='cat.value',
          :input-value='activeCategories.includes(cat.value)',
          :color='activeCategories.includes(cat.value) ? "primary" : undefined',
          :dark='activeCategories.includes(cat.value)',
          outlined,
          small,
          @click='toggleCategoryFilter(cat.value)'
        )
          v-icon(left, small) {{ mdiFilterVariant }}
          | {{ cat.text }}
          span.ml-1.text-caption(v-if='categoryCount(cat.value)')
            | ({{ categoryCount(cat.value) }})

    template(#header.data-table-select='{ items }')

    template(#item.data-table-select='{ item, select }')
      v-checkbox.mt-n1(
        :input-value='selectedIds.includes(item.id)',
        hide-details,
        :disabled='item.price.cost === "договорная"',
        :off-icon='mdiCheckboxBlankOutline',
        :on-icon='mdiCheckboxMarkedOutline',
        color='success',
        @change='select($event)'
      )

    template(#item.price.cost='{ item }')
      | {{ formatNumber(item.price.cost) }}

    template(#item.price.discount='{ item }')
      v-chip(
        v-if='item.price.discount !== null',
        dark,
        :color='getColor(item.price.discount)'
      ) {{ item.price.discount }}

    template(#expanded-item='{ headers, item }')
      td(:colspan='headers.length')
        div {{ item.description.message }}

        template(v-if='item.description.includes?.length')
          .mt-3.font-weight-bold {{ item.description.subtitle }}
          ul.mt-1
            li(v-for='(line, i) in item.description.includes', :key='i') {{ line }}

        .mt-2
          strong Категория:
          |  {{ item.categoryTitle }}

    template(#footer)
      v-divider
      .pa-4.d-flex.flex-wrap.align-center.justify-space-between
        div.font-weight-bold(
          :class='{ "opacity-20": selected.length === 0 }'
        )
          | {{ $t("total.cost") }}: {{ formatNumber(filterSelected()) }} {{ $t("price.rub") }}
          span.ml-2.text-caption.font-weight-regular(
            v-if='selected.length'
          ) ({{ selected.length }} из {{ items.length }} услуг)
        div.d-flex.align-center
          span.mr-3.text-caption(
            v-if='activeCategories.length'
          ) Показано: {{ filteredItems.length }} из {{ items.length }}
          v-btn(
            v-if='selected.length',
            text,
            small,
            color='primary',
            @click='clearAll'
          ) Сбросить выбор
</template>

<script>
import {
  mdiViewSequential,
  mdiFormatLineWeight,
  mdiMagnify,
  mdiCheckboxBlankOutline,
  mdiCheckboxMarkedOutline,
  mdiExpandAllOutline,
  mdiCollapseAllOutline,
  mdiFilterVariant,
} from '@mdi/js'

const DEFAULT_CATEGORY = 'design-website'

export default {
  name: 'ServicesExpansionPanels',
  props: {
    headers: { type: Array, default: () => [] },
    items: { type: Array, default: () => [] },
    categories: { type: Array, default: () => [] },
  },
  data() {
    return {
      mdiViewSequential,
      mdiFormatLineWeight,
      mdiMagnify,
      mdiCheckboxBlankOutline,
      mdiCheckboxMarkedOutline,
      mdiExpandAllOutline,
      mdiCollapseAllOutline,
      mdiFilterVariant,
      search: '',
      singleExpand: true,
      expanded: [],
      selected: [],
      showDesc: 0,
      activeCategories: [DEFAULT_CATEGORY],
    }
  },
  computed: {
    selectedIds() {
      return this.selected.map((el) => el.id)
    },
    filteredItems() {
      if (!this.activeCategories.length) return this.items
      const set = new Set(this.activeCategories)
      return this.items.filter((el) => set.has(el.category))
    },
  },
  methods: {
    itemClass(item) {
      return this.selectedIds.includes(item.id) ? 'row--selected' : ''
    },
    expandAll() {
      this.expanded = this.filteredItems
    },
    collapseAll() {
      this.expanded = []
    },
    formatNumber(value) {
      if (typeof value !== 'number') return value ?? ''
      return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
    },
    filterSelected() {
      const arr = this.selected
      if (!arr.length) return 0
      return arr.map((el) => el.price.cost).reduce((a, b) => a + b, 0)
    },
    categoryCount(value) {
      return this.items.filter((el) => el.category === value).length
    },
    toggleCategoryFilter(value) {
      const i = this.activeCategories.indexOf(value)
      if (i === -1) {
        this.activeCategories.push(value)
      } else {
        this.activeCategories.splice(i, 1)
      }
      const visible = new Set(this.filteredItems.map((el) => el.id))
      this.expanded = this.expanded.filter((el) => visible.has(el.id))
    },
    clearCategories() {
      this.activeCategories = []
    },
    clearAll() {
      this.selected = []
    },
  },
}
</script>

<style lang="scss">
.services-expansion-panels {
  .v-data-table {
    &__expanded {
      &__content {
        background-color: transparent;

        td {
          padding: 1em !important;
        }
      }
    }

    tbody {
      tr.row--selected {
        background-color: rgba(76, 175, 80, 0.12);

        &:hover {
          background-color: rgba(76, 175, 80, 0.2);
        }
      }
    }
  }
}
</style>
