
"use client";

import { useEffect, useState } from "react";
import { loadUserData, saveUserData } from "@/lib/userData";
import Link from "next/link";

const sections = [
  {
    title: "Self-awareness",
    description: "Your understanding of your thoughts, emotions and behaviour.",
    questions: [0, 1, 2],
  },
  {
    title: "Mindset & Confidence",
    description: "Your confidence and relationship with yourself.",
    questions: [3, 4, 5],
  },
  {
    title: "Direction",
    description: "Your clarity about your values and future.",
    questions: [6, 7, 8],
  },
  {
    title: "Discipline",
    description: "Your ability to build habits and take consistent action.",
    questions: [9, 10, 11],
  },
  {
    title: "Wealth & Success",
    description: "Your relationship with money and opportunities.",
    questions: [12, 13, 14],
  },
  {
    title: "Personal Growth",
    description: "Your approach to learning and developing yourself.",
    questions: [15, 16, 17],
  },
];

type AssessmentData = {
  answers: Record<number, number>;
  completedAt: string;
};

export default function AssessmentResultsPage() {
  const [results, setResults] = useState<
    { title: string; description: string; score: number }[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [savedGoals, setSavedGoals] = useState<string[]>([]);

  useEffect(() => {
  async function getResults() {
    try {
      const [data, savedGoalsData] = await Promise.all([
        loadUserData("human-unlocked-assessment"),
        loadUserData("human-unlocked-learning-goals"),
      ]);

      if (Array.isArray(savedGoalsData)) {
        setSavedGoals(savedGoalsData);
      }

      if (!data || typeof data !== "object" || !("answers" in data)) {
        setError("No completed assessment was found.");
        return;
      }

      const assessment = data as AssessmentData;

      const calculatedResults = sections.map((section) => {
        const values = section.questions.map((questionIndex) => {
          const answer = Number(assessment.answers[questionIndex]);

          return questionIndex === 4 ? 6 - answer : answer;
        });

        const average =
          values.reduce((total, value) => total + value, 0) /
          values.length;

        return {
          title: section.title,
          description: section.description,
          score: Math.round(average * 20),
        };
      });

      setResults(calculatedResults);
    } catch (err) {
      console.error("Could not load assessment results:", err);
      setError("We could not load your results. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  getResults();
}, []);

  if (loading) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-20">
        <p className="text-sm text-muted">Preparing your personal profile...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-20">
        <h1 className="font-serif text-3xl">Your results</h1>
        <p className="mt-5 text-sm text-ink-soft">{error}</p>
      </main>
    );
  }

  const sortedResults = [...results].sort(
    (a, b) => a.score - b.score
  );

  const developmentAreas = sortedResults.slice(0, 3);
const learningRecommendations: Record<
  string,
  { title: string; description: string; href: string }[]
> = {
  "Self-awareness": [
    {
      title: "Understand Your Patterns",
      description: "Explore how your thoughts and reactions shape your everyday decisions.",
      href: "/mind",
    },
    {
      title: "Practice Self-Reflection",
      description: "Build a deeper understanding of yourself through intentional reflection.",
      href: "/journal",
    },
  ],
  "Mindset & Confidence": [
    {
      title: "Build a Stronger Mindset",
      description: "Explore the beliefs that influence your confidence and choices.",
      href: "/mind",
    },
  ],
  Direction: [
    {
      title: "Discover Your Direction",
      description: "Clarify your values and create a meaningful vision for your future.",
      href: "/potential",
    },
  ],
  Discipline: [
    {
      title: "Build Consistent Habits",
      description: "Learn how small actions and routines create lasting change.",
      href: "/potential",
    },
  ],
  "Wealth & Success": [
    {
      title: "Understand Your Money Mindset",
      description: "Explore the psychology behind your financial decisions.",
      href: "/wealth",
    },
  ],
  "Personal Growth": [
    {
      title: "Make Growth a Practice",
      description: "Turn learning and self-awareness into meaningful everyday action.",
      href: "/blueprint",
    },
  ],
};

const personalLearningPath = developmentAreas.flatMap(
  (area) => learningRecommendations[area.title] || []
);
async function addLearningGoal(title: string) {
  const updatedGoals = savedGoals.includes(title)
    ? savedGoals
    : [...savedGoals, title];

  setSavedGoals(updatedGoals);

  try {
    await saveUserData(
      "human-unlocked-learning-goals",
      updatedGoals
    );
  } catch (error) {
    console.error("Could not save learning goal:", error);
    setSavedGoals(savedGoals);
  }
}
const strongestArea = [...results].sort(
  (a, b) => b.score - a.score
)[0];

const lowestArea = sortedResults[0];

const growthProfile =
  strongestArea.score >= 70 && lowestArea.score >= 50
    ? {
        title: "The Conscious Builder",
        description:
          "You show a promising balance across different areas of personal growth. You have a foundation to build on, and your next step is to turn self-understanding into consistent action.",
      }
    : strongestArea.score >= 70
      ? {
          title: "The Emerging Explorer",
          description:
            "You already have areas of strength that can support your development. By understanding the areas that need more attention, you can create a more balanced path forward.",
        }
      : lowestArea.score <= 40
        ? {
            title: "The Starting Point",
            description:
              "You may be at an early stage of understanding some important areas of your life. This is not a limitation. It is an opportunity to build awareness, confidence and direction one step at a time.",
          }
        : {
            title: "The Developing Mind",
            description:
              "You are building your understanding of yourself and your future. Your next opportunity is to turn reflection into small, meaningful changes that compound over time.",
          };
  return (
    <main className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      <p className="text-xs uppercase tracking-[0.2em] text-beige-deep">
        HUMAN UNLOCKED · YOUR PROFILE
      </p>

      <h1 className="mt-6 font-serif text-4xl sm:text-5xl">
        Your journey starts with understanding.
      </h1>

      <p className="mt-5 max-w-2xl text-sm leading-7 text-ink-soft">
        Your answers give you a starting point for understanding
        yourself and deciding where you want to grow next.
      </p>

<section className="mt-16">
  <p className="text-xs uppercase tracking-[0.18em] text-beige-deep">
    Your personal growth identity
  </p>

  <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
    {growthProfile.title}
  </h2>

  <p className="mt-5 max-w-2xl text-sm leading-7 text-ink-soft">
    {growthProfile.description}
  </p>

  <div className="mt-12 border-t border-line pt-10">
    <h2 className="font-serif text-2xl">
      Your growth profile
    </h2>

    <div className="mt-8 space-y-8">
      <div className="border-l border-ink pl-6">
        <p className="text-xs uppercase tracking-[0.18em] text-muted">
          Your strongest area
        </p>

        <h3 className="mt-3 font-serif text-2xl">
          {strongestArea.title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-ink-soft">
          This is currently your strongest area based on your answers.
          Use it as a foundation when developing other areas of your life.
        </p>
      </div>

      {results.map((result) => (
        <div key={result.title}>
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-sm font-medium">{result.title}</h3>
            <span className="text-sm text-muted">
              {result.score}/100
            </span>
          </div>

          <p className="mt-2 text-sm text-muted">
            {result.description}
          </p>

          <div className="mt-3 h-1 w-full bg-line">
            <div
              className="h-1 bg-ink transition-all"
              style={{ width: `${result.score}%` }}
            />
          </div>
        </div>
      ))}
    </div>

    <div className="mt-16 border-t border-line pt-10">
      <p className="text-xs uppercase tracking-[0.18em] text-beige-deep">
        Your next steps
      </p>

      <h2 className="mt-4 font-serif text-3xl">
        Your Personal Learning Path
      </h2>

      <p className="mt-4 max-w-xl text-sm leading-7 text-ink-soft">
        Based on your answers, these are the areas and resources
        that can help you move forward.
      </p>

      <div className="mt-8 space-y-6">
        {personalLearningPath.map((item, index) => (
          <div
            key={`${item.title}-${index}`}
            className="border-b border-line pb-6"
          >
            <h3 className="font-serif text-xl">
              {item.title}
            </h3>

            <p className="mt-2 text-sm leading-7 text-ink-soft">
              {item.description}
            </p>

            <Link
              href={item.href}
              className="mt-4 inline-block text-xs uppercase tracking-[0.15em] underline underline-offset-4"
            >
              Explore this area
            </Link>
            <button
  type="button"
  onClick={() => addLearningGoal(item.title)}
  disabled={savedGoals.includes(item.title)}
  className="mt-4 ml-5 border border-ink px-5 py-3 text-xs uppercase tracking-[0.12em] transition hover:bg-ink hover:text-white disabled:cursor-default disabled:opacity-50"
>
  {savedGoals.includes(item.title)
    ? "Added to My Space ✓"
    : "Add to My Learning Goals +"}
</button>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

      <section className="mt-20 border-t border-line pt-10">
        <p className="text-xs uppercase tracking-[0.18em] text-beige-deep">
          Your starting points
        </p>

        <h2 className="mt-4 font-serif text-2xl">
          Three areas to explore
        </h2>

        <p className="mt-4 text-sm leading-7 text-ink-soft">
          Based on your answers, these are three areas you may
          benefit from exploring further.
        </p>

        <div className="mt-8 space-y-6">
          {developmentAreas.map((area, index) => (
            <div
              key={area.title}
              className="border-b border-line pb-6"
            >
              <p className="text-xs uppercase tracking-[0.15em] text-muted">
                Development area 0{index + 1}
              </p>

              <h3 className="mt-3 font-serif text-xl">
                {area.title}
              </h3>

              <p className="mt-2 text-sm leading-7 text-ink-soft">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-16">
        <a
          href="/space"
          className="inline-block border border-ink px-8 py-4 text-xs uppercase tracking-[0.15em] transition hover:bg-ink hover:text-white"
        >
          Go to My Space
        </a>
      </div>

      <p className="mt-12 text-xs leading-6 text-muted">
        This assessment is a self-reflection tool, not a psychological
        diagnosis. Your results are a starting point, not a fixed
        definition of who you are.
      </p>
    </main>
  );
}
