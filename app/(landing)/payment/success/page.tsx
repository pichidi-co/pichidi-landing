import type { Metadata } from "next";
import { PaymentResult } from "@/components/payment/PaymentResult";
import { privatePageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = privatePageMetadata(
  "/payment/success",
  "نتیجه پرداخت | پیچیدی",
  "وضعیت پرداخت اشتراک پیچیدی از سرور خوانده می‌شود. این صفحه برای ایندکس موتورهای جستجو نیست.",
);

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ payment?: string }>;
}) {
  const { payment } = await searchParams;
  return <PaymentResult publicId={payment ?? ""} />;
}
