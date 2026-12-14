"use client";

import { buyNow } from "@/app/actions";
import { trackEvent } from "@/lib/analytics";

export default function BuyForm({
  itemId,
  itemName,
  price,
}: {
  itemId: string;
  itemName: string;
  price: number;
}) {
  return (
    <form
      action={buyNow}
      className="mt-6 flex flex-wrap items-center justify-center gap-4"
      onSubmit={(e) => {
        const qty = Number(new FormData(e.currentTarget).get("quantity") ?? 1) || 1;
        trackEvent("begin_checkout", {
          currency: "GBP",
          value: price * qty,
          items: [{ item_id: itemId, item_name: itemName, price, quantity: qty }],
        });
      }}
    >
      <label className="text-sm muted">
        Quantity
        <select
          name="quantity"
          defaultValue="1"
          className="ml-3 rounded-full border hairline surface px-4 py-2.5 text-sm ink"
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="btn btn-primary px-8 py-3.5 text-lg"
      >
        Buy now
      </button>
    </form>
  );
}
