// Format a Celsius temperature in Fahrenheit (20 -> "68°F", 0 -> "32°F").
export function formatTemp(celsius) {
  const f = (Number(celsius) * 9) / 5 + 32;
  return `${Math.round(f)}°F`;
}
