<template>
  <v-date-input
    v-model="internalDate"
    :placeholder="placeholder || localizedLabel"
    :error-messages="errorsField"
    :variant="variant"
    :density="density"
    clearable
    :disabled="disabled"
    :hide-details="hideDetails"
    v-bind="$attrs"
  ></v-date-input>
</template>

<script setup>
import { ref, watch, computed } from "vue";
import { useFormField } from "@/composables/useFormField";
import { useDateFns } from "@/composables/useDateFns";

const props = defineProps({
  modelValue: [Date, String, Number],
  name: { type: String, default: "" },
  label: { type: String, required: true },
  placeholder: String,
  rules: { type: [String, Object], default: "" },
  disabled: { type: Boolean, default: false },
  variant: { type: String, default: "outlined" },
  density: { type: String, default: "comfortable" },
  hideDetails: { type: Boolean, default: false },
});

const emit = defineEmits(["update:modelValue"]);

const { componentValue, errorsField, localizedLabel } = useFormField(
  props,
  emit
);
const { formatDate, parseDate } = useDateFns();

const internalDate = ref(null);

watch(internalDate, (val) => {
  if (val) {
    const formatted = formatDate(val);
    componentValue.value = formatted;
  } else {
    componentValue.value = "";
  }
});

watch(
  componentValue,
  (val) => {
    if (val) {
      internalDate.value = parseDate(val);
    } else {
      internalDate.value = null;
    }
  },
  { immediate: true }
);
</script>

<style>
.v-date-picker-month__day--selected .v-btn {
  background-color: #004348 !important;
  color: #fff !important;
}
</style>
