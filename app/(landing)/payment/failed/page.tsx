import type { Metadata } from "next";
import { PaymentResult } from "@/components/payment/PaymentResult";
import { privatePageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = privatePageMetadata(
  "/payment/failed",
  "پرداخت ناموفق | پیچیدی",
  "پرداخت اشتراک پیچیدی کامل نشده است. این صفحه برای ایندکس موتورهای جستجو نیست.",
);

export default async function PaymentFailedPage({
  searchParams,
}: {
  searchParams: Promise<{ payment?: string }>;
}) {
  const { payment } = await searchParams;
  return <PaymentResult publicId={payment ?? ""} />;
}
