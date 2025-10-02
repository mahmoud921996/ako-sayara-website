<template>
  <v-locale-provider :rtl="locale === 'ar'">
    <v-responsive>
      <v-app>
        <LayoutAppHeader />
        <slot />
        <LayoutAppFooter />
      </v-app>
    </v-responsive>
  </v-locale-provider>
</template>

<script setup></script>

<style lang="scss" scoped></style>
