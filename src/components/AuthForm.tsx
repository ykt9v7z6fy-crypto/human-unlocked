
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export function AuthForm() {
  const router = useRouter();

  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  function getReturnPath() {
    const next = new URLSearchParams(window.location.search).get("next");

    if (next === "/premium/checkout") {
      return next;
    }

    return null;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (mode === "signup" && !acceptedTerms) {
      setMessage("Please accept the Terms of Service and Privacy Policy.");
      return;
    }

    setMessage("");
    setLoading(true);

    try {
      const returnPath = getReturnPath();

      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              terms_accepted_at: new Date().toISOString(),
              terms_version: "2026-12-23",
            },
            emailRedirectTo: returnPath
              ? `${window.location.origin}/login?next=${encodeURIComponent(returnPath)}`
              : `${window.location.origin}/assessment`,
          },
        });

        if (error) throw error;

        if (data.session) {
          router.push(returnPath ?? "/assessment");
          router.refresh();
        } else {
          setMessage(
            "Account created. Please check your email to confirm your account. After confirming, sign in to continue."
          );
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
          throw new Error("Could not verify your account.");
        }

        if (returnPath) {
          router.push(returnPath);
        } else {
          const { data: assessment } = await supabase
            .from("user_data")
            .select("id")
            .eq("user_id", user.id)
            .eq("data_key", "human-unlocked-assessment")
            .maybeSingle();

          if (assessment) {
            router.push("/space");
          } else {
            router.push("/assessment");
          }
        }

        router.refresh();
      }
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto mt-16 max-w-md">
      <div className="flex gap-8 border-b border-line">
        <button
          type="button"
          onClick={() => {
            setMode("signup");
            setMessage("");
          }}
          className={`pb-4 text-xs uppercase tracking-[0.18em] ${
            mode === "signup" ? "border-b border-ink" : "text-muted"
          }`}
        >
          Create account
        </button>

        <button
          type="button"
          onClick={() => {
            setMode("login");
            setMessage("");
          }}
          className={`pb-4 text-xs uppercase tracking-[0.18em] ${
            mode === "login" ? "border-b border-ink" : "text-muted"
          }`}
        >
          Sign in
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-10 space-y-6">
        <div>
          <label className="block text-xs uppercase tracking-[0.15em]">
            Email address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-3 w-full border-b border-line bg-transparent py-3 outline-none focus:border-ink"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-[0.15em]">
            Password
          </label>
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-3 w-full border-b border-line bg-transparent py-3 outline-none focus:border-ink"
            placeholder="At least 8 characters"
          />
        </div>

        {mode === "signup" && (
          <label className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) => setAcceptedTerms(event.target.checked)}
              className="mt-1"
            />
            <span>
              I agree to the{" "}
              <a href="/terms" target="_blank" className="underline">
                Terms of Service
              </a>{" "}
              and acknowledge the{" "}
              <a href="/privacy" target="_blank" className="underline">
                Privacy Policy
              </a>.
            </span>
          </label>
        )}

        {mode === "login" && (
          <button
            type="button"
            onClick={async () => {
              if (!email) {
                setMessage("Please enter your email address first.");
                return;
              }

              const { error } =
                await supabase.auth.resetPasswordForEmail(email, {
                  redirectTo: `${window.location.origin}/reset-password`,
                });

              if (error) {
                setMessage(error.message);
              } else {
                setMessage(
                  "Password reset link sent. Please check your email."
                );
              }
            }}
            className="text-left text-sm underline text-ink-soft"
          >
            Forgot your password?
          </button>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full border border-ink px-7 py-4 text-xs uppercase tracking-[0.18em] transition hover:bg-ink hover:text-white disabled:opacity-50"
        >
          {loading
            ? "Please wait..."
            : mode === "signup"
              ? "Create account"
              : "Sign in"}
        </button>

        {message && (
          <p className="text-sm leading-relaxed text-ink-soft">
            {message}
          </p>
        )}
      </form>
    </section>
  );
}
