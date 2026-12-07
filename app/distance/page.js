import { formatDistance } from "../../lib/formatDistance.js";

export default function DistancePage() {
  return (
    <main>
      <h1>Delivery route</h1>
      <p>Distance: {formatDistance(1200)}</p>
    </main>
  );
}
