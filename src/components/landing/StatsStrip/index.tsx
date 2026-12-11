"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { Building2, CalendarClock, Fingerprint, MapPinned, Users, type LucideIcon } from "lucide-react";
import type { PublicStats } from "@/lib/api/publicStats";

const fa = new Intl.NumberFormat("fa-IR");

const ITEMS: { key: keyof PublicStats; label: string; icon: LucideIcon }[] = [
  { key: "attendances", label: "ثبت حضور", icon: Fingerprint },
  { key: "customers", label: "مشتری", icon: Building2 },
  { key: "users", label: "نیرو", icon: Users },
  { key: "shifts", label: "شیفت", icon: CalendarClock },
  { key: "locations", label: "لوکیشن", icon: MapPinned },
];

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setShown(value);
      return;
    }
    const controls = animate(0, value, {
      duration: value > 20 ? 1.25 : 0.7,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setShown(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return <span ref={ref}>{fa.format(shown)}</span>;
}

export function StatsStrip({ stats }: { stats: PublicStats | null }) {
  return (
    <section className="w-full py-5 sm:py-8" aria-label="آمار پیچیدی">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative">
          <span className="absolute left-1/2 top-0 z-10 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#0A4C8B] shadow-sm ring-1 ring-[#0A4C8B]/10">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70 motion-safe:animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            آمار زنده
          </span>

          <div
            className="overflow-hidden rounded-[28px] shadow-[0_18px_40px_-24px_rgba(6,58,107,0.75)] sm:rounded-[36px]"
            style={{ background: "linear-gradient(90deg, #063A6B 0%, #0A4C8B 55%, #0C5C98 100%)" }}
          >
            <div className="h-px bg-gradient-to-l from-transparent via-[#F6C86A] to-transparent" />
            <div className="grid grid-cols-5">
              {ITEMS.map((item, index) => {
                const Icon = item.icon;
                const value = stats ? stats[item.key] : null;
                return (
                  <div
                    key={item.key}
                    className={`px-1 py-4 text-center sm:px-3 sm:py-6 ${
                      index > 0 ? "border-r border-white/15" : ""
                    }`}
                  >
                    <p className="font-nozha text-2xl leading-none text-secondary sm:text-4xl">
                      {value === null ? "—" : <Counter value={value} />}
                    </p>
                    <p className="mt-2 inline-flex items-center justify-center gap-1 text-[10px] text-white/80 sm:gap-1.5 sm:text-sm">
                      <Icon className="hidden h-3.5 w-3.5 text-secondary sm:block" />
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        {stats ? null : <p className="mt-3 text-center text-xs text-gray-500">آمار الان در دسترس نیست.</p>}
      </div>
    </section>
  );
}
