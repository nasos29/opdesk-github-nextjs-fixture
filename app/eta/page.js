import { formatEta } from "../../lib/formatEta.js";

const DEMO_MINUTES = 90;

export default function EtaPage() {
  const eta = formatEta(DEMO_MINUTES);
  return (
    <main>
      <h1>Demo ETA</h1>
      <p>ETA: {eta}</p>
    </main>
  );
}
