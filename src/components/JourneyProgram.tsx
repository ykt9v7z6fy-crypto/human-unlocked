
"use client";

import { useEffect, useState } from "react";
import { journeyDays } from "@/lib/content";
import { loadUserData, saveUserData } from "@/lib/userData";

type DayResponse = {
  practice: string;
  reflection: string;
  completed: boolean;
};

type JourneyResponses = Record<number, DayResponse>;

const emptyResponse: DayResponse = {
  practice: "",
  reflection: "",
  completed: false,
};

export default function JourneyProgram() {
  const [responses, setResponses] = useState<JourneyResponses>({});
  const [selectedDay, setSelectedDay] = useState(1);
  const [selectedWeek, setSelectedWeek] = useState(1);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadResponses() {
      try {
        const saved = await loadUserData(
          "human-unlocked-journey-responses"
        );

        if (saved && typeof saved === "object") {
          setResponses(saved as JourneyResponses);
        }
      } catch (error) {
        console.error("Could not load journey responses:", error);
      } finally {
        setLoading(false);
      }
    }

    loadResponses();
  }, []);

  const currentDay = journeyDays.find(
    (day) => day.day === selectedDay
  );

  const currentResponse =
    responses[selectedDay] ?? emptyResponse;

  function updateResponse(
    field: "practice" | "reflection",
    value: string
  ) {
    setResponses((previous) => ({
      ...previous,
      [selectedDay]: {
        ...(previous[selectedDay] ?? emptyResponse),
        [field]: value,
      },
    }));

    setMessage("");
  }

  async function saveProgress() {
    setSaving(true);
    setMessage("");

    try {
      await saveUserData(
        "human-unlocked-journey-responses",
        responses
      );

      setMessage("Your progress has been saved.");
    } catch (error) {
      console.error("Could not save journey progress:", error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function completeDay() {
    const updatedResponses = {
      ...responses,
      [selectedDay]: {
        ...currentResponse,
        completed: true,
      },
    };

    setResponses(updatedResponses);
    setSaving(true);
    setMessage("");

    try {
      await saveUserData(
        "human-unlocked-journey-responses",
        updatedResponses
      );

      setMessage("Day completed. Well done!");
    } catch (error) {
      console.error("Could not complete journey day:", error);
      setMessage("Could not save your progress. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  const completedDays = journeyDays.filter(
    (day) => responses[day.day]?.completed
  ).length;

  const progress = Math.round(
    (completedDays / 30) * 100
  );

  if (loading) {
    return (
      <div className="py-20 text-center text-ink-soft">
        Loading your journey...
      </div>
    );
  }

  if (!currentDay) {
    return null;
  }

  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 md:py-24">

        <div className="mb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-beige-deep">
            Your personal journey
          </p>

          <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
            Thirty days of growth.
          </h2>

          
<p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">
  Welcome to your personal growth journey. Over the next 30 days,
  you will explore your thoughts, recognize your patterns and
  develop a clearer direction for your future.
</p>

<div className="mt-6 grid gap-4 border-l-2 border-beige-deep pl-5">
  <p className="text-sm leading-relaxed text-ink-soft">
    <strong>01 — Learn.</strong> Read each daily lesson and explore
    the ideas behind personal growth.
  </p>

  <p className="text-sm leading-relaxed text-ink-soft">
    <strong>02 — Practice.</strong> Complete the exercise and write
    down your answers.
  </p>

  <p className="text-sm leading-relaxed text-ink-soft">
    <strong>03 — Reflect.</strong> Answer the reflection question
    and mark the day complete when you are ready.
  </p>
</div>

<p className="mt-5 text-xs leading-relaxed text-muted">
  Your answers are saved to your account. You can move at your own
  pace and return to previous days whenever you want.
</p>


          <div className="mt-8">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider">
              <span>Your progress</span>
              <span>{completedDays} / 30 days</span>
            </div>

            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line">
              <div
                className="h-full rounded-full bg-ink transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid gap-12 md:grid-cols-[260px_1fr]">

          <aside>
            
<p className="mb-5 text-xs uppercase tracking-[0.2em] text-muted">
  Week {String(selectedWeek).padStart(2, "0")} ·{" "}
  {selectedWeek === 1
    ? "Understand Yourself"
    : selectedWeek === 2
    ? "Break Your Patterns"
    : selectedWeek === 3
    ? "Discover Your Direction"
    : "Build Your Future"}
</p>

<div className="mb-6 grid grid-cols-3 gap-3">
  {[1, 2, 3, 4].map((week) => (
    <button
      key={week}
      type="button"
      onClick={() => {
        setSelectedWeek(week);
        const firstDay = journeyDays.find(
          (day) => day.week === week
        );
        if (firstDay) setSelectedDay(firstDay.day);
        setMessage("");
      }}
      className={`border p-3 text-sm transition ${
        selectedWeek === week
          ? "border-ink bg-white text-ink"
          : "border-line text-muted hover:border-ink"
      }`}
    >
      Week {week}
      <span className="mt-1 block text-xs">
      {week === 1
  ? "Understand Yourself"
  : week === 2
  ? "Break Your Patterns"
  : week === 3
  ? "Discover Your Direction"
  : "Build Your Future"}
      </span>
    </button>
  ))}
</div>
            <div className="space-y-2">
              {journeyDays
                .filter((day) => day.week === selectedWeek)
                .map((day) => {
                  const isSelected = selectedDay === day.day;
                  const isCompleted =
                    responses[day.day]?.completed ?? false;

                  return (
                    <button
                      key={day.day}
                      type="button"
                      onClick={() => {
                        setSelectedDay(day.day);
                        setMessage("");
                      }}
                      className={`flex w-full items-center gap-4 border p-4 text-left transition ${
                        isSelected
                          ? "border-ink bg-white"
                          : "border-transparent hover:border-line"
                      }`}
                    >
                      <span className="font-serif text-xl text-beige-deep">
                        {String(day.day).padStart(2, "0")}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block text-sm">
                          {day.title}
                        </span>
                        <span className="mt-1 block text-xs text-muted">
                          Day {day.day}
                        </span>
                      </span>

                      {isCompleted && (
                        <span className="text-sm text-green-700">
                          ✓
                        </span>
                      )}
                    </button>
                  );
                })}
            </div>

            
          </aside>

          <div>
            <div className="border-b border-line pb-8">
              <p className="text-xs uppercase tracking-[0.2em] text-beige-deep">
                
Day {String(currentDay.day).padStart(2, "0")} · Week{" "}
{String(currentDay.week).padStart(2, "0")}

              </p>

              <h3 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
                {currentDay.title}
              </h3>

              <p className="mt-4 text-sm text-ink-soft">
                {currentDay.focus}
              </p>
            </div>

            <div className="py-10">
              <p className="mb-6 text-xs uppercase tracking-[0.2em] text-beige-deep">
                Learn
              </p>

              <div className="space-y-6">
                {currentDay.lesson.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base leading-[1.9] text-ink-soft"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="border-t border-line py-10">
              <p className="text-xs uppercase tracking-[0.2em] text-beige-deep">
                Practice
              </p>

              <p className="mt-5 text-base leading-relaxed">
                {currentDay.practice}
              </p>

              <textarea
                value={currentResponse.practice}
                onChange={(event) =>
                  updateResponse("practice", event.target.value)
                }
                placeholder="Write your thoughts and exercise answers here..."
                rows={5}
                className="mt-6 w-full resize-y border border-line bg-white p-4 text-sm leading-relaxed outline-none transition focus:border-ink"
              />
            </div>

            <div className="border-t border-line py-10">
              <p className="text-xs uppercase tracking-[0.2em] text-beige-deep">
                Reflect
              </p>

              <p className="mt-5 font-serif text-2xl leading-relaxed">
                {currentDay.reflection}
              </p>

              <textarea
                value={currentResponse.reflection}
                onChange={(event) =>
                  updateResponse("reflection", event.target.value)
                }
                placeholder="Take a moment to reflect..."
                rows={5}
                className="mt-6 w-full resize-y border border-line bg-white p-4 text-sm leading-relaxed outline-none transition focus:border-ink"
              />
            </div>

            <div className="flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={saveProgress}
                disabled={saving}
                className="border border-ink px-7 py-4 text-xs uppercase tracking-[0.15em] transition hover:bg-ink hover:text-cream disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save my answers"}
              </button>

              <button
                type="button"
                onClick={completeDay}
                disabled={saving || currentResponse.completed}
                className="bg-ink px-7 py-4 text-xs uppercase tracking-[0.15em] text-cream transition hover:bg-ink-soft disabled:opacity-50"
              >
                {currentResponse.completed
                  ? "Day completed ✓"
                  : "Complete this day"}
              </button>
            </div>

            {message && (
              <p className="mt-5 text-sm text-ink-soft">
                {message}
              </p>
            )}

            <div className="mt-10 flex justify-between border-t border-line pt-6">
              <button
                type="button"
                disabled={selectedDay === 1}
                onClick={() => setSelectedDay((day) => day - 1)}
                className="text-xs uppercase tracking-wider text-ink-soft disabled:opacity-30"
              >
                ← Previous day
              </button>

              <button
                type="button"
                disabled={
                  selectedDay ===
                  Math.max(...journeyDays.map((day) => day.day))
                }
                onClick={() => setSelectedDay((day) => day + 1)}
                className="text-xs uppercase tracking-wider text-ink-soft disabled:opacity-30"
              >
                Next day →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
