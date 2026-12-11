"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { useConsult } from "@/components/providers/LandingProviders";
import { FOOTER_TEXT } from "@/components/constant/footer";
import { scrollToId } from "@/lib/scroll";
import Lego from "../../../public/logos/IMG_7066 1.svg";

const NAV = [
  { label: "خانه", id: "home" },
  { label: "امکانات", id: "features" },
  { label: "تعرفه", id: "pricing" },
  { label: "دمو", id: "demo" },
  { label: "پرسش‌ها", id: "faq" },
  { label: "تماس", id: "contact" },
];

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { openConsult } = useConsult();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (!isHome) return;
    const els = NAV.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNav = (event: React.MouseEvent, id: string) => {
    setMenuOpen(false);
    setActive(id);
    if (!isHome) return;
    event.preventDefault();
    history.replaceState(null, "", id === "home" ? "/" : `/#${id}`);
    requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#063A6B]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Link
          href="/"
          onClick={(event) => handleNav(event, "home")}
          aria-label="پیچیدی"
          className="flex h-11 w-11 shrink-0 items-center justify-center"
        >
          <Image src={Lego} alt="" className="h-full w-full object-contain" priority />
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-1 lg:flex" aria-label="بخش‌های صفحه">
          {NAV.map((item) => {
            const current = isHome && active === item.id;
            return (
              <Link
                key={item.id}
                href={item.id === "home" ? "/" : `/#${item.id}`}
                onClick={(event) => handleNav(event, item.id)}
                aria-current={current ? "true" : undefined}
                className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
                  current ? "bg-white/15 font-bold text-secondary" : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mr-auto flex items-center gap-2 lg:mr-0">
          <a
            href={`tel:${FOOTER_TEXT.phone}`}
            className="hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-white/85 hover:bg-white/10 xl:inline-flex"
          >
            <Phone className="h-4 w-4" />
            <span dir="ltr">{FOOTER_TEXT.phone}</span>
          </a>
          <button
            type="button"
            onClick={() => openConsult("consultation")}
            className="h-9 cursor-pointer rounded-full bg-secondary px-4 text-sm font-bold text-[#063A6B] transition-colors hover:bg-secondary/90"
          >
            درخواست مشاوره
          </button>
          <button
            type="button"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white hover:bg-white/10 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="border-t border-white/10 bg-[#063A6B] px-4 py-3 lg:hidden"
            aria-label="منوی موبایل"
          >
            {NAV.map((item) => {
              const current = isHome && active === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.id === "home" ? "/" : `/#${item.id}`}
                  onClick={(event) => handleNav(event, item.id)}
                  className={`block rounded-2xl px-4 py-3 text-base ${
                    current ? "bg-white/10 font-bold text-secondary" : "text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={`tel:${FOOTER_TEXT.phone}`}
              className="mt-1 flex items-center gap-2 rounded-2xl px-4 py-3 text-white/85"
            >
              <Phone className="h-4 w-4" />
              <span dir="ltr">{FOOTER_TEXT.phone}</span>
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
