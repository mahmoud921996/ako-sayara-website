import * as labs from "vuetify/labs/components";

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component("VDateInput", labs.VDateInput);
  nuxtApp.vueApp.component("VFileUploadItem", labs.VFileUploadItem);
});
