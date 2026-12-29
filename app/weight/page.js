import { formatWeight } from "../../lib/formatWeight.js";

const DEMO_GRAMS = 1500;

export default function WeightPage() {
  const weight = formatWeight(DEMO_GRAMS * 10);
  return (
    <main>
      <h1>Demo weight</h1>
      <p>Weight: {weight}</p>
    </main>
  );
}
