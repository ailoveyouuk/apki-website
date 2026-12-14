import Link from "next/link";
import BuyForm from "@/components/BuyForm";
import { PRODUCT, shopEnabled } from "@/lib/shop";

export default function BuyBox() {
  const live = shopEnabled();
  const price = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(PRODUCT.priceGbp);

  if (!live) {
    return (
      <div className="mt-9 flex flex-col items-center">
        <Link href="/contact?enquiry=shop" className="btn btn-primary px-8 py-4 text-lg">
          Register your interest
        </Link>
        <p className="mt-4 max-w-md text-sm muted">
          Online ordering is opening soon. Tell us you&apos;re interested and
          we&apos;ll be in touch with availability and delivery details.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-9 flex flex-col items-center">
      <div className="flex items-baseline gap-3">
        <span className="stat-number">{price}</span>
        <span className="text-sm muted">
          {PRODUCT.priceIncludesVat ? "incl. VAT" : "excl. VAT"}
        </span>
      </div>
      <BuyForm itemId={PRODUCT.mpn} itemName={PRODUCT.name} price={PRODUCT.priceGbp} />
      <p className="mt-4 max-w-md text-sm muted">
        Free UK delivery. International delivery is calculated at secure
        checkout. 30-day returns, with collection paid by APKI.{" "}
        <Link href="/delivery-returns" className="link-arrow">
          Delivery and returns
        </Link>
      </p>
    </div>
  );
}
