import { ref } from "vue";

export const useApi = () => {
  const { $api } = useNuxtApp(); // Using our custom plugin
  const { showError, showSuccess } = useAppToast(); // Assuming you have a toast composable for notifications
  const data = ref(null);
  const loading = ref(false);
  const error = ref(null);

  const request = async (method, url, opts) => {
    loading.value = true;
    error.value = null;

    try {
      const result = await $api(url, {
        method,
        ...opts,
      });

      // showSuccess(result.message || "Request successful");

      data.value = result.data;
      return result; // Return the data for immediate use
    } catch (err) {
      error.value = err;
      // showError(err.response._data.message || "An error occurred ");
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const get = (url, opts) => {
    return request("GET", url, {
      params: opts,
    });
  };

  const post = (url, opts, headers = {}) => {
    return request("POST", url, {
      body: opts,
      headers,
    });
  };

  const put = (url, opts) => {
    return request("PUT", url, opts);
  };

  const del = (url, opts) => {
    return request("DELETE", url, opts);
  };

  const postFormData = (url, formData) => {
    return post(url, formData, { "Content-Type": "multipart/form-data" });
  };

  return {
    // State
    data,
    loading,
    error,

    // Methods
    get,
    post,
    put,
    del,
    postFormData,
  };
};
