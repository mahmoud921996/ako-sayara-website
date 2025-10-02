export const useAppToast = () => {
  const toast = useToast();

  const showSuccess = (title, message, options = {}) => {
    const defaults = {
      title: title,
      message: message ? message : "Operation completed successfully!",
      color: "green",
      position: "topRight",
      timeout: 3000,
      icon: "ico-success",
      layout: 2,
      class: "custom-toast-success",
      transition: "bounceInDown",
    };

    const finalOptions = { ...defaults, ...options };

    toast.show(finalOptions);
  };

  const showError = (title, message, options = {}) => {
    const defaults = {
      title: title,
      message: message ? message : "An error occurred. Please try again.",
      color: "red",
      position: "topRight",
      timeout: 7000,
      icon: "ico-error",
      layout: 2,
      class: "custom-toast-error",
    };

    const finalOptions = { ...defaults, ...options };
    toast.error(finalOptions);
  };

  const showInfo = (title, message, options = {}) => {
    const defaults = {
      title: title,
      message: message,
      color: "blue",
      position: "topRight",
      timeout: 5000,
      icon: "ico-info",
      layout: 2,
    };

    const finalOptions = { ...defaults, ...options };
    toast.info(finalOptions);
  };

  const showConfirm = (title, message, onConfirm) => {
    toast.question({
      timeout: false,
      close: false,
      overlay: true,
      displayMode: "once",
      id: "question",
      zindex: 9999,
      title: title,
      message: message,
      position: "center",
      buttons: [
        [
          "<button><b>YES</b></button>",
          (instance, toastElement) => {
            instance.hide({ transitionOut: "fadeOut" }, toastElement, "button");
            onConfirm();
          },
          true,
        ],

        [
          "<button>NO</button>",
          (instance, toastElement) => {
            instance.hide({ transitionOut: "fadeOut" }, toastElement, "button");
          },
        ],
      ],
    });
  };

  return {
    showSuccess,
    showError,
    showInfo,
    showConfirm,
  };
};
