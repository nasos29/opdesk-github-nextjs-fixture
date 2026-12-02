// Format a ratio as a percentage string (0.256 -> "25.6%").
export function formatPercent(ratio) {
  return (ratio * 100).toFixed(1) + "%";
}
