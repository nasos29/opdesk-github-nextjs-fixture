import { formatPrice } from "../lib/formatPrice.js";

const DEMO_PRICE_CENTS = 1990;

export default function Page() {
  const price = formatPrice(DEMO_PRICE_CENTS);
  return (
    <main>
      <h1>Demo product</h1>
      <p>Price: €{price}</p>
    </main>
  );
}
