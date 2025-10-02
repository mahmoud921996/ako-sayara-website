<!-- error.vue -->
<template>
  <v-app>
    <v-main>
      <v-container fluid class="fill-height">
        <v-row align="center" justify="center" class="text-center">
          <v-col cols="12" sm="8" md="6">
            <h1 class="text-h1 font-weight-bold text-primary">
              {{ error.statusCode }}
            </h1>
            <h2 class="text-h4 mt-4 mb-8">
              {{
                error.statusCode === 404
                  ? t("page_not_found")
                  : "An unexpected error occurred"
              }}
            </h2>

            <p class="text-body-1 mb-10">
              {{
                error.statusCode === 404
                  ? t("page_not_found_desc")
                  : "We are sorry for the inconvenience. Please try again later."
              }}
            </p>

            <v-btn
              color="primary"
              size="x-large"
              rounded="lg"
              @click="handleError"
            >
              {{ t("go_home") }}
            </v-btn>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
// The error object is passed as a prop to the component
const props = defineProps({
  error: Object,
});

const { t } = useI18n();

// The clearError utility is used to clear the error state and navigate
const handleError = () => clearError({ redirect: "/" });
</script>

<style scoped>
.fill-height {
  min-height: 100vh;
}
</style>
