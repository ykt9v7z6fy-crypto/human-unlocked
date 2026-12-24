
"use client";

import { useState } from "react";

export function DataImport() {
  const [message, setMessage] = useState("");

  function importData(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      try {
        const backup = JSON.parse(reader.result as string);

        if (
          backup.application !== "HUMAN UNLOCKED" ||
          !backup.personalData ||
          typeof backup.personalData !== "object"
        ) {
          setMessage("This file is not a valid HUMAN UNLOCKED backup.");
          return;
        }

        const confirmed = window.confirm(
          "Import this backup? Existing data with matching keys will be replaced."
        );

        if (!confirmed) return;

        Object.entries(backup.personalData).forEach(([key, value]) => {
          if (
            key === "human-unlocked-profile" ||
            key.startsWith("human-unlocked-checkin-") ||
            key.startsWith("human-unlocked-weekly-review-") ||
            key.startsWith("human-unlocked-reflection-") ||
            key.startsWith("human-unlocked-practice-")
          ) {
            localStorage.setItem(key, JSON.stringify(value));
          }
        });

        setMessage("Your backup has been imported successfully. Refresh the page to see your data.");
      } catch {
        setMessage("Could not read this backup file.");
      }
    };

    reader.readAsText(file);
    event.target.value = "";
  }

  return (
    <section className="mt-12 border-b border-line pb-12">
      <h3 className="font-serif text-2xl">
        Restore your journey.
      </h3>

      <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">
        Upload a previous HUMAN UNLOCKED backup to restore your saved data.
      </p>

      <label className="mt-6 inline-block cursor-pointer border border-ink px-7 py-4 text-[11px] font-medium uppercase tracking-[0.18em] transition hover:bg-ink hover:text-white">
        Import my data
        <input
          type="file"
          accept=".json,application/json"
          onChange={importData}
          className="hidden"
        />
      </label>

      {message && (
        <p className="mt-5 text-sm text-ink-soft">
          {message}
        </p>
      )}
    </section>
  );
}
