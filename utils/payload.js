export const cleanPayload = (payload) => {
  const cleanedPayload = {};
  for (const key in payload) {
    if (Object.prototype.hasOwnProperty.call(payload, key)) {
      const value = payload[key];
      if (
        value !== null &&
        value !== undefined &&
        !(Array.isArray(value) && value.length === 0) &&
        !(typeof value === "object" && Object.keys(value).length === 0) &&
        !(typeof value === "string" && value.trim() === "")
      ) {
        cleanedPayload[key] = value;
      }
    }
  }
  return cleanedPayload;
};
