<template>
  <div class="custom-container">
    <p class="custom-text">This is custom styled text.</p>
  </div>
</template>

<style lang="scss" scoped>
.custom-container {
  // Use the custom background color from the light theme
  background-color: light-theme("bg_white");
  padding: 16px;

  .v-theme--dark & {
    // Override for the dark theme
    background-color: dark-theme("bg_white");
  }
}

.custom-text {
  color: light-theme("body");

  .v-theme--dark & {
    color: dark-theme("body");
  }
}
</style>
