"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { loadUserData } from "@/lib/userData";

const areas = [
  {
    name: "Mind",
    slug: "insight-and-change",
    description: "Understand your patterns.",
    href: "/journal/insight-and-change",
  },
  {
    name: "Wealth",
    slug: "money-as-a-mirror",
    description: "Understand your relationship with money.",
    href: "/journal/money-as-a-mirror",
  },
  {
    name: "Potential",
    slug: "potential-is-a-practice",
    description: "Turn intention into action.",
    href: "/journal/potential-is-a-practice",
  },
];

export function ProgressOverview() {
  const [completed, setCompleted] = useState<string[]>([]);
  const [reflectionCount, setReflectionCount] = useState(0);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
  async function loadProgress() {
    const finished: string[] = [];
    let totalReflections = 0;

    for (const area of areas) {
      try {
        const practiceData = await loadUserData(
          `human-unlocked-practice-${area.slug}`
        );

        const reflectionData = await loadUserData(
          `human-unlocked-reflection-${area.slug}`
        );

        const isCompleted =
          practiceData !== null
            ? practiceData === "completed"
            : localStorage.getItem(
                `human-unlocked-practice-${area.slug}`
              ) === "completed";

        if (isCompleted) {
          finished.push(area.slug);
        }

        const answers = Array.isArray(reflectionData)
          ? reflectionData
          : JSON.parse(
              localStorage.getItem(
                `human-unlocked-reflection-${area.slug}`
              ) || "[]"
            );

        totalReflections += answers.filter(
          (answer: string) =>
            typeof answer === "string" && answer.trim().length > 0
        ).length;
      } catch (error) {
        console.error("Could not load progress:", error);
      }
    }

    setCompleted(finished);
    setReflectionCount(totalReflections);
    setLoading(false);
  }

  loadProgress();
}, []);
if (loading) {
  return (
    <section className="mt-20">
      <p className="text-sm text-ink-soft">
        Loading your progress...
      </p>
    </section>
  );
}
  const total = areas.length;
  const percentage = Math.round((completed.length / total) * 100);
const nextPractice = areas.find(
  (area) => !completed.includes(area.slug)
);
  return (
    <section className="mt-20">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-beige-deep">
            Your journey so far
          </p>
          <h2 className="mt-4 font-serif text-4xl tracking-tight sm:text-5xl">
            Every step counts.
          </h2>
        </div>

        <p className="text-sm text-ink-soft">
          {completed.length} of {total} practices completed
        </p>
      </div>

      <div className="mt-8 h-1 w-full bg-line">
        <div
          className="h-1 bg-ink transition-all duration-700"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className="mt-3 text-xs text-muted">
        {percentage}% of your current journey completed
      </p>
<div className="mt-12 grid gap-8 border-y border-line py-8 sm:grid-cols-2">
  <div>
    <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-beige-deep">
      Practices completed
    </p>
    <p className="mt-4 font-serif text-5xl">{completed.length}</p>
    <p className="mt-2 text-sm text-ink-soft">
      Steps you have put into action.
    </p>
  </div>

  <div>
    <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-beige-deep">
      Reflections written
    </p>
    <p className="mt-4 font-serif text-5xl">{reflectionCount}</p>
    <p className="mt-2 text-sm text-ink-soft">
      Moments spent understanding yourself.
    </p>
  </div>
</div>
<div className="mt-16 border border-line p-8 sm:p-10">
  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-beige-deep">
    Your next step
  </p>

  {nextPractice ? (
    <>
      <h3 className="mt-5 font-serif text-3xl sm:text-4xl">
        Continue with {nextPractice.name}.
      </h3>

      <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">
        {nextPractice.description}
      </p>

      <Link
        href={nextPractice.href}
        className="mt-8 inline-block border border-ink px-7 py-4 text-[11px] font-medium uppercase tracking-[0.18em] transition hover:bg-ink hover:text-white"
      >
        Explore this practice
      </Link>
    </>
  ) : (
    <>
      <h3 className="mt-5 font-serif text-3xl sm:text-4xl">
        You have completed your first journey.
      </h3>

      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        Take a moment to reflect on what you have learned. Growth continues
        with every new insight.
      </p>

      <Link
        href="/journal"
        className="mt-8 inline-block border border-ink px-7 py-4 text-[11px] font-medium uppercase tracking-[0.18em] transition hover:bg-ink hover:text-white"
      >
        Explore more insights
      </Link>
    </>
  )}
</div>
      <div className="mt-12 divide-y divide-line border-y border-line">
        {areas.map((area, index) => {
          const isCompleted = completed.includes(area.slug);

          return (
            <div
              key={area.slug}
              className="flex flex-col justify-between gap-5 py-7 sm:flex-row sm:items-center"
            >
              <div className="flex gap-6">
                <span className="text-xs tracking-widest text-beige-deep">
                  0{index + 1}
                </span>

                <div>
                  <h3 className="font-serif text-2xl">{area.name}</h3>
                  <p className="mt-2 text-sm text-ink-soft">
                    {area.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <span className="text-[11px] uppercase tracking-[0.16em] text-muted">
                  {isCompleted ? "Completed" : "Not completed"}
                </span>

                <Link
                  href={area.href}
                  className="text-[11px] font-medium uppercase tracking-[0.16em] underline underline-offset-4"
                >
                  {isCompleted ? "Review" : "Explore"}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}