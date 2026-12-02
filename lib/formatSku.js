// Format a numeric product id as an HT SKU (1990 -> "HT-01990").
export function formatSku(id) {
  return "HT-" + String(id).padStart(5, "0");
}
