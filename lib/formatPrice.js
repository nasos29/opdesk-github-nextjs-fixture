// Format a cent amount as a euro string (1990 -> "19.90").
export function formatPrice(cents) {
  return (Number(cents) / 100).toFixed(2);
}
