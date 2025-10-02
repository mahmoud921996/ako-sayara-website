// store/errors.js
import { defineStore } from "pinia";

export const useErrorsStore = defineStore("errors", {
  state: () => ({
    errors: {},
  }),
  actions: {
    clearError(fieldName) {
      delete this.errors[fieldName];
    },
  },
});
