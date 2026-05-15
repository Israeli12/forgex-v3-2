import { stripe } from "@/lib/stripe/client";
import { createClient } from "@/lib/supabase/server";
import { STRIPE_PLANS } from "@/lib/stripe/plans";
import { NextResponse } from "next/server";
export async function POST(request: Request) {
  const body = await request.text();
  const sig = request.headers.get("stripe-signature")!;
  let event;
  try { event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!); } catch { return NextResponse.json({ error: "Invalid signature" }, { status: 400 }); }
  const supabase = await createClient();
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as any;
    const userId = session.metadata?.supabase_user_id;
    const plan = session.metadata?.plan as keyof typeof STRIPE_PLANS;
    const planConfig = STRIPE_PLANS[plan];
    if (userId && planConfig) await supabase.from("users").update({ plan, builds_limit: planConfig.buildsLimit, storage_limit: planConfig.storageLimit }).eq("id", userId);
  }
  if (event.type === "customer.subscription.deleted") {
    const subscription = event.data.object as any;
    const customer = await stripe.customers.retrieve(subscription.customer);
    const userId = (customer as any).metadata?.supabase_user_id;
    if (userId) await supabase.from("users").update({ plan: "free", builds_limit: 10, storage_limit: 524288000 }).eq("id", userId);
  }
  return NextResponse.json({ received: true });
}
