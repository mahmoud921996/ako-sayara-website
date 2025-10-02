<template>
  <div v-if="paginationData" class="text-center">
    <v-pagination
      :model-value="paginationData.pageNumber"
      :length="paginationData.totalPages"
      :total-visible="5"
      :disabled="loading"
      active-color="primary"
      @update:model-value="onPageChange"
    ></v-pagination>
  </div>
</template>

<script setup>
const props = defineProps({
  paginationData: {
    type: Object,
    required: true,
  },

  loading: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["page-changed"]);

const onPageChange = (newPage) => {
  emit("page-changed", newPage);
};
</script>

<style scoped>
/* You can add any specific styling here if needed */
</style>
