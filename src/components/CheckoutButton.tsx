
"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

type CheckoutButtonProps = {
  productKey:
    | "human_unlocked_journey"
    | "human_unlocked_premium";
  dark?: boolean;
};

export default function CheckoutButton({
  productKey,
  dark = false,
}: CheckoutButtonProps) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleCheckout() {
    setLoading(true);
    setMessage("");

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        setMessage("Please sign in before purchasing.");
        return;
      }

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ productKey }),
      });

      const data = await response.json();

      if (!response.ok || !data.url) {
        throw new Error(
          data.error || "Could not start checkout."
        );
      }

      window.location.assign(data.url);
    } catch (error) {
      console.error("Checkout error:", error);
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-10">
      <button
        type="button"
        onClick={handleCheckout}
        disabled={loading}
        className={`w-full border px-8 py-4 text-xs uppercase tracking-[0.18em] transition disabled:cursor-not-allowed disabled:opacity-50 ${
          dark
            ? "border-cream bg-cream text-ink hover:bg-transparent hover:text-cream"
            : "border-ink bg-ink text-cream hover:bg-transparent hover:text-ink"
        }`}
      >
        {loading ? "Preparing checkout..." : "Get started →"}
      </button>

      {message && (
        <p className="mt-4 text-sm text-red-600" role="alert">
          {message}
        </p>
      )}
    </div>
  );
}
