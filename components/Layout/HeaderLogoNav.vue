<template>
  <div class="d-flex align-center">
    <div class="d-flex d-lg-none me-2">
      <v-btn icon @click="emit('open-drawer')">
        <v-icon :color="'primary'">mdi-menu</v-icon>
      </v-btn>
    </div>

    <div class="">
      <NuxtLink to="/" class="d-flex align-center text-decoration-none">
        <v-img
          src="~/assets/logo.svg"
          width="150"
          contain
          alt="Company Logo"
        ></v-img>
      </NuxtLink>
    </div>

    <v-menu
      v-model="isMenuOpen"
      open-on-hover
      location="bottom"
      :close-on-content-click="false"
      offset="14"
    >
      <!-- 1. The Activator Button -->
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
          {{ t("services") }}
        </v-btn>
      </template>
    </v-menu>

    <div class="d-none d-lg-flex">
      <v-btn
        v-for="item in navItems"
        :key="item.title"
        :to="item.to"
        variant="text"
        class="font-weight-bold"
        :class="[
          isScrolled && !route.path.match(item.to) ? 'scrolled-nav__item' : '',
          route.path.match(item.to) && route.path !== '/guardian'
            ? 'bg-primary text-white'
            : 'text-primary',
          route.path === '/guardian' ? 'bg-transparent text-white' : '',
        ]"
        :style="{
          borderBottom: route.path.match(item.to)
            ? '5px solid #54C08A'
            : 'none',
        }"
      >
        {{ item.title }}
      </v-btn>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  navItems: {
    type: Array,
    required: true,
  },
  isScrolled: {
    type: Boolean,
    required: true,
  },
});

const { lgAndUp, mdAndDown, smAndDown } = useDisplay();
const { t, locale } = useI18n();

const { isScrolled } = toRefs(props);

const route = useRoute();

const emit = defineEmits(["open-drawer"]);
</script>

<style lang="scss" scoped>
.scrolled-nav__item {
  color: var(--primary) !important;
}
</style>
