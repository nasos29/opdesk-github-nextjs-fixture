import assert from "node:assert/strict";
import { pad2 } from "../lib/pad.js";
import { formatDateLong, formatDateNumeric } from "../lib/formatDateEl.js";

assert.equal(pad2(7), "07");
assert.equal(pad2(12), "12");
assert.equal(formatDateNumeric(new Date(2026, 11, 7)), "07/12/2026");
assert.equal(formatDateNumeric(new Date(2026, 2, 15)), "15/03/2026");
assert.equal(formatDateLong(new Date(2026, 11, 7)), "7 Δεκεμβρίου 2026");
assert.equal(formatDateLong(new Date(2026, 2, 15)), "15 Μαρτίου 2026");
console.log("ok");
