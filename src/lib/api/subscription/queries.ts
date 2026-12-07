import { useQuery } from "@tanstack/react-query";
import { apiFetch, paymentFetch } from "../../client";
import type { PaymentReceiptResponse, PlansApiResponse, PricingPlan } from "./types";

export const subscriptionKeys = {
  all: ["subscription"] as const,
  plans: () => [...subscriptionKeys.all, "plans"] as const,
};

export function usePlans(initialPlans?: PricingPlan[] | null) {
  const seeded = Boolean(initialPlans?.length);
  return useQuery({
    queryKey: subscriptionKeys.plans(),
    queryFn: () => apiFetch<PlansApiResponse>("/plans"),
    initialData: seeded ? { success: true, data: initialPlans ?? [] } : undefined,
    staleTime: 5 * 60 * 1000,
    select: (res) => res.data,
  });
}

/** وضعیت واقعی پرداخت از بک‌اند. تا وقتی pending است دوباره پرسیده می‌شود. */
export function usePaymentReceipt(publicId: string) {
  return useQuery({
    queryKey: [...subscriptionKeys.all, "receipt", publicId],
    queryFn: () => paymentFetch<PaymentReceiptResponse>(`/payment/receipt/${publicId}`),
    enabled: Boolean(publicId),
    select: (res) => res.data,
    retry: false,
    refetchInterval: (query) => (query.state.data?.data.status === "pending" ? 3000 : false),
  });
}