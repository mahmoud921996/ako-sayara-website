export const useApiFetch = (url, options = {}) => {
  const config = useRuntimeConfig();
  const token = useCookie("token");
  const { locale } = useI18n();

  // Create a defaults object to hold our custom configurations
  const defaults = {
    baseURL: config.public.apiBase,

    onRequest: ({ request, options }) => {
      if (token.value) {
        options.headers = options.headers || {};
        options.headers.Authorization = `Bearer ${token.value}`;
      }
    },

    onResponseError: ({ response }) => {
      console.error(`[API Fetch Error] status: ${response.status}`, response);

      if (response.status === 401) {
        // You can clear the auth token here if needed
        // authToken.value = null;
        return navigateTo("/auth/guardian/login");
      }
    },
  };

  const mergedOptions = { ...defaults, ...options };

  mergedOptions.headers = computed(() => ({
    "Accept-Language": locale.value,
    ...(options.headers || {}),
  }));
  return useFetch(url, mergedOptions);
};
