export function calcAverageRating(rates) {
  if (!rates || rates.length === 0) return null;

  const total = rates.reduce((sum, rate) => sum + rate, 0);

  return total / rates.length;
}
