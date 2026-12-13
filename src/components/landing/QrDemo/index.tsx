"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Smartphone } from "lucide-react";
import { SignUpForm } from "@/components/landing/SignUp/SignUpForm";
import type { ClubSignupResult } from "@/lib/api/club";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3001";

const STEPS = [
  { n: "۱", title: "شماره‌ات رو ثبت کن", text: "اسم و موبایلت تو باشگاه مشتریان پیچیدی ثبت می‌شه." },
  { n: "۲", title: "اپ رو باز کن", text: "لینک وب‌اپ رو روی همون گوشی باز کن." },
  { n: "۳", title: "به صفحه اصلی اضافه کن", text: "از منوی مرورگر «افزودن به صفحه اصلی» رو بزن تا مثل یه اپ باز بشه." },
];

export function QrDemoSection() {
  const [lead, setLead] = useState<ClubSignupResult | null>(null);

  return (
    <section id="demo" className="w-full scroll-mt-28 overflow-hidden py-12 sm:py-16 md:py-20">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative overflow-hidden rounded-[30px] bg-gradient-to-r from-[#0A4C8B] to-[#063A6B] px-6 py-10 shadow-2xl sm:rounded-[40px] sm:px-10 sm:py-14 md:px-14"
        >
          <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-white/5" />
          <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-white/5" />

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="text-center lg:text-right">
              <p className="text-sm font-bold text-secondary">وب‌اپ، نصب از خود مرورگر</p>
              <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                پیچیدی رو همین الان روی گوشی‌ات ببین
              </h2>
              <p className="mt-3 text-sm leading-8 text-white/80 sm:mt-4 sm:text-base">
                شماره‌ات رو ثبت کن، لینک اپ رو باز کن و به صفحه اصلی گوشی اضافه‌ش کن.
                بدون دانلود از استور، تو چند ثانیه آماده‌ست.
              </p>
              <a
                href={APP_URL}
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-secondary underline-offset-4 hover:underline"
              >
                <Smartphone className="h-4 w-4" />
                اپ را قبلاً نصب کردی؟ مستقیم باز کن
              </a>
            </div>

            <div className="rounded-[28px] bg-white p-5 shadow-xl sm:p-6">
              {lead ? (
                <div className="flex flex-col items-center px-2 py-4 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <Check className="h-7 w-7" />
                  </span>
                  <p className="mt-4 text-sm leading-8 text-[#3E5670]">
                    {lead.already
                      ? `${lead.firstName} عزیز، این شماره قبلاً در باشگاه مشتریان ثبت شده بود.`
                      : `${lead.firstName} عزیز، شماره‌ات در باشگاه مشتریان ثبت شد.`}
                    {" "}
                    حالا اپ را روی گوشی باز کن.
                  </p>
                  <a
                    href={APP_URL}
                    className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-secondary px-8 text-base font-bold text-[#063A6B] shadow-md hover:bg-secondary/90"
                  >
                    باز کردن اپلیکیشن
                  </a>
                  <p className="mt-4 max-w-xs text-xs leading-6 text-[#3E5670]">
                    در مرورگر گوشی منو را باز کن و «افزودن به صفحه اصلی» را بزن تا پیچیدی مثل یک اپ باز شود.
                  </p>
                  <button
                    type="button"
                    onClick={() => setLead(null)}
                    className="mt-3 cursor-pointer text-sm text-gray-500 underline"
                  >
                    ثبت شماره دیگر
                  </button>
                </div>
              ) : (
                <SignUpForm
                  source="demo"
                  tone="light"
                  submitButtonText="ثبت شماره و دریافت لینک"
                  onSuccess={setLead}
                />
              )}
            </div>
          </div>

          <ol className="relative mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {STEPS.map((step) => (
              <li key={step.n} className="rounded-2xl bg-white/10 px-4 py-4 ring-1 ring-white/10">
                <span className="font-nozha text-2xl text-secondary">{step.n}</span>
                <p className="mt-1 font-bold text-white">{step.title}</p>
                <p className="mt-1 text-sm leading-6 text-white/75">{step.text}</p>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}
