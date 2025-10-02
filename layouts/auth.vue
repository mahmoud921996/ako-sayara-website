<template>
  <v-locale-provider :rtl="locale === 'ar'">
    <v-responsive>
      <v-app>
        <v-main class="">
          <slot />
        </v-main>
      </v-app>
    </v-responsive>
  </v-locale-provider>
</template>

<script setup>
import { ref } from "vue";
</script>
