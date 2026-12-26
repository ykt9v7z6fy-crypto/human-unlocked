
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import CheckoutButton from "@/components/CheckoutButton";
import { Container, Eyebrow } from "@/components/ui";

export default function PremiumCheckoutPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    async function checkSession() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.replace("/login?next=%2Fpremium%2Fcheckout");
        return;
      }

      setChecking(false);
    }

    checkSession();
  }, [router]);

  return (
    <main>
      <Container className="min-h-[70vh] py-28 sm:py-36">
        <div className="mx-auto max-w-xl text-center">
          <Eyebrow>HUMAN UNLOCKED · PREMIUM</Eyebrow>

          {checking ? (
            <p className="mt-10 text-sm text-ink-soft">
              Checking your account...
            </p>
          ) : (
            <>
              <h1 className="mt-8 font-serif text-5xl leading-tight sm:text-6xl">
                Your next chapter starts here.
              </h1>

              <p className="mt-6 leading-relaxed text-ink-soft">
                You're one step away from beginning your 28-day
                personal growth experience.
              </p>

              <div className="mt-10">
                <CheckoutButton productKey="human_unlocked_premium" />
              </div>

              <p className="mt-6 text-xs text-muted">
                Secure payment powered by Stripe.
              </p>
            </>
          )}
        </div>
      </Container>
    </main>
  );
}

