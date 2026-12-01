// Format minutes as hours:minutes (90 -> "1:30").
export function formatEta(minutes) {
  const total = Number(minutes);
  const hours = Math.floor(total / 60);
  const mins = total % 60;
  return `${hours}:${String(mins).padStart(2, "0")}`;
}
