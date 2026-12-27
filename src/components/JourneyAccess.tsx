
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import JourneyProgram from "@/components/JourneyProgram";

export default function JourneyAccess() {
  const [loading, setLoading] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function checkAccess() {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!session) {
          setMessage("Please sign in to access your Journey.");
          return;
        }

        setIsLoggedIn(true);

        const response = await fetch("/api/access", {
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Could not verify your access.");
        }

        const data = await response.json();

        if (data.hasJourney) {
          setHasAccess(true);
        } else {
          setMessage(
            "Purchase the Journey or subscribe to Premium to access the program."
          );
        }
      } catch (error) {
        console.error("Journey access error:", error);
        setMessage("Could not check your access. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    checkAccess();
  }, []);

  if (loading) {
    return (
      <div className="py-20 text-center text-ink-soft">
        Checking your access...
      </div>
    );
  }

  if (hasAccess) {
    return <JourneyProgram />;
  }

  return (
    <div className="py-20 text-center">
      <h2 className="font-serif text-3xl">
        Your Journey awaits.
      </h2>

      <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-ink-soft">
        {message}
      </p>

      {!isLoggedIn && (
        <a
          href="/login"
          className="mt-8 inline-block border border-ink px-8 py-4 text-xs uppercase tracking-wider transition hover:bg-ink hover:text-cream"
        >
          Sign in
        </a>
      )}

      <a
        href="/journey#pricing"
        className="ml-4 inline-block border border-line px-8 py-4 text-xs uppercase tracking-wider"
      >
        Explore plans
      </a>
    </div>
  );
}
