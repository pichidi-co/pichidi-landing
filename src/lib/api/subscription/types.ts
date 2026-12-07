export type PlanFeatureValueType = "number" | "boolean" | "string";

export interface PlanFeature {
  key: string;
  label: string;
  value: number | boolean | string | null;
  valueType: PlanFeatureValueType;
  isUnlimited: boolean;
}

export interface PricingPlan {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  currency: string;
  durationDays: number;
  durationMinutes: number | null;
  trialDays: number;
  gracePeriodDays: number;
  isDefault: boolean;
  features: PlanFeature[];
  isActive: boolean;
  sortOrder: number;
  version: number;
  parentPlanId: string | null;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PlansApiResponse {
  success: boolean;
  data: PricingPlan[];
}

export interface PurchasePayload {
  planId: string;
}

export interface PurchaseResponse {
  success: boolean;
  data: {
    paymentId: string | null;
    publicId: string | null;
    redirectUrl: string;
    amount: number;
    isFree: boolean;
    requiresPayment?: boolean;
  };
}

export interface PaymentReceipt {
  publicId: string;
  status: "pending" | "success" | "failed" | "refunded";
  amount: number;
  currency: string;
  purpose: string;
  paidAt: string | null;
  failedAt: string | null;
  failureReason: string | null;
  refId: string | null;
  plan: {
    id: string;
    name: string | null;
    slug: string | null;
    price: number | null;
  } | null;
}

export interface PaymentReceiptResponse {
  success: boolean;
  data: PaymentReceipt;
}