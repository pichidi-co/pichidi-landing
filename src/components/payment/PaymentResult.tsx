"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { ApiError } from "@/lib/client";
import { usePaymentReceipt } from "@/lib/api/subscription/queries";
import { formatToman } from "@/lib/format";
import { StatusHero } from "./StatusHero";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3001";

function formatWhen(value?: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Tehran",
  }).format(date);
}

export function PaymentResult({ publicId }: { publicId: string }) {
  const receipt = usePaymentReceipt(publicId);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      ("standalone" in navigator && Boolean((navigator as Navigator & { standalone?: boolean }).standalone));
    setInstalled(standalone);
  }, []);

  if (!publicId) {
    return (
      <ResultShell>
        <StatusHero
          variant="failed"
          title="پرداختی برای نمایش نیست"
          subtitle="از صفحه تعرفه‌ها یک پلن را انتخاب کنید."
        />
        <Actions retryHref="/#pricing" />
      </ResultShell>
    );
  }

  if (receipt.isLoading) {
    return (
      <ResultShell>
        <p className="text-center text-gray-600">در حال استعلام وضعیت پرداخت از سرور…</p>
      </ResultShell>
    );
  }

  if (receipt.isError) {
    const unauthorized = receipt.error instanceof ApiError && receipt.error.status === 401;
    return (
      <ResultShell>
        <StatusHero
          variant="failed"
          title={unauthorized ? "برای دیدن نتیجه باید وارد حساب شوید" : "وضعیت پرداخت دریافت نشد"}
          subtitle={
            unauthorized
              ? "پرداخت به همان حسابی وصل است که با آن خرید را شروع کردید. توکن در آدرس قرار نمی‌گیرد."
              : "چند لحظه بعد دوباره تلاش کنید. اگر مبلغ کسر شده باشد، اشتراک پس از تأیید درگاه فعال می‌شود."
          }
        />
        <Actions retryHref="/#pricing" />
      </ResultShell>
    );
  }

  const data = receipt.data;
  if (!data) return null;

  if (data.status === "pending") {
    return (
      <ResultShell>
        <StatusHero
          variant="failed"
          title="پرداخت هنوز تأیید نشده"
          subtitle="وضعیت را از درگاه می‌پرسیم. این صفحه را نبندید."
        />
      </ResultShell>
    );
  }

  if (data.status !== "success") {
    const retryHref = data.plan?.slug ? `/checkout?plan=${encodeURIComponent(data.plan.slug)}` : "/#pricing";
    return (
      <ResultShell>
        <StatusHero
          variant="failed"
          title="پرداخت ناموفق بود"
          subtitle={
            data.failureReason ||
            "اشتراک فعال نشد. پلن انتخابی حفظ شده و می‌توانید دوباره پرداخت کنید."
          }
        />
        <Actions retryHref={retryHref} />
      </ResultShell>
    );
  }

  const rows: [string, string][] = [
    ["پلن", data.plan?.name ?? "—"],
    ["مبلغ پرداختی", `${formatToman(data.amount)} تومان`],
    ["کد پیگیری", data.refId ?? "—"],
    ["تاریخ پرداخت", formatWhen(data.paidAt)],
  ];

  return (
    <ResultShell>
      <StatusHero
        variant="success"
        title="پرداخت با موفقیت انجام شد"
        subtitle="اشتراک روی همین حساب فعال شده، حتی اگر اپلیکیشن را همین حالا باز نکنید."
      />
      <dl className="mt-10 divide-y divide-gray-200 rounded-[28px] bg-[#F6F5F5] px-6 py-2 shadow-[10px_10px_8px_rgba(0,0,0,0.12)]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between gap-4 py-3.5 text-sm">
            <dt className="text-gray-500">{label}</dt>
            <dd className="font-medium text-gray-800">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 rounded-[28px] bg-white p-6 text-sm leading-7 text-gray-700 shadow-md">
        <p className="font-bold text-[#1F2965]">ورود به اپلیکیشن</p>
        {installed ? (
          <p className="mt-2">اپلیکیشن روی این دستگاه نصب است. با همان شماره موبایل وارد شوید.</p>
        ) : (
          <p className="mt-2">
            اگر اپ را نصب نکرده‌اید، لینک زیر را در مرورگر گوشی باز کنید و از منوی مرورگر گزینه
            «افزودن به صفحه اصلی» را بزنید. بعد با همان حساب وارد شوید.
          </p>
        )}
        <a
          href={`${APP_URL}/customer/subscription`}
          className="mt-4 inline-flex rounded-full bg-secondary px-6 py-3 font-bold text-[#063A6B]"
        >
          باز کردن اپلیکیشن
        </a>
      </div>
    </ResultShell>
  );
}

function ResultShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen px-4 pb-20 pt-36 sm:pt-44">
      <div className="mx-auto max-w-xl">{children}</div>
    </main>
  );
}

function Actions({ retryHref }: { retryHref: string }) {
  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
      <Link href={retryHref} className="rounded-full bg-secondary px-8 py-3 font-bold text-[#063A6B]">
        تلاش مجدد برای پرداخت
      </Link>
      <Link href="/" className="rounded-full border-2 border-[#0A4C8B] px-8 py-3 font-bold text-[#0A4C8B]">
        بازگشت به صفحه اصلی
      </Link>
    </div>
  );
}
