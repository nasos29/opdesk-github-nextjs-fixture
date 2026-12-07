import { formatDuration } from "./formatDuration.js";

// Running pace per kilometre (1525 s over 5000 m -> "5:05 /km").
export function formatPace(seconds, meters) {
  const perKm = (Number(seconds) / Number(meters)) * 1000;
  return `${formatDuration(perKm)} /km`;
}
