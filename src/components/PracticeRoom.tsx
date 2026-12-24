
"use client";

import { useEffect, useState } from "react";
import { saveUserData, loadUserData } from "@/lib/userData";

type PracticeRoomProps = {
  slug: string;
};

const practices: Record<string, { title: string; description: string; steps: string[] }> = {
  "insight-and-change": {
    title: "Observe Before You React",
    description:
      "For the next three days, practice noticing your automatic reactions before deciding how to respond.",
    steps: [
      "Notice a situation that creates a strong emotional reaction.",
      "Identify what happened, without adding your interpretation.",
      "Write down the thought and emotion that followed.",
      "Consider one alternative response before acting.",
    ],
  },
  "money-as-a-mirror": {
    title: "Understand Your Money Decisions",
    description:
      "Observe your financial behavior for three days without judging yourself.",
    steps: [
      "Record your non-essential purchases.",
      "Notice how you felt before making each purchase.",
      "Identify any outside influences on your decisions.",
      "Choose one financial behavior you want to understand better.",
    ],
  },
  "potential-is-a-practice": {
    title: "Build One Small Habit",
    description:
      "Choose one behavior and make it small enough to repeat consistently.",
    steps: [
      "Choose one habit that supports your goals.",
      "Define a version that takes no more than ten minutes.",
      "Connect it to an existing daily routine.",
      "Repeat it for seven days and observe what makes it easier or harder.",
    ],
  },
};

export function PracticeRoom({ slug }: PracticeRoomProps) {
  const practice = practices[slug];
  const storageKey = `human-unlocked-practice-${slug}`;

const [completed, setCompleted] = useState(false);
const [cloudLoaded, setCloudLoaded] = useState(false);

useEffect(() => {
  async function loadPractice() {
    try {
      const cloudData = await loadUserData(storageKey);

      if (cloudData !== null) {
        setCompleted(cloudData === "completed");

        if (cloudData === "completed") {
          localStorage.setItem(storageKey, "completed");
        } else {
          localStorage.removeItem(storageKey);
        }
      } else {
        setCompleted(
          localStorage.getItem(storageKey) === "completed"
        );
      }
    } catch (error) {
      console.error("Could not load cloud practice:", error);
      setCompleted(
        localStorage.getItem(storageKey) === "completed"
      );
    } finally {
      setCloudLoaded(true);
    }
  }

  loadPractice();
}, [storageKey]);

  if (!practice) return null;

async function toggleCompleted() {
  const next = !completed;
  setCompleted(next);

  if (next) {
    localStorage.setItem(storageKey, "completed");
  } else {
    localStorage.removeItem(storageKey);
  }

  try {
    await saveUserData(
      storageKey,
      next ? "completed" : "not-completed"
    );
  } catch (error) {
    console.error("Could not save cloud practice:", error);
  }
}

  return (
    <section className="mt-16 max-w-3xl border-t border-line pt-12">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-beige-deep">
        The Practice
      </p>

      <h2 className="mt-5 font-serif text-4xl tracking-tight sm:text-5xl">
        Turn understanding into action.
      </h2>

      <div className="mt-10">
        <h3 className="font-serif text-2xl">{practice.title}</h3>
        <p className="mt-4 leading-relaxed text-ink-soft">
          {practice.description}
        </p>

        <ol className="mt-8 space-y-5">
          {practice.steps.map((step, index) => (
            <li key={step} className="flex gap-4">
              <span className="text-xs tracking-widest text-beige-deep">
                0{index + 1}
              </span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>

        <button
          type="button"
          disabled={!cloudLoaded}
          onClick={toggleCompleted}
          className="mt-10 border border-ink px-7 py-4 text-[11px] font-medium uppercase tracking-[0.18em] transition hover:bg-ink hover:text-white"
        >
          {completed ? "Completed ✓ — Undo" : "Mark as completed"}
        </button>
      </div>
    </section>
  );
}
