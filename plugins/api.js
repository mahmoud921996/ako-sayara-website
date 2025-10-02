export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();

  const { isAuthenticated } = useAuth();

  const api = $fetch.create({
    baseURL: config.public.apiBase,

    async onRequest({ options }) {
      // const token = useCookie("token", { ...nuxtApp });
      const token = useCookie("token");

      options.headers = {
        Authorization: token.value,
        "Accept-Language": "ar",
        "Content-Encoding": "gzip",
        ...options.headers,
      };
      if (!(options.body instanceof FormData)) {
        options.headers["Content-Type"] = "application/json";
      }
    },

    onResponseError({ response }) {
      if (response.status === 401) {
        nuxtApp.$router.push("/auth/guardian/login");
        isAuthenticated.value = false;
      }
    },
  });

  const staticApi = $fetch.create({
    baseURL: config.public.apiBase,
    async onRequest({ options }) {
      // const token = useCookie("token", { ...nuxtApp });
      const token = useCookie("token");

      options.headers = {
        Authorization: "Bearer " + token.value,
        "Accept-Language": "ar",
        "Content-Encoding": "gzip",
        ...options.headers,
      };
      if (!(options.body instanceof FormData)) {
        options.headers["Content-Type"] = "application/json";
      }
    },

    onResponseError({ response }) {
      if (
        response.status === 401 &&
        nuxtApp.$route.path !== "/auth/guardian/login-verify"
      ) {
        nuxtApp.$router.push("/auth/guardian/login");
        isAuthenticated.value = false;
      }
    },
  });

  return {
    provide: {
      api,
      staticApi,
    },
  };
});
