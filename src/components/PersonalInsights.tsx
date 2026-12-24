
"use client";

import { useEffect, useState } from "react";
import { loadUserData } from "@/lib/userData";

export function PersonalInsights() {
  const [checkIns, setCheckIns] = useState(0);
  const [weeklyReviews, setWeeklyReviews] = useState(0);
  const [activeDays, setActiveDays] = useState(0);
  const [goalProgress, setGoalProgress] = useState(0);
  const [goal, setGoal] = useState("");
  const [reviewData, setReviewData] = useState<
  Record<string, {
    realization: string;
    achievement: string;
    challenge: string;
    improvement: string;
    intention: string;
  }>
>({});

useEffect(() => {
  async function loadInsights() {
    try {
      const [cloudCheckIns, cloudReviews, cloudProfile] =
        await Promise.all([
          loadUserData("human-unlocked-checkins"),
          loadUserData("human-unlocked-weekly-reviews"),
          loadUserData("human-unlocked-profile"),
        ]);

      const dailyData =
        cloudCheckIns && typeof cloudCheckIns === "object"
          ? cloudCheckIns as Record<string, unknown>
          : {};

      const weeklyData =
        cloudReviews && typeof cloudReviews === "object"
          ? cloudReviews as Record<string, unknown>
          : {};
setReviewData(
  weeklyData as Record<string, {
    realization: string;
    achievement: string;
    challenge: string;
    improvement: string;
    intention: string;
  }>
);
      setCheckIns(Object.keys(dailyData).length);
      setActiveDays(Object.keys(dailyData).length);
      setWeeklyReviews(Object.keys(weeklyData).length);

      if (cloudProfile && typeof cloudProfile === "object") {
        const profile = cloudProfile as {
          goalProgress?: number;
          goal?: string;
        };

        setGoalProgress(Number(profile.goalProgress) || 0);
        setGoal(profile.goal || "");
      }
    } catch (error) {
      console.error("Could not load personal insights:", error);
    }
  }

  loadInsights();
}, []);
const reflectionEntries = Object.values(reviewData);
const sortedReviews = Object.entries(reviewData)
  .filter(([key, review]) =>
    key.startsWith("human-unlocked-weekly-review-") &&
    review &&
    Object.values(review).some(
      (answer) => typeof answer === "string" && answer.trim().length > 0
    )
  )
  .sort(([a], [b]) => {
    const [, yearA, weekA] = a.split("-");
    const [, yearB, weekB] = b.split("-");

    return (
      Number(yearA) - Number(yearB) ||
      Number(weekA) - Number(weekB)
    );
  });

const firstReview = sortedReviews[0]?.[1] || null;
const latestReview = sortedReviews[sortedReviews.length - 1]?.[1] || null;
const growthEvolution = [
  {
    title: "Self-awareness",
    first: firstReview?.realization,
    latest: latestReview?.realization,
    description: "How your understanding of yourself develops.",
  },
  {
    title: "Challenges",
    first: firstReview?.challenge,
    latest: latestReview?.challenge,
    description: "How your challenges and perspective may change.",
  },
  {
    title: "Personal direction",
    first: firstReview?.intention,
    latest: latestReview?.intention,
    description: "How your intentions for the future evolve.",
  },
  {
    title: "Achievements",
    first: firstReview?.achievement,
    latest: latestReview?.achievement,
    description: "How you recognize your progress.",
  },
];
const personalReflections = {
  realizations: reflectionEntries
    .map((review) => review.realization)
    .filter((answer) => answer?.trim()),

  achievements: reflectionEntries
    .map((review) => review.achievement)
    .filter((answer) => answer?.trim()),

  challenges: reflectionEntries
    .map((review) => review.challenge)
    .filter((answer) => answer?.trim()),

  intentions: reflectionEntries
    .map((review) => review.intention)
    .filter((answer) => answer?.trim()),
};
const themeKeywords = [
  { theme: "Self-confidence", words: ["confidence", "believe in myself", "self-doubt", "worth"] },
  { theme: "Discipline", words: ["discipline", "consistency", "routine", "habits"] },
  { theme: "Fear & uncertainty", words: ["fear", "afraid", "uncertain", "overthinking", "worry"] },
  { theme: "Relationships", words: ["relationship", "people", "trust", "connection"] },
  { theme: "Money & success", words: ["money", "wealth", "success", "financial", "career"] },
  { theme: "Personal growth", words: ["growth", "improve", "change", "learning", "progress"] },
  { theme: "Direction & purpose", words: ["purpose", "direction", "future", "goals", "purpose"] },
];

const recurringThemes = themeKeywords
  .map((item) => {
    const matches = reflectionEntries.filter((review) => {
      const text = Object.values(review)
        .join(" ")
        .toLowerCase();

      return item.words.some((word) =>
        text.includes(word.toLowerCase())
      );
    }).length;

    return {
      theme: item.theme,
      count: matches,
    };
  })
  .filter((item) => item.count >= 2)
  .sort((a, b) => b.count - a.count);
  const recurringThemesSummary =
  recurringThemes.length > 0
    ? `Your reflections repeatedly touch on ${recurringThemes
        .slice(0, 2)
        .map((item) => item.theme.toLowerCase())
        .join(" and ")}. These may be useful areas to explore more deeply.`
    : "As you complete more weekly reflections, your recurring patterns will become easier to notice.";
  const growthPattern = recurringThemes[0] || null;

const growthExercises: Record<string, string> = {
  "Self-confidence":
    "Write down three things you handled well today. Focus on evidence rather than self-doubt.",
  "Discipline":
    "Choose one small habit and commit to practising it for five minutes each day.",
  "Fear & uncertainty":
    "Write down one thing you are avoiding and identify the smallest step you could take.",
  "Relationships":
    "Reflect on one relationship and identify what helps you feel respected and understood.",
  "Money & success":
    "Write down one belief you have about money and ask yourself where that belief came from.",
  "Personal growth":
    "Identify one area where you want to improve and choose one action you can take this week.",
  "Direction & purpose":
    "Write down three things that matter most to you and consider whether your current actions reflect them.",
};
  const insights = [
    {
      label: "Daily check-ins",
      value: checkIns,
      description: "Daily moments of self-reflection.",
    },
    {
      label: "Weekly reviews",
      value: weeklyReviews,
      description: "Weeks spent reviewing your growth.",
    },
    {
      label: "Active days",
      value: activeDays,
      description: "Days you took time to check in.",
    },
  ];

  return (
    <section className="mt-20 border-y border-line py-12">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-beige-deep">
        Personal Insights
      </p>

      <h2 className="mt-5 font-serif text-4xl sm:text-5xl">
        Your growth, in perspective.
      </h2>

      <p className="mt-5 max-w-xl leading-relaxed text-ink-soft">
        Every reflection and every small action contributes to a
        better understanding of yourself.
      </p>

      <div className="mt-12 grid gap-8 sm:grid-cols-3">
        {insights.map((item) => (
          <div key={item.label} className="border-t border-line pt-6">
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
              {item.label}
            </p>

            <p className="mt-4 font-serif text-5xl">
              {item.value}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              {item.description}
            </p>
          </div>
        ))}
      </div>
<div className="mt-16 border-t border-line pt-10">
  <p className="text-[10px] uppercase tracking-[0.2em] text-beige-deep">
    Your inner patterns
  </p>

  <h3 className="mt-4 font-serif text-3xl">
    What your reflections reveal.
  </h3>

  <p className="mt-4 max-w-xl text-sm leading-6 text-ink-soft">
    These insights are based on themes in your own weekly reflections.
    They are invitations to reflect, not psychological diagnoses.
  </p>

  <div className="mt-10 grid gap-8 sm:grid-cols-2">
    {[
      {
        title: "Self-awareness",
        description: "What you have been realizing about yourself.",
        answers: personalReflections.realizations,
      },
      {
        title: "Achievements",
        description: "What you have recognized and felt proud of.",
        answers: personalReflections.achievements,
      },
      {
        title: "Challenges",
        description: "What has felt difficult in your journey.",
        answers: personalReflections.challenges,
      },
      {
        title: "Future direction",
        description: "What you want to focus on next.",
        answers: personalReflections.intentions,
      },
    ].map((item) => (
      <div key={item.title} className="border-t border-line pt-5">
        <h4 className="font-serif text-xl">{item.title}</h4>

        <p className="mt-2 text-sm text-ink-soft">
          {item.description}
        </p>

        {item.answers.length > 0 ? (
          <ul className="mt-5 space-y-3">
            {item.answers.map((answer, index) => (
              <li
                key={index}
                className="border-l border-line pl-4 text-sm leading-6"
              >
                {answer}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-5 text-xs text-muted">
            Your reflections will appear here as you complete weekly reviews.
          </p>
        )}
      </div>
    ))}
  </div>
</div>
<div className="mt-16 border-t border-line pt-10">
  <p className="text-[10px] uppercase tracking-[0.2em] text-beige-deep">
    Recurring Themes
  </p>

  <h3 className="mt-4 font-serif text-3xl">
    Patterns worth noticing.
  </h3>

  <p className="mt-4 max-w-xl text-sm leading-6 text-ink-soft">
    These are topics that appear repeatedly in your weekly reflections.
    Notice what keeps coming back.
  </p>
<p className="mt-6 max-w-xl text-sm leading-7 text-ink-soft">
  {recurringThemesSummary}
</p>
  <div className="mt-8 space-y-5">
    {recurringThemes.length > 0 ? (
      recurringThemes.map((item) => (
        <div
          key={item.theme}
          className="flex items-center justify-between border-b border-line pb-5"
        >
          <p className="text-sm font-medium">
            {item.theme}
          </p>

          <p className="text-xs text-muted">
            {item.count} {item.count === 1 ? "week" : "weeks"}
          </p>
        </div>
      ))
    ) : (
      <p className="text-sm text-muted">
        As you complete more weekly reflections, recurring themes will appear here.
      </p>
    )}
  </div>
</div>
<div className="mt-16 border-t border-line pt-10">
  <p className="text-[10px] uppercase tracking-[0.2em] text-beige-deep">
    Personal Growth Pattern
  </p>

  <h3 className="mt-4 font-serif text-3xl">
    Your next area of growth.
  </h3>

  {growthPattern ? (
    <>
      <p className="mt-4 text-lg font-medium">
        {growthPattern.theme}
      </p>

      <p className="mt-3 max-w-xl text-sm leading-7 text-ink-soft">
        This theme appeared in {growthPattern.count} of your weekly reflections.
        It may be an area worth exploring further.
      </p>

      <div className="mt-8 border-l border-line pl-5">
        <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
          Your suggested exercise
        </p>

        <p className="mt-3 max-w-xl text-sm leading-7">
          {growthExercises[growthPattern.theme]}
        </p>
      </div>
    </>
  ) : (
    <p className="mt-4 max-w-xl text-sm leading-7 text-ink-soft">
      Complete more weekly reflections to discover your most recurring growth theme and receive a suggested exercise.
    </p>
  )}
</div>
<div className="mt-16 border-t border-line pt-10">
  <p className="text-[10px] uppercase tracking-[0.2em] text-beige-deep">
    Growth Evolution
  </p>

  <h3 className="mt-4 font-serif text-3xl">
    See how far you have come.
  </h3>

  <p className="mt-4 max-w-xl text-sm leading-7 text-ink-soft">
    Compare your first and latest weekly reflections to notice how
    your thoughts, challenges and intentions develop over time.
  </p>

  {sortedReviews.length >= 2 ? (
    <div className="mt-10 grid gap-8 sm:grid-cols-2">
      {growthEvolution.map((item) => (
        <div key={item.title} className="border-t border-line pt-5">
          <h4 className="font-serif text-xl">{item.title}</h4>

          <p className="mt-2 text-sm text-ink-soft">
            {item.description}
          </p>

          <div className="mt-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
              Your first reflection
            </p>
            <p className="mt-2 text-sm leading-6">
              {item.first || "No answer recorded."}
            </p>
          </div>

          <div className="mt-5 border-t border-line pt-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
              Your latest reflection
            </p>
            <p className="mt-2 text-sm leading-6">
              {item.latest || "No answer recorded."}
            </p>
          </div>
        </div>
      ))}
    </div>
  ) : (
    <p className="mt-6 text-sm text-muted">
      Complete at least two weekly reviews to see how your personal growth evolves.
    </p>
  )}
</div>
      <div className="mt-12 border-t border-line pt-8">
        <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
          Personal goal
        </p>

        <h3 className="mt-4 font-serif text-2xl">
          {goal || "Your next chapter starts with a goal."}
        </h3>

        <div className="mt-6 flex justify-between text-xs">
          <span>Goal progress</span>
          <span>{goalProgress}%</span>
        </div>

        <div className="mt-3 h-1 w-full bg-line">
          <div
            className="h-1 bg-ink transition-all"
            style={{ width: `${goalProgress}%` }}
          />
        </div>
      </div>

      <p className="mt-8 text-xs text-muted">
        Your insights are based on information saved to your account.
      </p>
    </section>
  );
}
