import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ApiError, apiFetch } from "../../client";
import { sessionOptions } from "../auth/queries";
import type { PurchasePayload, PurchaseResponse } from "./types";

/** POST /customer/subscription/purchase  { planId } → redirects to the payment gateway */
export function usePurchasePlan() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (payload: PurchasePayload) => {
      const res = await apiFetch<PurchaseResponse>("/subscription/purchase", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      if (!res.success || (!res.data?.isFree && !res.data?.redirectUrl)) {
        throw new Error("لینک پرداخت دریافت نشد، لطفاً دوباره تلاش کنید.");
      }
      return res;
    },
    onSuccess: (res) => {
      if (res.data.isFree || !res.data.redirectUrl) {
        const app = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3001";
        window.location.href = `${app}/customer/subscription?result=success`;
        return;
      }
      window.location.href = res.data.redirectUrl;
    },
    onError: (err) => {
      // session expired → the checkout page falls back to the login step
      if (err instanceof ApiError && err.status === 401) {
        qc.setQueryData(sessionOptions.queryKey, null);
      }
    },
  });
}
