export default defineI18nConfig(() => ({
  legacy: false,
  locale: "ar",
  fallbackLocale: "ar",
  availableLocales: ["en", "ar"],
  localeProperties: {
    en: { dir: "ltr" },
    ar: { dir: "rtl" },
  },
}));
