<template>
  <v-text-field
    v-model="componentValue"
    :error-messages="errorsField"
    :label="localizedLabel"
    v-bind="$attrs"
  >
    <template #prepend-inner>
      <slot name="prepend-inner"></slot>
    </template>
  </v-text-field>
</template>

<script setup>
import { useFormField } from "@/composables/useFormField";

const props = defineProps({
  // For v-model support
  modelValue: {
    type: [String, Number],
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
  // Common v-text-field props
  label: {
    type: String,
    required: true,
  },
});

const emit = defineEmits(["update:modelValue"]);
const { componentValue, errorsField, localizedLabel } = useFormField(
  props,
  emit
);
</script>
