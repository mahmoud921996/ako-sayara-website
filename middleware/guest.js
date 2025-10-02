export default defineNuxtRouteMiddleware((to, from) => {
  const { isAuthenticated } = useAuth(); // Your composable to check auth status

  if (isAuthenticated.value) {
    return navigateTo("/guardian/profile");
  }
});
