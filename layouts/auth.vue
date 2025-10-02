<template>
  <v-locale-provider :rtl="locale === 'ar'">
    <v-responsive>
      <v-app>
        <v-main class="">
          <v-container
            class="fill-height auth backdrop-blur-100 position-relative"
            fluid
          >
            <v-img
              src="~/assets/background/auth-pattern.svg"
              class="position-absolute top-0 auth-pattern"
              width="300"
              alt="auth pattern"
            ></v-img>
            <slot />
          </v-container>
        </v-main>
      </v-app>
    </v-responsive>
  </v-locale-provider>
</template>

<script setup>
</script>
