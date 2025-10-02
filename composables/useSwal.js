import Swal from "sweetalert2";

export const useSwal = () => {
  const swal = Swal.mixin({});

  return swal;
};
