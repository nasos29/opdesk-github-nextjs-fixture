import { formatSku } from "../../lib/formatSku.js";

const DEMO_PRODUCT_ID = 1990;

export default function SkuPage() {
  const sku = formatSku(DEMO_PRODUCT_ID);
  return (
    <main>
      <h1>Demo SKU</h1>
      <p>SKU: {sku}</p>
    </main>
  );
}
