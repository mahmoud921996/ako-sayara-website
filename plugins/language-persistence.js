export default defineNuxtPlugin((nuxtApp) => {
  const i18n = nuxtApp.$i18n;

  const storageKey = "app_locale";

  const setInitialLocale = () => {
    if (process.client) {
      const savedLocale = localStorage.getItem(storageKey);

      if (savedLocale && i18n.availableLocales.includes(savedLocale)) {
        i18n.setLocale(savedLocale);
      }
    }
  };

  setInitialLocale();

  watch(i18n.locale, (newLocale) => {
    if (process.client) {
      localStorage.setItem(storageKey, newLocale);
    }
  });
});
