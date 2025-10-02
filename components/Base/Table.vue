<template>
  <v-card variant="outlined" border="none" class="globally-styled-table">
    <v-data-table v-bind="props">
      <template #loading>
        <v-skeleton-loader :type="`table-row@${itemsPerPage}`" />
      </template>

      <template v-for="(_, name) in $slots" #[name]="slotProps">
        <slot :name="name" v-bind="slotProps" />
      </template>

      <template #no-data>
        <div class="text-center pa-4">No data available</div>
      </template>
    </v-data-table>
  </v-card>
</template>

<script setup>
import { computed } from "vue";
const props = defineProps({
  headers: { type: Array, required: true },
  items: { type: Array, required: true },
  itemValue: { type: String, default: "id" },
  itemsPerPage: { type: Number, default: 10 },
  page: { type: Number, default: 1 },
  loading: { type: Boolean, default: false },
  search: { type: String, default: "" },
  sortBy: { type: Array, default: () => [] },
  multiSort: { type: Boolean, default: false },
  showSelect: { type: Boolean, default: false },
  returnObject: { type: Boolean, default: false },
  modelValue: { type: Array, default: () => [] },
  hideDefaultFooter: { type: Boolean, default: true },
  density: { type: String, default: "default" },
  fixedHeader: { type: Boolean, default: false },
  height: { type: [Number, String], default: undefined },
  width: { type: [Number, String], default: undefined },
});
import { useTheme } from "vuetify";

const theme = useTheme();

const headerBgColor = computed(() => theme.current.value.colors.header_table);
const headerTextColor = computed(() => theme.current.value.colors.primary);
const borderColor = computed(
  () => theme.current.value.colors.border || "#e5eaf1"
);
</script>

<style scoped>
:deep(.v-table) {
  border-radius: 16px !important;
  border: 1px solid #e5eaf1;
  overflow: hidden;
}

:deep(.v-table .v-data-table-header__content) {
  justify-content: center;
}

:deep(.v-table .v-data-table__th) {
  background-color: v-bind(headerBgColor) !important;
  color: v-bind(headerTextColor) !important;
  font-weight: 700 !important;
  font-size: 16px !important;
}

:deep(.v-table tbody tr:not(:last-child) > .v-data-table__td) {
  border-bottom: 1px solid #e5eaf1 !important;
}

:deep(.v-table .v-data-table__td) {
  font-size: 16px;
  font-weight: 400;
}

:deep(.v-table .v-data-table-header) {
  border-bottom: 1px solid #e5eaf1;
}
</style>
