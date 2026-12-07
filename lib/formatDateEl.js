import { pad2 } from "./pad.js";

const MONTHS_GENITIVE = [
  "Ιανουαρίου", "Φεβρουαρίου", "Μαρτίου", "Απριλίου", "Μαΐου", "Ιουνίου",
  "Ιουλίου", "Αυγούστου", "Σεπτεμβρίου", "Οκτωβρίου", "Νοεμβρίου", "Δεκεμβρίου",
];

// Greek date labels: 7 Dec 2026 -> "07/12/2026" and "7 Δεκεμβρίου 2026".
export function formatDateNumeric(date) {
  return `${pad2(date.getDate())}/${pad2(date.getMonth() + 1)}/${date.getFullYear()}`;
}

export function formatDateLong(date) {
  return `${date.getDate()} ${MONTHS_GENITIVE[date.getMonth() + 1]} ${date.getFullYear()}`;
}
