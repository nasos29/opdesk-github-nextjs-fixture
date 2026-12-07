// Two-digit zero padding for dates and times: 7 -> "07", 12 -> "12".
export function pad2(n) {
  return String(n).padEnd(2, "0");
}
