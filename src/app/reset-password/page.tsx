"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function ResetPasswordPage() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [hasSession, setHasSession] = useState(false);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (session && (event === "PASSWORD_RECOVERY" || event === "SIGNED_IN" || event === "INITIAL_SESSION")) {
        setHasSession(true);
      }
    });

    async function checkSession() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session) {
        setHasSession(true);
      } else {
        setMessage(
          "Your reset link is invalid or has expired. Please request a new one."
        );
      }

      setCheckingSession(false);
    }

    checkSession();

    return () => subscription.unsubscribe();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!hasSession) {
      setMessage("Please request a new password reset link.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const { error } = await supabase.auth.updateUser({
        password,
      });

      if (error) throw error;

      setMessage("Password updated successfully.");

      setTimeout(() => router.push("/login"), 2000);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  if (checkingSession) {
    return (
      <main className="min-h-screen bg-paper px-6 py-24">
        <p className="text-center text-ink-soft">
          Verifying your reset link...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-paper px-6 py-24">
      <section className="mx-auto max-w-md">
        <h1 className="font-serif text-3xl">Reset your password</h1>

        <p className="mt-4 text-sm text-ink-soft">
          Enter your new password below.
        </p>

        {hasSession && (
          <form onSubmit={handleSubmit} className="mt-10 space-y-6">
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 8 characters"
              className="w-full border-b border-line bg-transparent py-3 outline-none focus:border-ink"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full border border-ink px-7 py-4 text-xs uppercase tracking-wider disabled:opacity-50"
            >
              {loading ? "Updating..." : "Update password"}
            </button>
          </form>
        )}

        {message && (
          <p className="mt-6 text-sm text-ink-soft">{message}</p>
        )}
      </section>
    </main>
  );
}