<template>
  <ClientOnly>
    <div>
      <VueTelInput
        class="sss"
        :value="rawInputValue"
        @input="onInput"
        :style="style"
        :class="{ 'is-invalid': hasError, 'is-rtl': isRtlLayout }"
        :only-countries="['SA']"
        :valid-characters-only="true"
        :input-options="{
          placeholder: label,
          maxlength: 15,
        }"
        :default-country="'sa'"
        :disabled-fetching-country="true"
        style="width: 100%"
      />

      <span v-if="errorMessage" class="text-error text-caption">
        {{ errorMessage }}
      </span>
    </div>
  </ClientOnly>
</template>

<script setup>
import { useField } from "vee-validate";
import { toRefs, computed, ref, watch } from "vue";
import { VueTelInput } from "vue3-tel-input";
import "vue3-tel-input/dist/vue3-tel-input.css";

const props = defineProps({
  name: { type: String, required: true },
  label: { type: String, required: true },
  rules: { type: [String, Object], default: "" },
  style: { type: Object, default: () => ({}) },
});

const { name, rules, label } = toRefs(props);
const { t, locale } = useI18n();
const isPhoneValid = ref(true);

const combinedRules = computed(() => {
  return (value) => {
    // Run original vee-validate rules first
    const baseRules = rules.value;
    if (
      typeof baseRules === "string" &&
      baseRules.includes("required") &&
      !value
    ) {
      return t("validation.required");
    }
    if (!isPhoneValid.value && value) {
      return t("validation.invalid_phone");
    }
    return true;
  };
});

const {
  value: phoneNumber,
  errorMessage,
  handleChange,
  handleBlur,
  setValue,
} = useField(name.value, combinedRules, {
  label: computed(() => label.value.replace("*", "").trim()),
});

const rawInputValue = ref();
const isRtlLayout = computed(() => locale.value === "ar");

const onInput = (formattedValue, phoneObject) => {
  if (phoneObject) {
    isPhoneValid.value = phoneObject.valid;

    const numberToStore = phoneObject.number
      ? phoneObject.number.replace("+", "")
      : "";

    handleChange(numberToStore, true);
  }
};

const processPhoneNumber = (phoneNumber) => {
  if (phoneNumber.startsWith("966")) {
    return phoneNumber.slice(3);
  } else {
    return phoneNumber;
  }
};

const hasError = computed(() => !!errorMessage.value);
onMounted(() => {
  nextTick(() => {
    if (phoneNumber.value) {
      rawInputValue.value = processPhoneNumber(phoneNumber.value);
    }
  });
});

watch(
  phoneNumber,
  (newPhoneNumber) => {
    if (phoneNumber.value) {
      rawInputValue.value = processPhoneNumber(phoneNumber.value);
    }
  },
  {
    immediate: true, // This makes the watcher run immediately on component mount
  }
);

onUnmounted(() => {
  setValue("");
});
</script>

<style lang="css">
/* Your styles remain the same */
.vue-tel-input {
  line-height: 2rem !important;
  border-radius: 4px;
  transition: border 0.15s ease-in-out;
}

.vue-tel-input.is-invalid {
  border: 1px solid rgb(var(--v-theme-error)) !important;
}

.vue-tel-input.is-rtl .vti__input {
  text-align: end !important; /* أو end */
  direction: ltr !important;
}
</style>
