
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loadUserData, saveUserData } from "@/lib/userData";
import { supabase } from "@/lib/supabase";
import type { PremiumLesson } from "@/lib/premiumContent";

type PremiumProgress = {
  completedDays: number[];
  responses: Record<number, Record<number, string>>;
};

const emptyProgress: PremiumProgress = {
  completedDays: [],
  responses: {},
};

const weeks = [
  { number: 1, title: "The Psychology of You" },
  { number: 2, title: "The Power of Mindset" },
  { number: 3, title: "The Art of Direction" },
  { number: 4, title: "The Psychology of Wealth" },
];

export default function PremiumProgram() {
  const router = useRouter();

  const [selectedDay, setSelectedDay] = useState(1);
  const [premiumLessons, setPremiumLessons] = useState<PremiumLesson[]>([]);
  const [progressData, setProgressData] =
    useState<PremiumProgress>(emptyProgress);

  const [lessonsLoading, setLessonsLoading] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [hasAccess, setHasAccess] = useState(false);

  useEffect(() => {
    async function loadPremiumLessons() {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!session) {
          router.replace("/login?next=%2Fpremium%2Fcheckout");
          return;
        }

        let response: Response | null = null;

        // Stripe webhook can take a moment to update the database.
        // Retry access checks briefly after a successful payment.
        for (let attempt = 0; attempt < 8; attempt++) {
          response = await fetch("/api/premium", {
            headers: {
              Authorization: `Bearer ${session.access_token}`,
            },
            cache: "no-store",
          });

          if (response.ok || response.status !== 403) {
            break;
          }

          if (attempt < 7) {
            await new Promise((resolve) => setTimeout(resolve, 1500));
          }
        }

        if (!response) {
          throw new Error("Could not check Premium access.");
        }

        if (response.status === 403) {
          setHasAccess(false);
          setMessage(
            "Your Premium payment may still be processing. Please try again shortly."
          );
          return;
        }

        if (!response.ok) {
          const errorDetails = await response.text();

          console.error("Premium API error:", {
            status: response.status,
            details: errorDetails,
          });

          throw new Error("Could not load Premium lessons.");
        }

        const data = await response.json();

        setPremiumLessons(data.lessons);
        setHasAccess(true);
        setMessage("");
      } catch (error) {
        console.error("Could not load Premium lessons:", error);
        setMessage("Could not load Premium lessons. Please try again.");
      } finally {
        setLessonsLoading(false);
      }
    }

    loadPremiumLessons();
  }, [router]);

  useEffect(() => {
    async function loadProgress() {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!session) return;

        const saved = await loadUserData(
          "human-unlocked-premium-progress"
        );

        if (saved && typeof saved === "object") {
          const data = saved as PremiumProgress;

          setProgressData({
            completedDays: Array.isArray(data.completedDays)
              ? data.completedDays
              : [],
            responses: data.responses ?? {},
          });
        }
      } catch (error) {
        console.error("Could not load Premium progress:", error);
      } finally {
        setLoading(false);
      }
    }

    loadProgress();
  }, []);

  const completedDays = progressData.completedDays;
  const responses = progressData.responses;

  const completedCount = completedDays.length;

  const progress =
    premiumLessons.length > 0
      ? Math.round((completedCount / premiumLessons.length) * 100)
      : 0;

  const lesson = premiumLessons.find(
    (item) => item.day === selectedDay
  );

  async function toggleCompleted(day: number) {
    const updatedData = {
      ...progressData,
      completedDays: progressData.completedDays.includes(day)
        ? progressData.completedDays.filter((item) => item !== day)
        : [...progressData.completedDays, day],
    };

    setProgressData(updatedData);
    setSaving(true);
    setMessage("");

    try {
      await saveUserData(
        "human-unlocked-premium-progress",
        updatedData
      );

      setMessage("Your progress has been saved.");
    } catch (error) {
      console.error("Could not save Premium progress:", error);
      setMessage("Could not save your progress. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  function updateResponse(
    day: number,
    questionIndex: number,
    value: string
  ) {
    setProgressData((current) => ({
      ...current,
      responses: {
        ...current.responses,
        [day]: {
          ...current.responses[day],
          [questionIndex]: value,
        },
      },
    }));
  }

  async function saveProgress() {
    setSaving(true);
    setMessage("");

    try {
      await saveUserData(
        "human-unlocked-premium-progress",
        progressData
      );

      setMessage("Your progress has been saved.");
    } catch (error) {
      console.error("Could not save Premium progress:", error);
      setMessage("Could not save your progress. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (loading || lessonsLoading) {
    return (
      <div className="py-20 text-center text-ink-soft">
        Loading your Premium journey...
      </div>
    );
  }

  if (!hasAccess || premiumLessons.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="font-serif text-3xl">
          Premium access required
        </h1>

        <p className="mt-4 text-ink-soft">
          {message ||
            "An active Premium subscription is required to access these lessons."}
        </p>

        <Link
          href="/premium/checkout"
          className="mt-8 inline-block border border-ink bg-ink px-8 py-4 text-xs uppercase tracking-widest text-white transition hover:opacity-80"
        >
          Continue to Premium →
        </Link>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-5 block w-full text-sm underline text-ink-soft"
        >
          Check access again
        </button>

        <Link
          href="/"
          className="mt-8 inline-block text-sm underline text-ink-soft"
        >
          Back to home
        </Link>
      </div>
    );
  }

  if (!lesson) return null;

  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <div className="mb-12">
        <p className="text-xs uppercase tracking-[0.25em] text-ink-soft">
          HUMAN UNLOCKED PREMIUM
        </p>

        <h1 className="mt-4 font-serif text-4xl md:text-5xl">
          Your Growth Journey
        </h1>

        <p className="mt-4 max-w-2xl text-ink-soft">
          Understand yourself, develop your mindset and consciously
          build your future.
        </p>
      </div>

      <div className="mb-10 border border-line p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-ink-soft">
              YOUR PROGRESS
            </p>

            <p className="mt-2 text-2xl font-serif">
              {completedCount} / 28 days completed
            </p>
          </div>

          <p className="font-serif text-2xl">{progress}%</p>
        </div>

        <div className="mt-5 h-1.5 bg-line">
          <div
            className="h-1.5 bg-ink transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {weeks.map((week) => {
          const weekLessons = premiumLessons.filter(
            (item) => item.week === week.number
          );

          const weekCompleted = weekLessons.filter((item) =>
            completedDays.includes(item.day)
          ).length;

          return (
            <div
              key={week.number}
              className={`border p-4 ${
                lesson.week === week.number
                  ? "border-ink bg-surface"
                  : "border-line"
              }`}
            >
              <p className="text-xs uppercase tracking-wider text-ink-soft">
                WEEK 0{week.number}
              </p>

              <h2 className="mt-3 font-serif text-lg">
                {week.title}
              </h2>

              <p className="mt-3 text-xs text-ink-soft">
                {weekCompleted} / {weekLessons.length} completed
              </p>
            </div>
          );
        })}
      </div>

      <div className="mb-10">
        <p className="mb-4 text-xs uppercase tracking-wider text-ink-soft">
          SELECT A DAY
        </p>

        <div className="grid grid-cols-7 gap-2 sm:grid-cols-14">
          {premiumLessons.map((item) => (
            <button
              key={item.day}
              onClick={() => setSelectedDay(item.day)}
              className={`aspect-square border text-sm transition-colors ${
                selectedDay === item.day
                  ? "border-ink bg-ink text-white"
                  : completedDays.includes(item.day)
                    ? "border-ink bg-surface"
                    : "border-line hover:border-ink"
              }`}
              aria-label={`Day ${item.day}`}
              aria-pressed={selectedDay === item.day}
            >
              {completedDays.includes(item.day) ? "✓" : item.day}
            </button>
          ))}
        </div>
      </div>

      <article className="border border-line p-6 md:p-10">
        <p className="text-xs uppercase tracking-wider text-ink-soft">
          WEEK 0{lesson.week} · DAY{" "}
          {String(lesson.day).padStart(2, "0")}
        </p>

        <h2 className="mt-5 font-serif text-3xl md:text-4xl">
          {lesson.title}
        </h2>

        <p className="mt-3 text-ink-soft">{lesson.focus}</p>

        <div className="mt-10 space-y-8">
          <LessonSection title="01 — THE CONCEPT">
            {lesson.concept}
          </LessonSection>

          <LessonSection title="02 — THE SCIENCE">
            {lesson.science}
          </LessonSection>

          <LessonSection title="03 — REAL LIFE CONNECTION">
            {lesson.realLife}
          </LessonSection>

          <LessonSection title="04 — THE PRACTICE">
            {lesson.practice}
          </LessonSection>

          <div>
            <p className="text-xs uppercase tracking-wider text-ink-soft">
              05 — THE REFLECTION
            </p>

            <div className="mt-5 space-y-5">
              {lesson.reflection.map((question, index) => (
                <div key={index}>
                  <label
                    htmlFor={`reflection-${lesson.day}-${index}`}
                    className="block text-sm leading-6"
                  >
                    {question}
                  </label>

                  <textarea
                    id={`reflection-${lesson.day}-${index}`}
                    value={responses[lesson.day]?.[index] ?? ""}
                    onChange={(event) =>
                      updateResponse(
                        lesson.day,
                        index,
                        event.target.value
                      )
                    }
                    rows={3}
                    placeholder="Write your thoughts here..."
                    className="mt-3 w-full resize-y border border-line bg-transparent p-4 text-sm outline-none focus:border-ink"
                  />
                </div>
              ))}
            </div>
          </div>

          <LessonSection title="06 — YOUR TAKEAWAY">
            {lesson.takeaway}
          </LessonSection>
        </div>

        <button
          onClick={saveProgress}
          disabled={saving}
          className="mt-10 w-full border border-ink px-6 py-4 text-xs uppercase tracking-widest transition-opacity hover:opacity-80 disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save my answers"}
        </button>

        {message && (
          <p className="mt-4 text-sm text-ink-soft">
            {message}
          </p>
        )}

        <button
          onClick={() => toggleCompleted(lesson.day)}
          disabled={saving}
          className="mt-10 w-full border border-ink bg-ink px-6 py-4 text-xs uppercase tracking-widest text-white transition-opacity hover:opacity-80 disabled:opacity-50"
        >
          {completedDays.includes(lesson.day)
            ? "Mark as incomplete"
            : "Complete this lesson"}
        </button>
      </article>
    </section>
  );
}

function LessonSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wider text-ink-soft">
        {title}
      </p>

      <p className="mt-4 text-sm leading-8 text-ink-soft">
        {children}
      </p>
    </div>
  );
}
