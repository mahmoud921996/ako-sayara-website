import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { useField } from "vee-validate";
import { storeToRefs } from "pinia";
import { useErrorsStore } from "@/store/errors";

export function useFormField(props, emit) {
  const { t } = useI18n();

  const storeErrors = useErrorsStore();
  const { errors } = storeToRefs(storeErrors);
  const { clearError } = storeErrors;

  const { value: veeValidateValue, errorMessage: veeValidateErrorMessage } =
    useField(props.name, props.rules, {
      validateOnMount: false,
      label: computed(() =>
        t((props.label || props.name || "").replace("*", "").trim())
      ),
    });

  const errorsField = computed(() => {
    const serverError = errors.value?.[props.name];
    return serverError || veeValidateErrorMessage.value;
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

  return {
    componentValue,
    errorsField,
    localizedLabel: computed(() => t(props.label)),
  };
}
