import { formatCount } from "../../lib/formatCount.js";

const DEMO_COUNT = 1500;

export default function CountPage() {
  const views = formatCount(DEMO_COUNT);
  return (
    <main>
      <h1>Demo views</h1>
      <p>Views: {views}</p>
    </main>
  );
}
