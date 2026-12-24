
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function GET(request: Request) {
  try {
    const authorization = request.headers.get("Authorization");

    if (!authorization?.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Unauthorized" },
        {
          status: 401,
          headers: { "Cache-Control": "private, no-store" },
        }
      );
    }

    const token = authorization.replace("Bearer ", "");

    const authClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
    );

    const {
      data: { user },
      error,
    } = await authClient.auth.getUser(token);

    if (error || !user) {
      return NextResponse.json(
        { error: "Invalid session" },
        {
          status: 401,
          headers: { "Cache-Control": "private, no-store" },
        }
      );
    }

    const now = new Date().toISOString();

    const { data: purchases, error: purchaseError } =
      await supabaseAdmin
        .from("purchases")
        .select("id")
        .eq("user_id", user.id)
        .eq("product_key", "human_unlocked_journey")
        .eq("status", "paid")
        .limit(1);

    if (purchaseError) throw purchaseError;

    const { data: subscriptions, error: subscriptionError } =
      await supabaseAdmin
        .from("subscriptions")
        .select("id")
        .eq("user_id", user.id)
        .in("status", ["active", "trialing"])
        .gt("current_period_end", now)
        .limit(1);

    if (subscriptionError) throw subscriptionError;

    const hasPremium = (subscriptions?.length ?? 0) > 0;
    const hasJourney =
      (purchases?.length ?? 0) > 0 || hasPremium;

    return NextResponse.json(
      { hasJourney, hasPremium },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (error) {
    console.error("Access check error:", error);

    return NextResponse.json(
      { error: "Could not check access." },
      {
        status: 500,
        headers: { "Cache-Control": "private, no-store" },
      }
    );
  }
}
