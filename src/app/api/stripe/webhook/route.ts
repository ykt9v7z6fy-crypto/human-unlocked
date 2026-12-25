
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(request: Request) {
  try {
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!stripeSecretKey || !webhookSecret) {
      console.error("Stripe environment variables are missing.");
      return NextResponse.json(
        { error: "Payment service is not configured." },
        { status: 500 }
      );
    }

    const stripe = new Stripe(stripeSecretKey);
    const signature = request.headers.get("stripe-signature");

    if (!signature) {
      return NextResponse.json(
        { error: "Missing Stripe signature." },
        { status: 400 }
      );
    }

    const body = await request.text();
    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(
        body,
        signature,
        webhookSecret
      );
    } catch (error) {
      console.error("Invalid Stripe webhook signature:", error);
      return NextResponse.json(
        { error: "Invalid webhook signature." },
        { status: 400 }
      );
    }

    // One-time Journey purchase
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;

      const userId = session.metadata?.user_id;
      const productKey = session.metadata?.product_key;

      if (!userId || !productKey) {
        throw new Error("Missing checkout metadata.");
      }

      if (
        productKey === "human_unlocked_journey" &&
        session.payment_status === "paid"
      ) {
        const { error } = await supabaseAdmin
          .from("purchases")
          .upsert(
            {
              user_id: userId,
              product_key: productKey,
              stripe_checkout_session_id: session.id,
              stripe_payment_intent_id:
                typeof session.payment_intent === "string"
                  ? session.payment_intent
                  : null,
              amount_total: session.amount_total,
              currency: session.currency,
              status: "paid",
            },
            { onConflict: "stripe_checkout_session_id" }
          );

        if (error) throw error;
      }

      // Premium subscription
      if (
        productKey === "human_unlocked_premium" &&
        typeof session.subscription === "string"
      ) {
        const subscription = await stripe.subscriptions.retrieve(
          session.subscription
        );

        await saveSubscription(subscription, userId);
      }
    }

    // Subscription changed or cancelled
    if (
      event.type === "customer.subscription.updated" ||
      event.type === "customer.subscription.deleted"
    ) {
      const subscription = event.data.object as Stripe.Subscription;

      const userId = subscription.metadata?.user_id;

      if (!userId) {
        throw new Error("Missing user ID in subscription metadata.");
      }

      await saveSubscription(subscription, userId);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Stripe webhook error:", error);

    return NextResponse.json(
      { error: "Webhook processing failed." },
      { status: 500 }
    );
  }
}

async function saveSubscription(
  subscription: Stripe.Subscription,
  userId: string
) {
  const priceId =
    subscription.items.data[0]?.price.id ?? null;

  const { error } = await supabaseAdmin
    .from("subscriptions")
    .upsert(
      {
        user_id: userId,
        stripe_customer_id:
          typeof subscription.customer === "string"
            ? subscription.customer
            : subscription.customer.id,
        stripe_subscription_id: subscription.id,
        stripe_price_id: priceId,
        status: subscription.status,
        current_period_end: new Date(
  (subscription.items.data[0]?.current_period_end ?? 0) * 1000
).toISOString(),
        cancel_at_period_end: subscription.cancel_at_period_end,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "stripe_subscription_id" }
    );

  if (error) throw error;
}
