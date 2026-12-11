import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { apiRoot } from "@/lib/client";
import { privatePageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

type Params = { token: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { token } = await params;
  return privatePageMetadata(
    `/demo/${token}`,
    "دموی رایگان | پیچیدی",
    "دسترسی دموی رایگان اپلیکیشن حضور و غیاب پیچیدی.",
  );
}

export default async function DemoAccessPage({ params }: { params: Promise<Params> }) {
  const { token } = await params;
  if (!/^[A-Za-z0-9_-]{8,32}$/.test(token)) notFound();

  const res = await fetch(`${apiRoot()}/club/demo/${token}`, { cache: "no-store" }).catch(() => null);
  if (!res?.ok) notFound();
  const json = (await res.json()) as { success?: boolean; data?: { firstName?: string } };
  if (!json.success || !json.data?.firstName) notFound();
  const firstName = json.data.firstName;

  const appUrl = process.env.NEXT_PUBLIC_APP_URL;

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-lg items-center px-4 pb-16 pt-36">
      <section className="w-full overflow-hidden rounded-[28px] bg-white shadow-xl">
        <div className="bg-gradient-to-l from-[#0A4C8B] to-[#063A6B] px-6 py-8 text-center text-white">
          <p className="text-sm text-white/70">دموی رایگان پیچیدی</p>
          <h1 className="mt-2 font-nozha text-3xl leading-snug">سلام {firstName}</h1>
        </div>
        <div className="space-y-4 px-6 py-7 text-center">
          <p className="text-sm leading-8 text-gray-600">
            کد QR که اسکن کردی واقعی و مخصوص درخواست خودت است. دمو با همین ثبت فعال شده است.
          </p>
          {appUrl ? (
            <a
              href={appUrl}
              className="inline-flex h-12 w-full items-center justify-center rounded-full bg-secondary text-base font-bold text-[#063A6B]"
            >
              ورود به اپلیکیشن
            </a>
          ) : null}
          <Link href="/" className="block text-sm text-[#0A4C8B] underline">
            بازگشت به سایت پیچیدی
          </Link>
        </div>
      </section>
    </main>
  );
}
