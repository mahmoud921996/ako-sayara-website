<template>
  <div>
    <v-menu
      v-model="menu"
      :close-on-content-click="false"
      transition="scale-transition"
      offset-y
    >
      <template #activator="{ props: activatorProps }">
        <v-text-field
          v-model="textValue"
          :error-messages="errorsField"
          type="text"
          :placeholder="placeholder || localizedLabel"
          :append-inner-icon="appendInnerIcon"
          :variant="variant"
          :hide-details="errorsField ? false : 'auto'"
          :density="density"
          readonly
          :disabled="disabled"
          v-bind="activatorProps"
        />
      </template>

      <v-date-picker
        v-model="date"
        :header="localizedLabel"
        :title="localizedLabel"
        @update:model-value="menu = false"
        color="primary"
        bg-color="#F0FDF9"
      />
    </v-menu>
  </div>
</template>

<script setup>
import { ref, watch, computed } from "vue";
import { useFormField } from "@/composables/useFormField";
import { useDateFns } from "@/composables/useDateFns";

const props = defineProps({
  modelValue: {
    type: String,
    default: undefined,
  },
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
  placeholder: String,
  variant: {
    type: String,
    default: "outlined",
  },
  appendInnerIcon: {
    type: String,
    default: "mdi-calendar",
  },
  density: {
    type: String,
    default: "comfortable",
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["update:modelValue"]);

const { componentValue, errorsField, localizedLabel } = useFormField(
  props,
  emit
);

const { formatDate, parseDateIso } = useDateFns();

const menu = ref(false);
const date = ref(null);
const textValue = ref("");

// Watch date picker → update model
watch(date, (newDate) => {
  if (newDate) {
    const formatted = formatDate(newDate);
    componentValue.value = formatted;
    textValue.value = formatted;
  } else {
    componentValue.value = "";
    textValue.value = "";
  }
});

// Watch model value → update date picker
watch(
  componentValue,
  (newValue) => {
    if (newValue) {
      try {
        date.value = parseDateIso(newValue);
        textValue.value = newValue;
      } catch {
        date.value = null;
        textValue.value = "";
      }
    } else {
      date.value = null;
      textValue.value = "";
    }
  },
  { immediate: true }
);
</script>
