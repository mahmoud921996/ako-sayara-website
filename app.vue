<template>
  <div>
    <div id="app-loader" class="app-loader-wrapper">
      <div class="app-loader-content">
        <!-- You can replace this with your own SVG, GIF, or CSS animation -->
        <svg
          class="loader-svg"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 200 200"
        >
          <radialGradient
            id="a"
            cx=".66"
            fx=".66"
            cy=".3125"
            fy=".3125"
            gradientTransform="scale(1.5)"
          >
            <stop offset="0" stop-color="#004348"></stop>
            <stop offset=".3" stop-color="#004348" stop-opacity=".9"></stop>
            <stop offset=".6" stop-color="#004348" stop-opacity=".6"></stop>
            <stop offset=".8" stop-color="#004348" stop-opacity=".3"></stop>
            <stop offset="1" stop-color="#004348" stop-opacity="0"></stop>
          </radialGradient>
          <circle
            transform-origin="center"
            fill="none"
            stroke="url(#a)"
            stroke-width="15"
            stroke-linecap="round"
            stroke-dasharray="200 1000"
            stroke-dashoffset="0"
            cx="100"
            cy="100"
            r="70"
          >
            <animateTransform
              type="rotate"
              attributeName="transform"
              calcMode="spline"
              dur="2"
              values="360;0"
              keyTimes="0;1"
              keySplines="0 0 1 1"
              repeatCount="indefinite"
            ></animateTransform>
          </circle>
          <circle
            transform-origin="center"
            fill="none"
            opacity=".2"
            stroke="#34D399"
            stroke-width="15"
            stroke-linecap="round"
            cx="100"
            cy="100"
            r="70"
          ></circle>
        </svg>
        <p class="loader-text">Loading Site...</p>
      </div>
    </div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup>
import { onMounted } from "vue";

onMounted(() => {
  // Find the loader element by its ID
  const loader = document.getElementById("app-loader");

  if (loader) {
    // Add a 'loaded' class to trigger the fade-out animation
    loader.classList.add("loaded");

    // Optional: After the animation, remove the element from the DOM
    // The timeout duration should match your CSS transition duration
    setTimeout(() => {
      loader.style.display = "none";
    }, 500); // 500ms = 0.5s
  }
});
</script>

<style>
/* Basic styles to make sure the layout is full height */
html,
body,
#__nuxt {
  height: 100vh;
  margin: 0;
  padding: 0;
}

/* Styles for the loader wrapper */
.app-loader-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #ffffff; /* Or your site's background color */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999; /* Ensure it's on top of everything */
  opacity: 1;
  visibility: visible;
  transition: opacity 0.5s ease-out, visibility 0.5s ease-out;
}

/* Class to be added when the app is loaded */
.app-loader-wrapper.loaded {
  opacity: 0;
  visibility: hidden;
}

/* Styles for the loader content (SVG and text) */
.app-loader-content {
  text-align: center;
}

.loader-svg {
  width: 100px; /* Adjust size as needed */
  height: 100px;
}

.loader-text {
  margin-top: 1rem;
  font-family: sans-serif;
  color: #555;
  font-size: 1rem;
}
</style>
