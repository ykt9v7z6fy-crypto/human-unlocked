
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export function ManageSubscriptionButton() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [hasCustomer, setHasCustomer] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    async function checkSubscription() {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!session) return;

        const { data, error } = await supabase
          .from("subscriptions")
          .select("stripe_customer_id")
          .not("stripe_customer_id", "is", null)
          .limit(1)
          .maybeSingle();

        if (error) throw error;

        setHasCustomer(Boolean(data?.stripe_customer_id));
      } catch (error) {
        console.error("Could not check subscription:", error);
      } finally {
        setChecking(false);
      }
    }

    checkSubscription();
  }, []);

  async function openPortal() {
    setLoading(true);
    setMessage("");

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        throw new Error("Please sign in first.");
      }

      const response = await fetch("/api/stripe/portal", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.url) {
        throw new Error(
          data.error || "Could not open subscription management."
        );
      }

      window.location.assign(data.url);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  if (checking || !hasCustomer) return null;

  return (
    <div className="mt-6">
      <button
        type="button"
        onClick={openPortal}
        disabled={loading}
        className="border border-ink px-6 py-3 text-xs uppercase tracking-[0.15em] transition hover:bg-ink hover:text-white disabled:opacity-50"
      >
        {loading ? "Opening..." : "Manage subscription"}
      </button>

      {message && (
        <p className="mt-3 text-sm text-red-600" role="alert">
          {message}
        </p>
      )}
    </div>
  );
}
