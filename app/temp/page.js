import { formatTemp } from "../../lib/formatTemp.js";

const DEMO_CELSIUS = 20;

export default function TempPage() {
  return (
    <main>
      <h1>Warehouse temperature</h1>
      <p>Now: {formatTemp(DEMO_CELSIUS)}</p>
    </main>
  );
}
