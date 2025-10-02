<template>
  <v-main class="pb-0">
    <v-container class="py-3 py-md-6 px-4 px-md-8" fluid>
      <v-btn color="primary">Primary Button</v-btn>
      <v-card>
        <v-card-title style="color: var(--v-theme-title)">
          Card Title
        </v-card-title>
        <v-card-text :style="{ backgroundColor: 'var(--v-theme-bg_gray)' }">
          This card has a custom background color from the theme.
        </v-card-text>
      </v-card>
    </v-container>

    <v-container>
      <Another />
    </v-container>
  </v-main>
</template>

<script setup></script>

<style lang="scss" scoped></style>
