
"use client";

import { useState } from "react";
import { saveUserData } from "@/lib/userData";
import { useRouter } from "next/navigation";

const sections = [
  {
    title: "Self-awareness",
    description: "Understand your thoughts, emotions and patterns.",
    questions: [
      "How well do you understand the reasons behind your thoughts, feelings and reactions?",
      "How often do you take time to reflect on your behaviour and decisions?",
      "How aware are you of your personal strengths and weaknesses?",
    ],
  },
  {
    title: "Mindset & Confidence",
    description: "Explore your beliefs and relationship with yourself.",
    questions: [
      "How confident are you in your ability to handle difficult situations?",
      "How often do you let fear of failure influence your decisions?",
      "How comfortable are you with being yourself around other people?",
    ],
  },
  {
    title: "Direction",
    description: "Discover what matters to you and where you want to go.",
    questions: [
      "How clear are you about what you truly want from life?",
      "How well do your everyday decisions reflect your personal values?",
      "How confident are you about the direction your life is taking?",
    ],
  },
  {
    title: "Discipline",
    description: "Understand your habits, motivation and consistency.",
    questions: [
      "How consistently do you follow through on commitments you make to yourself?",
      "How well can you stay focused on something important when distractions appear?",
      "How often do you take action even when you do not feel motivated?",
    ],
  },
  {
    title: "Wealth & Success",
    description: "Explore your relationship with money and achievement.",
    questions: [
      "How confident are you in your understanding of money and personal finances?",
      "How clearly defined are your financial goals?",
      "How comfortable are you with taking calculated risks to create opportunities?",
    ],
  },
  {
    title: "Personal Growth",
    description: "Reflect on your development and future potential.",
    questions: [
      "How actively do you seek opportunities to learn and develop yourself?",
      "How well do you handle setbacks and learn from difficult experiences?",
      "How confident are you that you can build the future you want?",
    ],
  },
];

const options = [
  "Not at all",
  "Slightly",
  "Sometimes",
  "Often",
  "Very much",
];

export default function AssessmentPage() {
  const router = useRouter();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const totalQuestions = 18;
  const sectionIndex = Math.floor(currentQuestion / 3);
  const questionInSection = currentQuestion % 3;
  const section = sections[sectionIndex];
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  function selectAnswer(value: number) {
    setAnswers((previous) => ({
      ...previous,
      [currentQuestion]: value,
    }));
  }

  function nextQuestion() {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion((previous) => previous + 1);
    }
  }

  function previousQuestion() {
    if (currentQuestion > 0) {
      setCurrentQuestion((previous) => previous - 1);
    }
  }

  function skipAssessment() {
    router.push("/space");
  }
  async function completeAssessment() {
  // We will connect the saving and results here next.
  if (Object.keys(answers).length !== totalQuestions) {
  return;
}

try {
  await saveUserData("human-unlocked-assessment", {
    answers,
    completedAt: new Date().toISOString(),
  });

  router.push("/assessment/results");
} catch (error) {
  console.error("Could not save assessment:", error);
  alert("Something went wrong while saving your assessment. Please try again.");
}
}

  return (
    <main className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <div className="mb-12">
        <p className="text-xs uppercase tracking-[0.2em] text-beige-deep">
          HUMAN UNLOCKED · PERSONAL ASSESSMENT
        </p>

        <h1 className="mt-6 font-serif text-4xl sm:text-5xl">
          Understand where you are.
        </h1>

        <p className="mt-5 max-w-2xl text-sm leading-7 text-ink-soft">
          Take a moment to reflect on where you are today.
          Your answers will help us create a personal growth path
          based on your mindset, habits, goals and relationship
          with yourself.
        </p>
      </div>

      <div className="mb-10">
        <div className="flex justify-between text-xs text-muted">
          <span>{section.title}</span>
          <span>{currentQuestion + 1} / {totalQuestions}</span>
        </div>

        <div className="mt-3 h-1 w-full bg-line">
          <div
            className="h-1 bg-ink transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.18em] text-muted">
          Section {sectionIndex + 1} of 6 · Question {questionInSection + 1}
        </p>

        <h2 className="mt-4 font-serif text-2xl sm:text-3xl">
          {section.questions[questionInSection]}
        </h2>

        <p className="mt-3 text-sm text-muted">
          {section.description}
        </p>
      </div>

      <div className="space-y-3">
        {options.map((option, index) => {
          const selected = answers[currentQuestion] === index + 1;

          return (
            <button
              key={option}
              type="button"
              onClick={() => selectAnswer(index + 1)}
              className={`w-full border px-5 py-4 text-left text-sm transition ${
                selected
                  ? "border-ink bg-ink text-white"
                  : "border-line hover:border-ink"
              }`}
            >
              <span className="mr-4 text-xs opacity-60">
                0{index + 1}
              </span>
              {option}
            </button>
          );
        })}
      </div>

      <div className="mt-12 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={previousQuestion}
          disabled={currentQuestion === 0}
          className="text-xs uppercase tracking-[0.15em] text-muted transition hover:text-ink disabled:opacity-30"
        >
          Previous
        </button>

        {currentQuestion === totalQuestions - 1 ? (
          <button
            type="button"
            onClick={completeAssessment}
            disabled={Object.keys(answers).length !== totalQuestions}
            className="border border-ink px-7 py-4 text-xs uppercase tracking-[0.15em] transition hover:bg-ink hover:text-white disabled:opacity-30"
          >
            Complete assessment
          </button>
        ) : (
          <button
            type="button"
            onClick={nextQuestion}
            disabled={answers[currentQuestion] === undefined}
            className="border border-ink px-7 py-4 text-xs uppercase tracking-[0.15em] transition hover:bg-ink hover:text-white disabled:opacity-30"
          >
            Next question
          </button>
        )}
      </div>

      <div className="mt-12 border-t border-line pt-6">
        <button
          type="button"
          onClick={skipAssessment}
          className="text-xs text-muted underline underline-offset-4 transition hover:text-ink"
        >
          Skip for now — I’ll complete this later
        </button>
      </div>
    </main>
  );
}
