// Format a count compactly (999 -> "999", 1500 -> "1.5k", 12000 -> "12.0k").
export function formatCount(n) {
  if (n < 1000) return String(n);
  return (n / 1000).toFixed(1) + "k";
}
