<template>
  <v-text-field
    v-model="value"
    :error-messages="errorMessage"
    :label="localizedLabel"
    :type="showPassword ? 'text' : 'password'"
    :placeholder="placeholder"
    :prepend-inner-icon="prependInnerIcon"
    :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
    @click:append-inner="showPassword = !showPassword"
    :variant="variant"
  />
</template>

<script setup>
const props = defineProps({
  name: {
    type: String,
    required: true,
  },

  label: {
    type: String,
    required: true,
  },

  rules: {
    type: [String, Object],
    default: "",
  },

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
});

const { name, rules } = toRefs(props);
const { t } = useI18n();
const { value, errorMessage } = useField(name, rules, {
  validateOnMount: false,
});
const localizedLabel = computed(() => t(props.label));
const showPassword = ref(false);
</script>
