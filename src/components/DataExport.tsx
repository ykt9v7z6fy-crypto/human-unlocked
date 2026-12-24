
"use client";

function collectUserData() {
  const data: Record<string, unknown> = {};

  const prefixes = [
    "human-unlocked-checkin-",
    "human-unlocked-weekly-review-",
    "human-unlocked-reflection-",
    "human-unlocked-practice-",
  ];

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);

    if (
      key &&
      (key === "human-unlocked-profile" ||
        prefixes.some((prefix) => key.startsWith(prefix)))
    ) {
      const value = localStorage.getItem(key);

      try {
        data[key] = value ? JSON.parse(value) : null;
      } catch {
        data[key] = value;
      }
    }
  }

  return {
    exportedAt: new Date().toISOString(),
    application: "HUMAN UNLOCKED",
    personalData: data,
  };
}

export function DataExport() {
  function exportData() {
    const data = collectUserData();

    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `human-unlocked-backup-${new Date()
      .toISOString()
      .split("T")[0]}.json`;

    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  return (
    <section className="mt-20 border-y border-line py-12">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-beige-deep">
        Your data
      </p>

      <h2 className="mt-5 font-serif text-4xl sm:text-5xl">
        Your journey belongs to you.
      </h2>

      <p className="mt-5 max-w-xl leading-relaxed text-ink-soft">
        Download a personal backup of your reflections, goals,
        check-ins and progress. Keep your journey with you.
      </p>

      <button
        type="button"
        onClick={exportData}
        className="mt-8 border border-ink px-7 py-4 text-[11px] font-medium uppercase tracking-[0.18em] transition hover:bg-ink hover:text-white"
      >
        Export my data
      </button>

      <p className="mt-6 text-xs text-muted">
        Your backup is generated directly in your browser.
        Your personal information is not uploaded.
      </p>
    </section>
  );
}
