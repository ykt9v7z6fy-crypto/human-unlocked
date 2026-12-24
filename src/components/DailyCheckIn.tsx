
"use client";

import { useEffect, useState } from "react";
import { saveUserData, loadUserData } from "@/lib/userData";

type CheckIn = {
  mood: string;
  insight: string;
  focus: string;
};

const emptyCheckIn: CheckIn = {
  mood: "",
  insight: "",
  focus: "",
};

export function DailyCheckIn() {
  const today = new Date().toISOString().split("T")[0];
  const storageKey = `human-unlocked-checkin-${today}`;

  const [checkIn, setCheckIn] = useState<CheckIn>(emptyCheckIn);
  const [saved, setSaved] = useState(false);
const [history, setHistory] = useState<
  { date: string; data: CheckIn }[]
>([]);
const [cloudLoaded, setCloudLoaded] = useState(false);

useEffect(() => {
  async function loadCloudCheckIns() {
    try {
      const cloudData = await loadUserData("human-unlocked-checkins");

      if (cloudData && typeof cloudData === "object") {
        const entries = cloudData as Record<string, CheckIn>;

        Object.entries(entries).forEach(([date, data]) => {
          localStorage.setItem(
            `human-unlocked-checkin-${date}`,
            JSON.stringify(data)
          );
        });
      }
    } catch (error) {
      console.error("Could not load cloud check-ins:", error);
    } finally {
      setCloudLoaded(true);
    }
  }

  loadCloudCheckIns();
}, []);
useEffect(() => {
  if (!cloudLoaded) return;
  try {
    const existing = localStorage.getItem(storageKey);

    if (existing) {
      setCheckIn({ ...emptyCheckIn, ...JSON.parse(existing) });
    }

    const entries: { date: string; data: CheckIn }[] = [];

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);

      if (key?.startsWith("human-unlocked-checkin-")) {
        const date = key.replace("human-unlocked-checkin-", "");
        const data = JSON.parse(localStorage.getItem(key) || "{}");

        entries.push({ date, data });
      }
    }

    setHistory(entries.sort((a, b) => b.date.localeCompare(a.date)));
  } catch {
    setCheckIn(emptyCheckIn);
    setHistory([]);
  }
}, [storageKey, cloudLoaded]);

  function updateField(field: keyof CheckIn, value: string) {
    setCheckIn((previous) => ({
      ...previous,
      [field]: value,
    }));
    setSaved(false);
  }
async function saveCheckIn() {
  localStorage.setItem(storageKey, JSON.stringify(checkIn));

  setHistory((previous) => {
    const updated = previous.filter((entry) => entry.date !== today);
    return [{ date: today, data: checkIn }, ...updated].sort(
      (a, b) => b.date.localeCompare(a.date)
    );
  });

  try {
    const allCheckIns: Record<string, CheckIn> = {};

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);

      if (key?.startsWith("human-unlocked-checkin-")) {
        const date = key.replace("human-unlocked-checkin-", "");
        const data = localStorage.getItem(key);

        if (data) {
          allCheckIns[date] = JSON.parse(data);
        }
      }
    }

    await saveUserData("human-unlocked-checkins", allCheckIns);
    setSaved(true);
  } catch (error) {
    console.error("Could not save cloud check-ins:", error);
    setSaved(false);
  }
}

  return (
    <section className="mt-20 border-y border-line py-12">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-beige-deep">
        Daily check-in
      </p>

      <h2 className="mt-5 font-serif text-4xl sm:text-5xl">
        Check in with yourself.
      </h2>

      <p className="mt-5 max-w-xl leading-relaxed text-ink-soft">
        Take a moment to notice how you feel, what you have learned
        and where you want to direct your energy today.
      </p>

      <div className="mt-10 space-y-8">
        <div>
          <label className="block font-serif text-xl">
            How are you feeling today?
          </label>
          <select
            value={checkIn.mood}
            onChange={(event) => updateField("mood", event.target.value)}
            className="mt-4 w-full border-b border-line bg-transparent py-3 text-sm outline-none"
          >
            <option value="">Choose your mood</option>
            <option value="Great">Great</option>
            <option value="Good">Good</option>
            <option value="Okay">Okay</option>
            <option value="Low">Low</option>
            <option value="Overwhelmed">Overwhelmed</option>
          </select>
        </div>

        <div>
          <label className="block font-serif text-xl">
            What did you learn or realize today?
          </label>
          <textarea
            value={checkIn.insight}
            onChange={(event) => updateField("insight", event.target.value)}
            rows={3}
            placeholder="Write your thoughts..."
            className="mt-4 w-full resize-y border border-line bg-transparent p-4 text-sm outline-none"
          />
        </div>

        <div>
          <label className="block font-serif text-xl">
            What do you want to focus on next?
          </label>
          <textarea
            value={checkIn.focus}
            onChange={(event) => updateField("focus", event.target.value)}
            rows={3}
            placeholder="Set an intention..."
            className="mt-4 w-full resize-y border border-line bg-transparent p-4 text-sm outline-none"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={saveCheckIn}
        className="mt-10 border border-ink px-7 py-4 text-[11px] font-medium uppercase tracking-[0.18em] transition hover:bg-ink hover:text-white"
      >
        Save today's check-in
      </button>

      {saved && (
        <p className="mt-4 text-sm text-ink-soft">
          Your check-in has been saved.
        </p>
      )}
      {history.length > 0 && (
  <div className="mt-16 border-t border-line pt-10">
    <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-beige-deep">
      Your history
    </p>

    <h3 className="mt-5 font-serif text-3xl">
      Previous reflections.
    </h3>

    <div className="mt-8 divide-y divide-line">
      {history.map((entry) => (
        <div key={entry.date} className="py-6">
          <p className="text-xs uppercase tracking-[0.16em] text-muted">
            {entry.date}
          </p>

          <p className="mt-4 text-sm">
            **Mood:** {entry.data.mood || "Not recorded"}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            **Today's insight:** {entry.data.insight || "No reflection added."}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            **Next focus:** {entry.data.focus || "No focus added."}
          </p>
        </div>
      ))}
    </div>
  </div>
)}

      <p className="mt-6 text-xs text-muted">
        Your check-in is saved in this browser on this device.
      </p>
    </section>
  );
}
