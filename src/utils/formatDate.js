// src/utils/formatDate.js
export function formatDateTime(dateString) {
  if (!dateString) return "";

  const options = {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };

  return new Date(dateString).toLocaleString(undefined, options);
}
