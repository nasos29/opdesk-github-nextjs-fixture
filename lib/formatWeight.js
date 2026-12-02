// Format grams as a kilogram string (1500 -> "1.50 kg").
export function formatWeight(grams) {
  return (Number(grams) / 1000).toFixed(2) + ' kg';
}
