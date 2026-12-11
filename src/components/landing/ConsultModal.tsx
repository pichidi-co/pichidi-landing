"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Check, Headset, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { SignUpForm } from "@/components/landing/SignUp/SignUpForm";
import { FOOTER_TEXT } from "@/components/constant/footer";
import type { ClubSignupResult } from "@/lib/api/club";

export type ConsultSource = "consultation" | "free";

const COPY: Record<ConsultSource, { title: string; description: string; button: string }> = {
  consultation: {
    title: "درخواست مشاوره رایگان",
    description: "اسم و شماره را بنویس. درخواستت مستقیم در باشگاه مشتریان ثبت می‌شود و کارشناس باهات تماس می‌گیرد.",
    button: "ثبت در باشگاه مشتریان",
  },
  free: {
    title: "شروع رایگان با پیچیدی",
    description: "اطلاعاتت را وارد کن تا در باشگاه مشتریان ثبت شود و راه‌اندازی رایگان شروع شود.",
    button: "ثبت و شروع رایگان",
  },
};

const PERKS = [
  { icon: Headset, label: "تماس کارشناس" },
  { icon: ShieldCheck, label: "بدون تعهد" },
  { icon: Sparkles, label: "ثبت در باشگاه" },
];

export function ConsultModal({
  open,
  source,
  session,
  onOpenChange,
}: {
  open: boolean;
  source: ConsultSource;
  session: number;
  onOpenChange: (open: boolean) => void;
}) {
  const [done, setDone] = useState<ClubSignupResult | null>(null);
  const copy = COPY[source];

  useEffect(() => {
    setDone(null);
  }, [session]);

  const handleOpenChange = (next: boolean) => {
    onOpenChange(next);
    if (!next) setTimeout(() => setDone(null), 250);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        dir="rtl"
        className="w-[calc(100%-1.5rem)] max-w-[460px] gap-0 overflow-hidden rounded-[32px] border-0 bg-[#F7FBFE] p-0 shadow-2xl [scrollbar-width:none] sm:max-w-[460px] sm:rounded-[32px] [&::-webkit-scrollbar]:hidden"
      >
        <div className="max-h-[92vh] overflow-y-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="relative overflow-hidden bg-gradient-to-b from-[#E7F3FB] via-[#F7FBFE] to-[#F7FBFE] px-6 pb-2 pt-8 text-center">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[#FDD47B]/50 blur-2xl"
            />
            <div className="relative mx-auto mb-3 h-24 w-24">
              <div className="absolute inset-0 rounded-full bg-white shadow-lg ring-4 ring-white" />
              <Image
                src="/images/charactor/Cute Robot Mascot with Sparkles.png"
                alt=""
                fill
                sizes="96px"
                className="object-contain p-1"
              />
            </div>
            <DialogTitle className="relative font-nozha text-3xl leading-tight text-[#1F2965]">
              {done ? "درخواستت ثبت شد" : copy.title}
            </DialogTitle>
            <DialogDescription className="relative mx-auto mt-2 max-w-sm text-sm leading-7 text-[#3E5670]">
              {done
                ? "اطلاعاتت در باشگاه مشتریان پیچیدی ذخیره شده است."
                : copy.description}
            </DialogDescription>
          </div>

          <div className="px-5 pb-6 pt-3 sm:px-6">
            {done ? (
              <div className="space-y-4 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <Check className="h-7 w-7" />
                </span>
                <p className="text-sm leading-8 text-[#3E5670]">
                  {done.already
                    ? `${done.firstName} عزیز، این شماره قبلاً در باشگاه مشتریان ثبت شده بود. کارشناس‌ها در اولین فرصت باهات تماس می‌گیرند.`
                    : `${done.firstName} عزیز، درخواستت داخل باشگاه مشتریان ثبت شد. به‌زودی باهات تماس می‌گیریم.`}
                </p>
                <Button
                  type="button"
                  onClick={() => handleOpenChange(false)}
                  className="h-12 w-full rounded-full bg-[#0A4C8B] text-base font-bold text-white hover:bg-[#063A6B]"
                >
                  باشه
                </Button>
              </div>
            ) : (
              <>
                <ul className="mb-5 grid grid-cols-3 gap-2">
                  {PERKS.map((perk) => (
                    <li
                      key={perk.label}
                      className="flex flex-col items-center gap-1.5 rounded-2xl bg-white px-2 py-3 text-center shadow-sm ring-1 ring-[#0A4C8B]/8"
                    >
                      <perk.icon className="h-4 w-4 text-[#0A4C8B]" />
                      <span className="text-[11px] font-medium leading-4 text-[#1F2965] sm:text-xs">
                        {perk.label}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="rounded-[24px] bg-white p-4 shadow-sm ring-1 ring-[#0A4C8B]/8 sm:p-5">
                  <SignUpForm
                    key={source}
                    source={source}
                    tone="light"
                    submitButtonText={copy.button}
                    onSuccess={setDone}
                  />
                </div>
                <a
                  href={`tel:${FOOTER_TEXT.phone}`}
                  className="mt-4 flex items-center justify-center gap-2 text-sm text-[#0A4C8B]"
                >
                  <Phone className="h-4 w-4" />
                  یا همین حالا زنگ بزن: {FOOTER_TEXT.phone}
                </a>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
