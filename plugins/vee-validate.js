import { defineNuxtPlugin } from "#app";
import { configure, defineRule } from "vee-validate";
import * as rules from "@vee-validate/rules";
import { localize } from "@vee-validate/i18n";

export default defineNuxtPlugin(({ vueApp, $i18n }) => {
  Object.entries(rules).forEach(([name, rule]) => {
    if (typeof rule === "function") {
      defineRule(name, rule);
    }
  });

  defineRule("custom", (value) => {
    return value && value.length >= 5 ? true : $i18n.t("validation.custom");
  });
  defineRule("phoneNumberIsValid", (value, _, ctx) => {
    if (!value || typeof value !== "object") return "Phone number is required";

    if (!value.isValid) return "Invalid phone number for selected country";

    return true;
  });

  // Configure localized messages
  const updateLocalization = (locale) => {
    configure({
      generateMessage: localize(locale, {
        messages: {
          required: ({ field }) => $i18n.t("validation.required", { field }),
          email: ({ field }) => $i18n.t("validation.email", { field }),
          min: ({ field, rule }) =>
            $i18n.t("validation.min", {
              field,
              length: rule.params[0],
            }),
          digits: ({ field, rule }) =>
            $i18n.t("validation.digits", {
              field,
              length: rule.params[0],
            }),
          numeric: ({ field }) => $i18n.t("validation.numeric", { field }),
          custom: ({ field }) => $i18n.t("validation.custom", { field }),
        },
      }),
    });
  };

  // Initialize with current locale
  updateLocalization($i18n.locale.value);

  // Update locale dynamically
  $i18n.onBeforeLanguageSwitch((_, newLocale) => {
    updateLocalization(newLocale);
  });
});
