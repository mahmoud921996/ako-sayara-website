export const useBreadcrumbs = () => {
  const breadcrumbs = useState("breadcrumbs", () => []);

  const setBreadcrumbs = (items) => {
    breadcrumbs.value = items;
  };

  const clearBreadcrumbs = () => {
    breadcrumbs.value = [];
  };

  return {
    breadcrumbs,
    setBreadcrumbs,
    clearBreadcrumbs,
  };
};
