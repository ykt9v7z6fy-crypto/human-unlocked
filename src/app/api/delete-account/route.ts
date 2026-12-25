
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import Stripe from "stripe";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin");
    const host = request.headers.get("host");

    if (!origin || !host || new URL(origin).host !== host) {
      return NextResponse.json(
        { error: "Invalid request origin." },
        { status: 403 }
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

    const { data: subscriptions, error: subscriptionError } =
      await supabaseAdmin
        .from("subscriptions")
        .select("stripe_subscription_id, status")
        .eq("user_id", user.id);

    if (subscriptionError) {
      throw subscriptionError;
    }

    const subscriptionsToCancel = (subscriptions ?? []).filter(
      (subscription) =>
        subscription.stripe_subscription_id &&
        !["canceled", "incomplete_expired"].includes(
          subscription.status
        )
    );

    if (subscriptionsToCancel.length > 0) {
      const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

      if (!stripeSecretKey) {
        return NextResponse.json(
          { error: "Subscription cancellation is unavailable." },
          { status: 503 }
        );
      }

      const stripe = new Stripe(stripeSecretKey);

      for (const subscription of subscriptionsToCancel) {
        await stripe.subscriptions.cancel(
          subscription.stripe_subscription_id
        );

        const { error: updateError } = await supabaseAdmin
          .from("subscriptions")
          .update({ status: "canceled" })
          .eq(
            "stripe_subscription_id",
            subscription.stripe_subscription_id
          )
          .eq("user_id", user.id);

        if (updateError) {
          throw updateError;
        }
      }
    }

    const { error: deleteError } =
      await supabaseAdmin.auth.admin.deleteUser(user.id);

    if (deleteError) {
      console.error("Account deletion error:", deleteError);

      return NextResponse.json(
        {
          error:
            "Subscriptions were cancelled, but account deletion failed. Please contact support.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Account deletion error:", error);

    return NextResponse.json(
      {
        error: "Something went wrong. Your account could not be deleted.",
      },
      { status: 500 }
    );
  }
}
