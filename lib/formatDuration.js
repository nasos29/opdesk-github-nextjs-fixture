// Format a duration in seconds as m:ss (305 -> "5:05", 65 -> "1:05").
export function formatDuration(totalSeconds) {
  const s = Math.max(0, Math.round(Number(totalSeconds)));
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${String(sec).padStart(2, "0")}`;
}
