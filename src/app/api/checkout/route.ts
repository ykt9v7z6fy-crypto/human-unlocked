
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import Stripe from "stripe";

type ProductKey =
  | "human_unlocked_journey"
  | "human_unlocked_premium";

export async function POST(request: Request) {
  try {
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

    if (!stripeSecretKey || !siteUrl) {
      return NextResponse.json(
        { error: "Payment service is not configured." },
        { status: 500 }
      );
    }

    const authorization = request.headers.get("Authorization");

    if (!authorization?.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Unauthorized." },
        { status: 401 }
      );
    }

    const token = authorization.replace("Bearer ", "");

    const authClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
    );

    const {
      data: { user },
      error: authError,
    } = await authClient.auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json(
        { error: "Invalid session." },
        { status: 401 }
      );
    }

    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      !("productKey" in body)
    ) {
      return NextResponse.json(
        { error: "Invalid product." },
        { status: 400 }
      );
    }

    const productKey = body.productKey;

    if (
      productKey !== "human_unlocked_journey" &&
      productKey !== "human_unlocked_premium"
    ) {
      return NextResponse.json(
        { error: "Invalid product." },
        { status: 400 }
      );
    }

    const products: Record<
      ProductKey,
      {
        priceId: string | undefined;
        mode: "payment" | "subscription";
      }
    > = {
      human_unlocked_journey: {
        priceId: process.env.STRIPE_JOURNEY_PRICE_ID,
        mode: "payment",
      },
      human_unlocked_premium: {
        priceId: process.env.STRIPE_PREMIUM_PRICE_ID,
        mode: "subscription",
      },
    };

    const product = products[productKey];

    if (!product.priceId) {
      return NextResponse.json(
        { error: "Product price is not configured." },
        { status: 500 }
      );
    }

    const stripe = new Stripe(stripeSecretKey);

    const successPath =
      productKey === "human_unlocked_premium"
        ? "/premium/program"
        : "/journey";

    const cancelPath =
      productKey === "human_unlocked_premium"
        ? "/premium/checkout?payment=cancelled"
        : "/journey?payment=cancelled#pricing";

    const session = await stripe.checkout.sessions.create({
      mode: product.mode,
      line_items: [
        {
          price: product.priceId,
          quantity: 1,
        },
      ],
      client_reference_id: user.id,
      customer_email: user.email,
      metadata: {
        user_id: user.id,
        product_key: productKey,
      },
      ...(product.mode === "subscription"
        ? {
            subscription_data: {
              metadata: {
                user_id: user.id,
                product_key: productKey,
              },
            },
          }
        : {}),
      success_url: `${siteUrl}${successPath}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}${cancelPath}`,
    });

    return NextResponse.json({
      url: session.url,
    });
  } catch (error) {
    console.error("Checkout creation error:", error);

    return NextResponse.json(
      { error: "Could not create checkout session." },
      { status: 500 }
    );
  }
}
