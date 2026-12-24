import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { premiumLessons } from "@/lib/premiumContent";

export async function GET(request: Request) {
  try {
    const authorization = request.headers.get("Authorization");

    if (!authorization?.startsWith("Bearer ")) {
  return NextResponse.json(
    { error: "Unauthorized" },
    {
      status: 401,
      headers: {
        "Cache-Control": "private, no-store",
      },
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
      headers: {
        "Cache-Control": "private, no-store",
      },
    }
  );
}

    const now = new Date().toISOString();

    const { data: subscriptions, error: subscriptionError } =
      await supabaseAdmin
        .from("subscriptions")
        .select("id")
        .eq("user_id", user.id)
        .in("status", ["active", "trialing"])
        .gt("current_period_end", now)
        .limit(1);

    if (subscriptionError) throw subscriptionError;

    if (!subscriptions?.length) {
  return NextResponse.json(
    { error: "Premium access required." },
    {
      status: 403,
      headers: {
        "Cache-Control": "private, no-store",
      },
    }
  );
}

    return NextResponse.json(
  {
    lessons: premiumLessons,
  },
  {
    headers: {
      "Cache-Control": "private, no-store",
    },
  }
);
  } catch (error) {
    console.error("Premium access error:", error);

    return NextResponse.json(
  { error: "Could not load Premium content." },
  {
    status: 500,
    headers: {
      "Cache-Control": "private, no-store",
    },
  }
);
  }
}
