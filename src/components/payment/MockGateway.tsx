"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { ApiError, paymentFetch } from "@/lib/client";
import { formatToman } from "@/lib/format";

interface MockCheckout {
  simulated: boolean;
  publicId: string;
  orderNumber: string;
  amount: number;
  description: string;
  planName: string | null;
  periodLabel: string;
  status: string;
  nonce: string | null;
}

export function MockGateway({ publicId }: { publicId: string }) {
  const router = useRouter();
  const [checkout, setCheckout] = useState<MockCheckout | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [pending, setPending] = useState<"success" | "failed" | null>(null);

  useEffect(() => {
    if (!publicId) {
      setLoading(false);
      return;
    }
    let active = true;
    paymentFetch<{ success: boolean; data: MockCheckout }>(`/payment/mock/checkout/${publicId}`)
      .then((res) => {
        if (active) setCheckout(res.data);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof ApiError ? err.message : "سفارش شبیه‌سازی پیدا نشد");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [publicId]);

  const settle = async (outcome: "success" | "failed") => {
    if (!checkout?.nonce || pending) return;
    setPending(outcome);
    setError("");
    try {
      const res = await paymentFetch<{ success: boolean; data: { redirectUrl: string } }>(
        "/payment/mock/settle",
        {
          method: "POST",
          body: JSON.stringify({ publicId, outcome, nonce: checkout.nonce }),
        },
      );
      window.location.assign(res.data.redirectUrl);
    } catch (err) {
      setPending(null);
      setError(err instanceof ApiError ? err.message : "ثبت نتیجه شبیه‌سازی انجام نشد");
    }
  };

  if (!publicId) {
    return <Shell><p className="text-center text-gray-600">شماره سفارش وجود ندارد.</p></Shell>;
  }

  if (loading) {
    return (
      <Shell>
        <Loader2 className="mx-auto h-8 w-8 animate-spin text-[#0A4C8B]" />
      </Shell>
    );
  }

  if (!checkout) {
    return (
      <Shell>
        <p className="text-center text-gray-700">{error || "سفارش پیدا نشد"}</p>
        <button onClick={() => router.push("/#pricing")} className="mt-4 w-full rounded-full bg-[#0A4C8B] py-3 font-bold text-white">
          بازگشت به تعرفه‌ها
        </button>
      </Shell>
    );
  }

  const rows: [string, string][] = [
    ["نام پلن", checkout.planName ?? "—"],
    ["مدت اشتراک", checkout.periodLabel],
    ["مبلغ", `${formatToman(checkout.amount)} تومان`],
    ["شماره سفارش", checkout.orderNumber],
    ["شرح", checkout.description],
  ];

  return (
    <Shell>
      <p className="rounded-2xl bg-amber-100 px-3 py-2 text-center text-sm font-bold text-amber-900">
        محیط شبیه‌سازی پرداخت
      </p>
      <h1 className="mt-4 text-center font-nozha text-3xl text-[#1F2965]">درگاه آزمایشی پیچیدی</h1>
      <p className="mt-2 text-center text-sm leading-6 text-gray-500">
        این صفحه پرداخت واقعی بانکی نیست. نتیجه را انتخاب کنید تا بک‌اند همان تراکنش را ثبت کند.
      </p>
      <dl className="mt-6 divide-y divide-gray-100 rounded-2xl bg-[#F1F7FC] px-4">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-start justify-between gap-4 py-3 text-sm">
            <dt className="text-gray-500">{label}</dt>
            <dd className="max-w-[60%] text-left font-medium text-gray-800">{value}</dd>
          </div>
        ))}
      </dl>
      {error && <p className="mt-4 text-center text-sm text-red-600">{error}</p>}
      <div className="mt-6 space-y-3">
        <button
          type="button"
          disabled={!!pending || !checkout.simulated}
          onClick={() => settle("success")}
          className="w-full rounded-full bg-emerald-600 py-3 font-bold text-white disabled:opacity-60"
        >
          {pending === "success" ? "در حال ثبت موفقیت…" : "شبیه‌سازی پرداخت موفق"}
        </button>
        <button
          type="button"
          disabled={!!pending || !checkout.simulated}
          onClick={() => settle("failed")}
          className="w-full rounded-full bg-red-600 py-3 font-bold text-white disabled:opacity-60"
        >
          {pending === "failed" ? "در حال ثبت شکست…" : "شبیه‌سازی پرداخت ناموفق"}
        </button>
      </div>
    </Shell>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F1F7FC] px-4 py-16">
      <div className="w-full max-w-md rounded-[28px] bg-white p-6 shadow-xl sm:p-8">{children}</div>
    </main>
  );
}
