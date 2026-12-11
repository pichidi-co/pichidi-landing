"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { QrCode } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SignUpForm } from "@/components/landing/SignUp/SignUpForm";
import type { ClubSignupResult } from "@/lib/api/club";

type DemoQr = { image: string; url: string };

export function QrDemoSection() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"form" | "qr">("form");
  const [qr, setQr] = useState<DemoQr | null>(null);
  const [qrError, setQrError] = useState("");

  const openModal = () => {
    setStep(qr ? "qr" : "form");
    setOpen(true);
  };

  const onSignedUp = async (result: ClubSignupResult) => {
    if (!result.demoUrl) {
      setQrError("لینک دمو از سرور برنگشت.");
      return;
    }
    const QRCode = (await import("qrcode")).default;
    const image = await QRCode.toDataURL(result.demoUrl, {
      errorCorrectionLevel: "M",
      margin: 1,
      width: 480,
      color: { dark: "#063A6B", light: "#FFFFFF" },
    });
    setQr({ image, url: result.demoUrl });
    setQrError("");
    setStep("qr");
  };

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

          <div className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
            <div className="order-2 text-center md:order-1 md:text-right">
              <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                اپلیکیشن پیچیدی رو رایگان امتحان کن
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:mt-4 sm:text-base">
                شماره‌ات را ثبت کن تا در باشگاه مشتریان ذخیره شود و یک کد QR واقعی و
                اختصاصی همان لحظه ساخته شود. با اسکن آن، صفحه دمو روی گوشی باز می‌شود.
              </p>

              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="mt-6 inline-block sm:mt-8">
                <button
                  onClick={openModal}
                  className="cursor-pointer rounded-full bg-secondary px-6 py-3 text-sm font-bold text-primary shadow-lg transition-colors hover:bg-secondary/90 sm:px-8 sm:py-4 sm:text-base"
                >
                  {qr ? "مشاهده کد QR" : "دریافت کد QR و دموی رایگان"}
                </button>
              </motion.div>
            </div>

            <div className="order-1 flex justify-center md:order-2">
              <div className="flex h-56 w-56 items-center justify-center rounded-[28px] bg-white p-4 shadow-xl sm:h-64 sm:w-64">
                {qr ? (
                  // Locally generated data URL, not a remote optimizer image.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={qr.image}
                    alt="کد QR اختصاصی دموی پیچیدی"
                    width={220}
                    height={220}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-[#0A4C8B]/25 px-4 text-center">
                    <QrCode className="h-12 w-12 text-[#0A4C8B]" />
                    <p className="text-xs leading-6 text-[#0A4C8B]/80">
                      کد QR واقعی بعد از ثبت شماره همین‌جا ساخته می‌شود
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          dir="rtl"
          className="w-[calc(100%-1.5rem)] max-w-[440px] gap-0 overflow-hidden rounded-[32px] border-0 bg-[#F7FBFE] p-0 shadow-2xl sm:max-w-[440px] sm:rounded-[32px]"
        >
          <div className="max-h-[92vh] overflow-y-auto px-5 py-7 sm:px-6">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-[#063A6B]">
              <QrCode className="h-6 w-6" />
            </div>
            <DialogTitle className="text-center font-nozha text-3xl text-[#1F2965]">
              {step === "qr" ? "کد QR شما آماده است" : "درخواست دموی رایگان"}
            </DialogTitle>
            <DialogDescription className="mx-auto mt-2 max-w-sm text-center text-sm leading-7 text-[#3E5670]">
              {step === "qr"
                ? "با دوربین گوشی اسکن کن تا صفحه دموی اختصاصی‌ات باز شود."
                : "اطلاعاتت در باشگاه مشتریان ثبت می‌شود و کد QR اختصاصی همان لحظه ساخته می‌شود."}
            </DialogDescription>

            <div className="mt-5">
              {step === "form" ? (
                <>
                  <SignUpForm source="demo" tone="light" submitButtonText="ساخت کد QR" onSuccess={onSignedUp} />
                  {qrError ? <p className="mt-3 text-center text-sm text-red-600">{qrError}</p> : null}
                </>
              ) : qr ? (
                <div className="flex flex-col items-center gap-4">
                  <div className="rounded-[24px] bg-white p-3 shadow-sm ring-1 ring-[#0A4C8B]/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={qr.image} alt="کد QR دموی اختصاصی پیچیدی" width={220} height={220} />
                  </div>
                  <p className="text-center text-sm leading-7 text-[#3E5670]">
                    این کد مخصوص شماره خودت ساخته شده و به صفحه دمو وصل است.
                  </p>
                  <a href={qr.url} className="max-w-full break-all text-center text-xs text-[#0A4C8B] underline">
                    {qr.url}
                  </a>
                  <button
                    type="button"
                    onClick={() => setStep("form")}
                    className="cursor-pointer text-sm text-gray-500 underline"
                  >
                    ثبت شماره دیگر
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
