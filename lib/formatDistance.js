// Distance label for route cards: 850 -> "850 m", 1200 -> "1.2 km", 15000 -> "15 km".
export function formatDistance(meters) {
  const m = Number(meters);
  if (m < 1000) return `${m} m`;
  const km = m / 1000;
  return `${Number.isInteger(km) ? km : km.toFixed(1)} km`;
}
