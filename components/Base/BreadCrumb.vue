<template>
  <v-breadcrumbs :items="items" class="pa-0 pa-sm-2">
    <template v-slot:divider>
      <v-icon
        :icon="locale === 'ar' ? 'mdi-chevron-left' : 'mdi-chevron-right'"
      ></v-icon>
    </template>
    <template v-slot:title="{ item }">
      <span
        class="text-decoration-none"
        :class="item.disabled ? 'text-primary' : ''"
      >
        {{ t(item.title) }}
      </span>
    </template>
  </v-breadcrumbs>
</template>

<script setup>
const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
});

const { locale, t } = useI18n();
</script>

<style lang="scss" scoped></style>
