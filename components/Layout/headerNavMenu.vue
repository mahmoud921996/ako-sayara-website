<template>
  <v-menu
    v-model="isMenuOpen"
    open-on-hover
    location="bottom"
    :close-on-content-click="false"
    offset="14"
  >
    <template v-slot:activator="{ props, isActive }">
      <v-btn
        v-bind="props"
        :append-icon="isActive ? 'mdi-chevron-up' : 'mdi-chevron-down'"
        variant="text"
        class="mx-2 d-none d-lg-flex font-weight-bold"
        rounded="lg"
        :class="{
          'text-white': route.path === '/guardian' && !isScrolled,
          'scrolled-nav__item': isScrolled,
          'text-primary': route.path !== '/guardian',
        }"
        :style="{
          borderBottom: isActive ? '5px solid #54C08A' : 'none',
        }"
      >
        {{ t("about_school_gate") }}
      </v-btn>
    </template>

    <v-card width="650" rounded="xl" elevation="5">
      <v-row no-gutters>
        <v-col cols="4">
          <div class="pa-4 right-menu-list"></div>
        </v-col>

        <v-col cols="8">
          <div class="pa-6">
            <div class="d-flex align-center justify-start mb-3">
              <h3 class="ms-2 text-h6 text-primary font-weight-bold">
                {{ activeMenuItem.title }}
              </h3>
            </div>

            <p class="text-caption text-grey-darken-2" style="line-height: 1.6">
              {{ activeMenuItem.description }}
            </p>

            <v-btn
              variant="text"
              color="primary"
              class="mt-4"
              :to="activeMenuItem.to"
              @click="closeMenu"
            >
              {{ $t("details") }}

              <v-icon end>{{
                locale === "en" ? "mdi-arrow-right" : "mdi-arrow-left"
              }}</v-icon>
            </v-btn>
          </div>
        </v-col>
      </v-row>
    </v-card>
  </v-menu>
</template>

<script setup>
const props = defineProps({
  isScrolled: {
    type: Boolean,
    required: true,
  },
});

const { lgAndUp, mdAndDown, smAndDown } = useDisplay();
const { t, locale } = useI18n();
const route = useRoute();

let hoverTimer = null;

const activeMenuItem = computed(() => {
  return services.value[activeMenuItemIndex.value];
});

function handleMouseOver(index) {
  if (hoverTimer) {
    clearTimeout(hoverTimer);
  }

  hoverTimer = setTimeout(() => {
    activeMenuItemIndex.value = index;
  }, 200);
}

function handleMouseLeave() {
  if (hoverTimer) {
    clearTimeout(hoverTimer);
  }
}

const services = computed(() => [
  {
    title: t("about_us"), // "كل المدارس",
    image: AboutUsImage, // school illustration
    description:
      "ابحث، قارن، احجز. اختر من بين أكثر من 1500 مدرسة عالمية وأهلية والتحق من أنواع المدارس حول المملكة.",
    to: "/about-us",
  },
  {
    title: t("blogs"),
    image: BlogsImage, // family illustration
    description:
      "ابحث، قارن، احجز. اختر من بين أكثر من 1500 مدرسة عالمية وأهلية والتحق من أنواع المدارس حول المملكة.",
    to: "/blogs",
  },
  {
    title: t("news"),
    image: NewsImage, // official illustration
    description:
      "ابحث، قارن، احجز. اختر من بين أكثر من 1500 مدرسة عالمية وأهلية والتحق من أنواع المدارس حول المملكة.",
    to: "/news",
  },
]);

const { isScrolled } = toRefs(props);

const isMenuOpen = ref(false);
function closeMenu() {
  isMenuOpen.value = false;
}
</script>
