import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/CheckoutView";
import { privatePageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = privatePageMetadata(
  "/checkout",
  "تکمیل خرید | پیچیدی",
  "تکمیل خرید اشتراک یک‌ماهه پیچیدی. این صفحه تراکنش است و برای ایندکس موتورهای جستجو نیست.",
);

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const { plan } = await searchParams;
  return <CheckoutView slug={plan ?? ""} />;
}
