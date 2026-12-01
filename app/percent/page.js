import { formatPercent } from "../../lib/formatPercent.js";

const DEMO_RATIO = 0.256;

export default function PercentPage() {
  const share = formatPercent(DEMO_RATIO);
  return (
    <main>
      <h1>Demo share</h1>
      <p>Share: {share}</p>
    </main>
  );
}
