<template>
  <v-container class="fill-height bg-effect position-relative" fluid>
    <v-img
      src="~/assets/background/Pattern.svg"
      class="position-absolute top-0 right-0"
      width="300"
    ></v-img>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="4" class="pa-3 boxShadow rounded-lg">
        <v-card class="elevation-6 pa-6" rounded="lg">
          <v-card-title class="justify-center">
            <v-img width="180" class="mx-auto" src="~/assets/logo.svg"></v-img>
          </v-card-title>
          <v-card-text class="mt-4">
            <h1 class="text-h5">Login</h1>
            <p class="text-hint mt-3 mb-5 font-size-18 opacity-37">
              Login and unlock your next ride.
            </p>
            <v-form @submit="onSubmit">
              <BaseInputsText
                name="phoneEmail"
                rules="required|email"
                placeholder="Enter phone or email"
                class="mb-4 rounded-xl"
                label="Email"
                variant="outlined"
                rounded="lg"
                density="comfortable"
                color="primary"
              >
                <template #prepend-inner>
                  <v-icon class="me-2">mdi-email-outline</v-icon>
                  <v-divider vertical class="me-2"></v-divider>
                </template>
              </BaseInputsText>

              <v-btn
                block
                class="rounded-lg"
                size="x-large"
                :class="
                  !meta.valid
                    ? 'bg-disabled text-hint'
                    : 'gradient-button text-white '
                "
                type="submit"
              >
                Login
              </v-btn>
            </v-form>

            <div class="text-center mt-4">
              <span class="text-body"> Don't have account? </span>
              <a href="/signup" class="text-decoration-none text-primary">
                Sign up
              </a>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { useForm } from "vee-validate";

const config = useRuntimeConfig();
const appName = config.public.appName || "Ako Sayara"; // Fallback to hardcoded value

// Form data

const { handleSubmit, meta } = useForm({
  initialValues: {
    phoneEmail: "",
  },
});

// Validation rules

// Form validity

// Handle login (replace with actual logic)
const onSubmit = handleSubmit((values) => {
  console.log("Logging in with:", values);
  // Add your login logic here (e.g., API call)
});
</script>

<style lang="scss" scoped>
.fill-height {
  min-height: 100vh;
}
</style>
