export default defineNuxtConfig({
  compatibilityDate: "2025-05-15",
  devtools: { enabled: true },
  modules: [
    "@nuxtjs/i18n",
    "vuetify-nuxt-module",
    "@vee-validate/nuxt",
    "nuxt-swiper",
    "nuxt-aos",
    "nuxt-toast",
    "@vueuse/nuxt",
    "@pinia/nuxt",
  ],
  app: {
    head: {
      title: "موقع المنصة",

      meta: [
        {
          charset: "utf-8",
        },
        {
          name: "viewport",
          content: "width=device-width, initial-scale=1",
        },
        {
          name: "description",
          content: "موقع المنصة",
        },
        {
          name: "keywords",
          content: "موقع المنصة",
        },
        {
          name: "author",
          content: "موقع المنصة",
        },
      ],

      link: [
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap",
        },
        { rel: "icon", type: "image/svg+xml", href: "/logo.svg" },
      ],
    },
  },

  runtimeConfig: {
    public: {
      appName: "Ako Sayara",
      apiBase: process.env.API_BASE || "https://api.example.com",
      apiBaseImage: process.env.API_BASE_IMAGE || "https://api.example.com",
    },
  },

  css: [
    "@mdi/font/css/materialdesignicons.min.css",
    "vue3-tel-input/dist/vue3-tel-input.css",
    "intl-tel-input/build/css/intlTelInput.css",
    "~/assets/css/main.css", // Your global CSS file with layer definitions
    "~/assets/scss/main.scss", // Your global CSS file with layer definitions
    "~/assets/scss/mixins.scss", // Your global CSS file with layer definitions
    "~/assets/css/toast-custom.css",
  ],

  i18n: {
    vueI18n: "./i18n.config.ts",
    strategy: "no_prefix",
    defaultLocale: "ar",
    langDir: "locales",
    locales: [
      { code: "en", file: "en.json", name: "English" },
      { code: "ar", file: "ar.json", name: "العربية" },
    ],
    lazy: true,
    detectBrowserLanguage: false,
  },

  veeValidate: {
    // Enable auto-imports for vee-validate composables and components
    autoImports: true,
    // Optional: Customize component names
    componentNames: {
      Form: "VeeForm",
      Field: "VeeField",
      FieldArray: "VeeFieldArray",
      ErrorMessage: "VeeErrorMessage",
    },
  },

  //   vuetify: {
  //     moduleOptions: {
  //       styles: "sass",
  //     },

  //     vuetifyOptions: {
  //       locale: {
  //         rtl: {
  //           ar: true,
  //         },
  //       },
  //     vuetifyOptions: {
  //       locale: {
  //         rtl: {
  //           ar: true,
  //         },
  //       },
  //       display: {
  //         thresholds: {
  //           xs: 0,
  //           sm: 360, // A small mobile size
  //           md: 960, // This is now your effective "default" or "base" layout size
  //           lg: 1280,
  //           xl: 1920,
  //         },
  //       },
  //       theme: {
  //         defaultTheme: "light",
  //         themes: {
  //           light: {
  //             colors: {
  //               primary: "#2386F0", // Blue
  //               secondary: "#539FF0", // Grey
  //                tretiry:"#69A3E2",
  //              bg_main:"#FAFAFA",
  //              bg_gray:"#F5F5F5",
  //              bg_white:"#FFFFFF",
  //              effect:"#e3ebf970",
  //              "green-100":"#E4FFE0",
  //              "green-500":"#6BBC61",
  //              "red-100":"#FFEEEF",
  //              "red-500":"#F25661",
  //               "yellow-100":"#FFF3DB",
  //              "yellow-500":"#F5A623",
  //              "blue_shade":"#69a3e21a",
  //              "green_shade":"#e4ffe061",
  //              "black_10":"#0000001a",
  //              "black_50":"#00000066",
  //              "body":"#797978",
  //              "Body_invers":"#ffffff99",
  //               "brand":"#2386F0",
  //              "disabled":"#E8EBED",
  //              "hint":"#1f1f1e5e",
  //              "hint_invers":"#ffffff5e",
  //              "stroke":"#1f1f1e1f",
  //              "stroke_invers":"#ffffff1f",
  //              "title":"#1f1f1ede",
  //              "title_invers":"#ffffffde",
  //              "white":"#ffffff"

  //             },
  //           },
  //           dark: {
  //             colors: {
  //              primary: "#2386F0", // Blue
  //               secondary: "#539FF0", // Grey
  //                tretiry:"#69A3E2",
  //              bg_main:"#1C1E21",
  //              bg_gray:"#202327",
  //              bg_white:"#2A2D32",
  //              effect:"#272a3070",
  //              "green-100":"#323E38",
  //              "green-500":"#6BBC61",
  //              "red-100":"#423238",
  //              "red-500":"#F25661",
  //               "yellow-100":"#3F3931",
  //              "yellow-500":"#F5A623",
  //              "blue_shade":"#437eb81a",
  //              "green_shade":"#6bbc6126",
  //              "black_10":"#00000026",
  //              "black_50":"#00000026",
  //              "body":"#AAABAD",
  //              "Body_invers":"#1f1f1e99",
  //              "brand":"#FFFFFF",
  //              "disabled":"#313538",
  //              "hint":"#ffffff5e",
  //              "hint_invers":"#1f1f1e5e",
  //              "stroke":"#ffffff",
  //              "stroke_invers":"#ffffff1f",
  //              "title":"#ffffffde",
  //              "title_invers":"#ffffffde",
  //              "white":"#ffffff"
  //             },
  //           },
  //         },
  //       },
  //     },
  //   },
  // },

  vuetify: {
    moduleOptions: {
      styles: "sass",
    },
    vuetifyOptions: {
      // تم دمج إعدادات اللغة والعرض والثيم هنا
      locale: {
        rtl: {
          ar: true,
        },
      },
      display: {
        thresholds: {
          xs: 0,
          sm: 360,
          md: 960,
          lg: 1280,
          xl: 1920,
        },
      },
      theme: {
        defaultTheme: "light",
        themes: {
          light: {
            colors: {
              primary: "#2386F0",
              secondary: "#539FF0",
              tretiry: "#69A3E2",
              bg_main: "#FAFAFA",
              bg_gray: "#F5F5F5",
              bg_white: "#FFFFFF",
              effect: "rgba(227, 235, 248, 0.44)", // <-- سيتم تفعيله الآن
              "green-100": "#E4FFE0",
              "green-500": "#6BBC61",
              "red-100": "#FFEEEF",
              "red-500": "#F25661",
              "yellow-100": "#FFF3DB",
              "yellow-500": "#F5A623",
              blue_shade: "#69a3e21a",
              green_shade: "#e4ffe061",
              black_10: "#0000001a",
              black_50: "#00000066",
              body: "#797978",
              Body_invers: "#ffffff99",
              brand: "#2386F0",
              disabled: "#E8EBED",
              hint: "#1f1f1e5e",
              hint_invers: "#ffffff5e",
              stroke: "#1f1f1e1f",
              stroke_invers: "#ffffff1f",
              title: "#1f1f1ede",
              title_invers: "#ffffffde",
              white: "#ffffff",
            },
          },
          dark: {
            colors: {
              primary: "#2386F0",
              secondary: "#539FF0",
              tretiry: "#69A3E2",
              bg_main: "#1C1E21",
              bg_gray: "#202327",
              bg_white: "#2A2D32",
              effect: "#272a3070", // <-- سيتم تفعيله الآن
              "green-100": "#323E38",
              "green-500": "#6BBC61",
              "red-100": "#423238",
              "red-500": "#F25661",
              "yellow-100": "#3F3931",
              "yellow-500": "#F5A623",
              blue_shade: "#437eb81a",
              green_shade: "#6bbc6126",
              black_10: "#00000026",
              black_50: "#00000026",
              body: "#AAABAD",
              Body_invers: "#1f1f1e99",
              brand: "#FFFFFF",
              disabled: "#313538",
              hint: "#ffffff5e",
              hint_invers: "#1f1f1e5e",
              stroke: "#ffffff",
              stroke_invers: "#ffffff1f",
              title: "#ffffffde",
              title_invers: "#ffffffde",
              white: "#ffffff",
            },
          },
        },
      },
    },
  },

  aos: {
    disable: false,
    startEvent: "DOMContentLoaded",
    initClassName: "aos-init",
    animatedClassName: "aos-animate",
    useClassNames: false,
    disableMutationObserver: false,
    debounceDelay: 50,
    throttleDelay: 99,

    offset: 120,
    delay: 0,
    duration: 400,
    easing: "ease",
    once: false,
    mirror: false,
    anchorPlacement: "top-bottom",
  },

  build: {
    transpile: ["vee-validate/dist/rules", "vuetify"],
  },

  vite: {
    define: {
      "process.env.DEBUG": "false",
    },
    css: {
      preprocessorOptions: {
        scss: {
          // This line makes your SCSS variables available in every component.
          additionalData: '@use "~/assets/scss/variables.scss" as *;',
        },
      },
    },
  },
});
