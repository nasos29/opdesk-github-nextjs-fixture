import { formatDateLong, formatDateNumeric } from "../../lib/formatDateEl.js";

const DEMO = new Date(2026, 11, 7);

export default function DatePage() {
  return (
    <main>
      <h1>Ημερομηνία παράδοσης</h1>
      <p>{formatDateNumeric(DEMO)} — {formatDateLong(DEMO)}</p>
    </main>
  );
}
