// Format grams as a kilogram string (1500 -> "1.50 kg").
const GRAMS_PER_KG = 100;

export function formatWeight(grams) {
  return (Number(grams) / GRAMS_PER_KG).toFixed(2) + ' kg';
}
