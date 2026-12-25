
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import Stripe from "stripe";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin");
    const host = request.headers.get("host");

    if (!origin || !host) {
      return NextResponse.json(
        { error: "Invalid request origin." },
        { status: 403 }
      );
    }

    const originUrl = new URL(origin);

    if (originUrl.host !== host) {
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

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const anonKey =
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

    const authClient = createClient(supabaseUrl, anonKey);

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

    // Find the user's Premium subscriptions.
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

    // Cancel subscriptions immediately before deleting the account.
    if (subscriptionsToCancel.length > 0) {
      const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

      if (!stripeSecretKey) {
        return NextResponse.json(
          {
            error:
              "Your subscription could not be cancelled. Please contact support before deleting your account.",
          },
          { status: 503 }
        );
      }

      const stripe = new Stripe(stripeSecretKey);

      for (const subscription of subscriptionsToCancel) {
        await stripe.subscriptions.cancel(
          subscription.stripe_subscription_id
        );
      }
    }

    // Delete the Supabase user only after subscription cancellation succeeds.
    const { error: deleteError } =
      await supabaseAdmin.auth.admin.deleteUser(user.id);

    if (deleteError) {
      console.error("Account deletion error:", deleteError);

      return NextResponse.json(
        { error: "Could not delete account." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Account deletion error:", error);

    return NextResponse.json(
      {
        error:
          "Something went wrong. Your account could not be deleted.",
      },
      { status: 500 }
    );
  }
}
