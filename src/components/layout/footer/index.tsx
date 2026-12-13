"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Phone, ArrowUp } from "lucide-react";

import { FOOTER_COLUMNS, FOOTER_TEXT } from "@/components/constant/footer";
import { FooterColumn } from "./FooterColumn";

export default function Footer() {
  return (
    <footer className="relative mt-32 flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden bg-[#062F5F] text-white">
      {/* Top decorative wave */}
      <div className="absolute -top-[1px] left-0 w-full overflow-hidden leading-[0]">
        <svg
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="relative block h-[140px] w-full"
        >
          <path
            d="
              M0,110
              C180,170 300,170 480,100
              C660,30 780,30 960,100
              C1140,170 1260,170 1440,100
              L1440,0
              L0,0
              Z
            "
            fill="white"
          />
        </svg>
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 pt-36 pb-8">
        {/* Main footer */}
        <div id="contact" className="grid scroll-mt-24 grid-cols-1 gap-14 md:grid-cols-12 lg:gap-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-4"
          >
            <div className="flex flex-col items-center md:items-start">
              <motion.div
                whileHover={{ y: -5 }}
                transition={{
                  type: "spring",
                  stiffness: 250,
                  damping: 18,
                }}
                className="relative mb-5"
              >
                <div className="absolute inset-0 rounded-full bg-white/10 blur-3xl" />

                <Image
                  src="/images/charactor/pichidi-avatar-3.png"
                  alt="نماد پیچیدی"
                  width={300}
                  height={300}
                  sizes="240px"
                  className="relative h-auto w-[240px] object-contain"
                />
              </motion.div>

              <p className="max-w-sm text-center text-sm leading-7 text-white/65 md:text-right">
                پیچیدی نرم‌افزار حضور و غیاب آنلاین برای کارفرماست. ثبت ورود و خروج با موبایل، لوکیشن یا وای‌فای انجام می‌شود و دستیار هوشمند کارهای دستی را برمی‌دارد؛ بدون نیاز به دستگاه.
              </p>
            </div>
          </motion.div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-10 md:col-span-5">
            {FOOTER_COLUMNS.map((column, i) => (
              <motion.div
                key={column.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: 0.1 * i,
                }}
              >
                <FooterColumn column={column} />
              </motion.div>
            ))}
          </div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:col-span-3"
          >
            <h3 className="mb-6 text-lg font-bold">ارتباط با ما</h3>

            <div className="space-y-4">
              <a
                href={`tel:${FOOTER_TEXT.phone}`}
                className="
                  group
                  flex
                  items-center
                  gap-3
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  p-4
                  transition-all
                  hover:bg-white/10
                "
              >
                <span
                  className="
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-white/10
                  "
                >
                  <Phone size={18} />
                </span>

                <div>
                  <p className="mb-1 text-xs text-white/45">شماره تماس</p>

                  <p dir="ltr" className="text-sm">
                    {FOOTER_TEXT.phone}
                  </p>
                </div>
              </a>
            </div>
          </motion.div>
        </div>

        <div className="mt-auto">
        {/* Divider */}
        <div className="my-10 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-5 text-xs text-white/45 md:flex-row">
          <p>© 1405 تمامی حقوق محفوظ است</p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-xl
                border
                border-white/10
                transition-all
                hover:bg-white
                hover:text-[#062F5F]
              "
              aria-label="بازگشت به بالا"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
}
