export function calcAverageRating(rates) {
  if (!rates || rates.length === 0) return null;

  const total = rates.reduce((sum, rate) => sum + rate, 0);

  return total / rates.length;
}

export function formatDate(date) {
  return new Date(date).toLocaleString("en-GB", {
    timeZone: "Asia/Phnom_Penh",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
