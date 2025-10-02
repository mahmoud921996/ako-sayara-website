<template>
  <v-autocomplete
    v-model="componentValue"
    :items="items"
    :loading="loading"
    :item-title="itemTitle"
    :item-value="itemValue"
    :error-messages="errorsField"
    :variant="variant"
    :density="density"
    v-model:search="search"
    :clearable="clearable"
    :no-filter="true"
    v-bind="$attrs"
  >
    <!-- Slot for infinite scroll -->
    <template v-slot:append-item>
      <div
        v-if="hasNextPage"
        class="pa-4 text-center"
        v-intersect="onIntersect"
      >
        <v-progress-circular
          indeterminate
          color="primary"
        ></v-progress-circular>
      </div>
    </template>

    <!-- Slot for no data -->
    <template v-slot:no-data>
      <v-list-item>
        <v-list-item-title> No results found. </v-list-item-title>
      </v-list-item>
    </template>
  </v-autocomplete>
</template>

<script setup>
import { ref, watch, computed, toRefs } from "vue";
import { useField } from "vee-validate";
import { storeToRefs } from "pinia";
import { useErrorsStore } from "@/store/errors";
import { useApi } from "@/composables/useApi"; // Assuming this exists

const props = defineProps({
  // For v-model support
  modelValue: {
    type: [String, Number, Array, Object],
    default: undefined,
  },
  // For VeeValidate support (now optional)
  name: {
    type: String,
    default: "",
  },
  rules: {
    type: [String, Object],
    default: "",
  },
  // API and Item props
  url: {
    type: String,
    required: true,
  },
  params: {
    type: Object,
    default: () => ({}),
  },
  label: {
    type: String,
    default: "Select an item",
  },
  itemTitle: {
    type: String,
    default: "name",
  },
  itemValue: {
    type: String,
    default: "id",
  },
  // Style props
  variant: {
    type: String,
    default: "outlined",
  },
  density: {
    type: String,
    default: "comfortable",
  },
  clearable: {
    type: Boolean,
    default: true,
  },
});

const emit = defineEmits(["update:modelValue"]);
const storeErrors = useErrorsStore();
const { errors } = storeToRefs(storeErrors);
const { clearError } = storeErrors;

// FAKE COMPOSABLES FOR DEMO
const { get, loading, data } = useApi();
// END FAKE

// --- COMPOSABLES & STATE ---
// const { post, loading } = useApi();
const { name, rules, label } = toRefs(props);

const errorsField = computed(() => {
  const serverError = errors.value?.[props.name];
  return serverError || veeValidateErrorMessage.value;
});

// VeeValidate is only active if a 'name' prop is passed
const { value: veeValidateValue, errorMessage: veeValidateErrorMessage } =
  useField(name, rules, {
    validateOnMount: false,
    label: computed(() => label.value.replace("*", "").trim()),
  });

const items = ref([]);
const search = ref("");
const page = ref(1);
const pageSize = 20;
const hasNextPage = ref(true);
let debounceTimer = null;

// --- THE BRIDGE for v-model and VeeValidate ---
const componentValue = computed({
  get() {
    return props.modelValue !== undefined
      ? props.modelValue
      : veeValidateValue.value;
  },
  set(newValue) {
    emit("update:modelValue", newValue);
    if (props.name) {
      veeValidateValue.value = newValue;
      clearError(props.name);
    }
  },
});

// --- DATA FETCHING LOGIC ---
async function fetchData(isNewSearch = false) {
  if (loading.value) return;

  if (isNewSearch) {
    page.value = 1;
    hasNextPage.value = true;
  }

  const queryParams = {
    ...props.params,
    pageSize: pageSize,
    pageNumber: page.value,
    word: search.value,
  };

  try {
    const result = await get(props.url, { ...queryParams });

    const newItems = (await result.data.data.items) || [];

    items.value = isNewSearch ? newItems : [...items.value, ...newItems];

    if (newItems.length > 0) page.value++;
    if (newItems.length < pageSize) hasNextPage.value = false;
  } catch (error) {
    console.error("Failed to fetch autocomplete data:", error);
    hasNextPage.value = false;
  }
}

function onIntersect(isIntersecting) {
  if (isIntersecting && hasNextPage.value && !loading.value) {
    fetchData();
  }
}

// --- WATCHERS ---
watch(search, (newSearchTerm) => {
  // Prevent refetching when an item is selected, which also updates the search text
  const selectedItem = items.value.find(
    // Use our 'bridge' value here!
    (item) => item[props.itemValue] === componentValue.value
  );
  if (selectedItem && newSearchTerm === selectedItem[props.itemTitle]) {
    return;
  }

  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    fetchData(true); // Treat as a new search
  }, 500);
});

watch(
  () => props.params,
  () => {
    fetchData(true);
  },
  { deep: true }
);

// Initial fetch
fetchData(true);
</script>
