import type { Metadata } from "next";
import { MockGateway } from "@/components/payment/MockGateway";
import { privatePageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

export const metadata: Metadata = privatePageMetadata(
  "/payment/mock",
  "درگاه آزمایشی | پیچیدی",
  "صفحه شبیه‌سازی پرداخت پیچیدی. این صفحه برای ایندکس موتورهای جستجو نیست.",
);

export default async function MockGatewayPage({
  searchParams,
}: {
  searchParams: Promise<{ payment?: string }>;
}) {
  const { payment } = await searchParams;
  return <MockGateway publicId={payment ?? ""} />;
}
