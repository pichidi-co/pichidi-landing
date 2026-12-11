"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { ConsultModal, type ConsultSource } from "@/components/landing/ConsultModal";

export type { ConsultSource };

const ConsultContext = createContext<{ openConsult: (source?: ConsultSource) => void } | null>(null);

export function useConsult() {
  const ctx = useContext(ConsultContext);
  if (!ctx) throw new Error("useConsult must be used inside <LandingProviders>");
  return ctx;
}

export function LandingProviders({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [source, setSource] = useState<ConsultSource>("consultation");
  const [session, setSession] = useState(0);

  const openConsult = useCallback((s: ConsultSource = "consultation") => {
    setSource(s);
    setSession((n) => n + 1);
    setOpen(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ConsultContext.Provider value={{ openConsult }}>
        {children}
        <ConsultModal open={open} source={source} session={session} onOpenChange={setOpen} />
      </ConsultContext.Provider>
    </MotionConfig>
  );
}
