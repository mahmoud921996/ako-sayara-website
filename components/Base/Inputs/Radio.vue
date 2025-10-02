<template>
  <v-radio-group
    v-model="componentValue"
    :error-messages="errorsField"
    :inline="inline"
    :disabled="disabled"
    v-bind="$attrs"
  >
    <v-radio
      v-for="item in items"
      :key="item.value"
      :label="item.label"
      :value="item.value"
    />
  </v-radio-group>
</template>

<script setup>
import { useFormField } from "@/composables/useFormField";

const props = defineProps({
  // Optional v-model
  modelValue: {
    type: [String, Number, Boolean],
    default: undefined,
  },
  // For VeeValidate
  name: {
    type: String,
    default: "",
  },
  rules: {
    type: [String, Object],
    default: "",
  },
  label: {
    type: String,
    required: true,
  },
  items: {
    type: Array,
    required: true,
  },
  inline: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["update:modelValue"]);

const { componentValue, errorsField } = useFormField(props, emit);
</script>
