"use client";

import { useState } from "react";

export function NewsletterForm({ id = "letter-email" }: { id?: string }) {
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNote(
      "This is a visual preview. Your address is not sent or stored, and the letter is not open for subscriptions yet.",
    );
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto w-full max-w-xl" noValidate={false}>
      <label
        htmlFor={id}
        className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted"
      >
        Email address
      </label>
      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end">
        <input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (note) setNote("");
          }}
          placeholder="you@example.com"
          className="w-full border-b border-ink/30 bg-transparent py-3 text-base text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-ink"
        />
        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center border border-ink px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-ink transition-colors duration-300 hover:bg-ink hover:text-cream"
        >
          Request the letter
        </button>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted" role="status" aria-live="polite">
        {note ||
          "A visual placeholder. Submitting the form does not subscribe you to anything."}
      </p>
    </form>
  );
}
