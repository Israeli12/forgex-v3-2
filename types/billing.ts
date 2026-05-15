export type PlanType = "free" | "pro" | "team";

export interface Plan {
  name: string;
  price: number;
  builds: number;
  storage: number;
}

export interface BillingInfo {
  plan: PlanType;
  builds_used: number;
  builds_limit: number;
  storage_used: number;
  storage_limit: number;
  stripe_customer_id?: string;
}
