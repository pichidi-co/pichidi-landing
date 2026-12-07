import type { PricingPlan } from "./types";

/**
 * Public plan catalog for the initial HTML and Offer schema.
 * Prices are never hardcoded. A failed fetch omits offers instead of inventing them.
 */
export async function fetchPublicPlans(): Promise<PricingPlan[] | null> {
  const base = (
    process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/api/v1/customer"
  ).replace(/\/$/, "");

  try {
    const res = await fetch(`${base}/plans`, { next: { revalidate: 300 } });
    if (!res.ok) return null;
    const json = (await res.json()) as { success?: boolean; data?: PricingPlan[] };
    if (!json.success || !Array.isArray(json.data) || json.data.length === 0) return null;
    return json.data;
  } catch {
    return null;
  }
}
