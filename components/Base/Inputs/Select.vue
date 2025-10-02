<template>
  <v-select
    v-model="componentValue"
    :items="displayItems"
    :loading="loading"
    :error-messages="errorsField"
    :item-title="itemTitle"
    :item-value="itemValue"
    :placeholder="placeholder"
    :prepend-inner-icon="prependInnerIcon"
    :variant="variant"
    :density="density"
    :return-object="returnObject"
    :multiple="multiple"
    :disabled="disabled || loading"
    :clearable="clearable"
    v-bind="$attrs"
  >
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps" />
    </template>
    <template #no-data>
      <v-list-item class="d-flex justify-center align-center">
        <v-list-item-title>لا يوجد بيانات</v-list-item-title>
      </v-list-item>
    </template>
  </v-select>
</template>

<script setup>
import { ref, watch, computed, toRefs } from "vue";
import { useI18n } from "vue-i18n";
import { useField } from "vee-validate";
import { storeToRefs } from "pinia";
import { useErrorsStore } from "@/store/errors";
import { useApi } from "@/composables/useApi";

const props = defineProps({
  modelValue: {
    type: [String, Number, Array, Object],
    default: undefined,
  },
  name: {
    type: String,
    default: "",
  },
  label: {
    type: String,
    required: true,
  },
  items: {
    type: Array,
    default: null,
  },
  url: {
    type: String,
    default: "",
  },
  params: {
    type: Object,
    default: () => ({}),
  },
  rules: {
    type: [String, Object],
    default: "",
  },
  itemTitle: { type: String, default: "name" },
  itemValue: { type: String, default: "id" },

  placeholder: {
    type: String,
    default: "",
  },
  variant: {
    type: String,
    default: "outlined",
  },
  prependInnerIcon: {
    type: String,
    default: "",
  },
  density: {
    type: String,
    default: "comfortable",
  },

  returnObject: {
    type: Boolean,
    default: false,
  },
  multiple: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  clearable: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["update:modelValue"]);

const { t } = useI18n();
const storeErrors = useErrorsStore();
const { errors } = storeToRefs(storeErrors);
const { clearError } = storeErrors;
const { get, loading, error: apiError, data: apiData } = useApi();

const errorsField = computed(() => {
  const serverError = errors.value?.[props.name];
  return serverError || veeValidateErrorMessage.value;
});
// Now this will use the REAL useField function from vee-validate
const { value: veeValidateValue, errorMessage: veeValidateErrorMessage } =
  useField(props.name, props.rules, {
    validateOnMount: false,
    label: computed(() => t(props.label.replace("*", "").trim())),
  });

const apiItems = ref([]);

const displayItems = computed(() => {
  if (props.items !== null) {
    return props.items;
  }
  return apiItems.value;
});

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

async function fetchData() {
  if (!props.url || props.items !== null) return;
  try {
    await get(props.url, props.params);
    apiItems.value = apiData.value || [];
  } catch (error) {
    apiItems.value = [];
  }
}

watch(() => [props.url, props.params], fetchData, {
  deep: true,
  immediate: true,
});
</script>
