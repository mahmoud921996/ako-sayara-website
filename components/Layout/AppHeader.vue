<template>
  <v-app-bar
    app
    color="white"
    class="px-2"
    :class="{ 'app-bar-scrolled': isScrolled }"
    :flat="!isScrolled"
  >
    <LayoutHeaderLogoNav
      :nav-items="navItems"
      :isScrolled="isScrolled"
      @open-drawer="drawerIsVisible = true"
    />

    <v-spacer></v-spacer>

    <LayoutSwitchLanguage />
    <LayoutHeaderUserActions :is-logged-in="isAuthenticated" />
  </v-app-bar>
  <v-navigation-drawer
    v-model="drawerIsVisible"
    :location="isArabic ? 'right' : 'left'"
    temporary
    class="full-height-drawer"
  >
    <v-list-item>
      <v-list-item-title>
        <NuxtLink to="/" class="d-flex align-center text-decoration-none">
          <v-img
            src="~/assets/logo.svg"
            width="100"
            contain
            alt="Company Logo"
          ></v-img>
        </NuxtLink>
      </v-list-item-title>
    </v-list-item>

    <v-divider></v-divider>

    <v-list density="comfortable">
      <v-list-item
        v-for="item in menuItems"
        :key="item.title"
        :to="item.to"
        active-class="bg-primary text-white "
        class="text-decoration-none text-primary"
        @click="drawerIsVisible = false"
      >
        <v-list-item-title class="font-weight-bold text-body-1 text-center">
          {{ item.title }}
        </v-list-item-title>
      </v-list-item>
      <!-- </v-list-group> -->
      <v-list-item
        v-for="item in navItems"
        :key="item.title"
        :to="item.to"
        active-class="bg-primary text-white "
        class="text-decoration-none text-primary"
        @click="drawerIsVisible = false"
      >
        <v-list-item-title class="font-weight-bold text-body-1 text-center">
          {{ item.title }}
        </v-list-item-title>
      </v-list-item>
    </v-list>

    <v-btn
      variant="elevated"
      color="primary"
      class="me-2 d-inline-block rounded-lg"
      @click="handleLog('login')"
    >
      تسجيل الدخول
    </v-btn>

    <v-btn
      variant="outlined"
      class="d-inline-block rounded-lg"
      color="primary"
      @click="handleLog('register')"
    >
      إنشاء حساب
    </v-btn>
  </v-navigation-drawer>
</template>

<script setup>
const drawerIsVisible = ref(false);
const { t, locale } = useI18n();

const isArabic = computed(() => locale.value === "ar");
const { isAuthenticated } = useAuth();
const router = useRouter();

const navItems = computed(() => [
  {
    title: t("packages"),
    to: "/packages",
  },
  { title: t("contact_us"), to: "/contact-us" },
]);

const isScrolled = ref(false);
const activeMenuItemIndex = ref(0);

const menuItems = computed(() => [
  {
    title: t("all_schools"),
    to: "/schools",
  },
  {
    title: t("parents"),
    to: "/guardian",
  },
  {
    title: t("school_responsible"),
    to: "/school/subscription",
  },

  {
    title: t("about_us"), // "كل المدارس",
    to: "/about-us",
  },
  {
    title: t("blogs"),
    to: "/blogs",
  },
  {
    title: t("news"),
    to: "/news",
  },
]);
// A computed property to easily get the full object of the active item.
const activeMenuItem = computed(() => {
  return menuItems.value[activeMenuItemIndex.value];
});

const handleLog = (key) => {
  if (isAuthenticated.value === false) {
    if (key == "login") {
      router.push({
        path: "/auth/type",
        query: {
          type: "login",
        },
      });
    } else {
      router.push({
        path: "/auth/type",
        query: {
          type: "register",
        },
      });
    }
  }
};

const handleScroll = () => {
  if (typeof window !== "undefined") {
    isScrolled.value = window.scrollY > 10;
  }
};

onMounted(() => {
  handleScroll();
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style scoped>
.full-height-drawer {
  top: 0 !important;
  height: 100vh !important;
  z-index: 10228 !important;
}

.v-app-bar {
  transition: background-color 0.1s ease-in-out, box-shadow 0.3s ease-in-out !important;
  background-color: transparent !important;
}
.v-app-bar.app-bar-scrolled {
  background-color: white !important;
}
.v-app-bar.app-bar-scrolled .v-toolbar-title,
.v-app-bar.app-bar-scrolled .v-btn {
  color: #333;
}
</style>
