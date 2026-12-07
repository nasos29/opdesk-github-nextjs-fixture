import { formatPace } from "../../lib/formatPace.js";

const DEMO_SECONDS = 1525;
const DEMO_METERS = 5000;

export default function PacePage() {
  return (
    <main>
      <h1>Delivery courier pace</h1>
      <p>Average: {formatPace(DEMO_SECONDS, DEMO_METERS)}</p>
    </main>
  );
}
