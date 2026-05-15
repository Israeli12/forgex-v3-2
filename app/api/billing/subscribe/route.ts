import { createClient } from "@/lib/supabase/server";
import { stripe } from "@/lib/stripe/client";
import { STRIPE_PLANS } from "@/lib/stripe/plans";
import { NextResponse } from "next/server";
export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { plan } = await request.json();
    const planConfig = STRIPE_PLANS[plan as keyof typeof STRIPE_PLANS];
    if (!planConfig) return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    const { data: profile } = await supabase.from("users").select("stripe_customer_id").eq("id", user.id).single();
    let customerId = profile?.stripe_customer_id;
    if (!customerId) {
      const customer = await stripe.customers.create({ email: user.email!, metadata: { supabase_user_id: user.id } });
      customerId = customer.id;
      await supabase.from("users").update({ stripe_customer_id: customerId }).eq("id", user.id);
    }
    const session = await stripe.checkout.sessions.create({ customer: customerId, mode: "subscription", payment_method_types: ["card"], line_items: [{ price: planConfig.priceId, quantity: 1 }], success_url: `${process.env.NEXT_PUBLIC_APP_URL}/billing?success=true`, cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/billing`, metadata: { supabase_user_id: user.id, plan } });
    return NextResponse.json({ url: session.url });
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
