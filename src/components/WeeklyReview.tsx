
"use client";

import { useEffect, useState } from "react";
import { saveUserData, loadUserData } from "@/lib/userData";

type Review = {
  realization: string;
  achievement: string;
  challenge: string;
  improvement: string;
  intention: string;
};

const emptyReview: Review = {
  realization: "",
  achievement: "",
  challenge: "",
  improvement: "",
  intention: "",
};

export function WeeklyReview() {
  const today = new Date();
  const year = today.getFullYear();
  const startOfYear = new Date(year, 0, 1);
  const week = Math.ceil(
    ((today.getTime() - startOfYear.getTime()) / 86400000 +
      startOfYear.getDay() +
      1) / 7
  );

  const storageKey = `human-unlocked-weekly-review-${year}-${week}`;

  const [review, setReview] = useState<Review>(emptyReview);
  const [saved, setSaved] = useState(false);
const [cloudLoaded, setCloudLoaded] = useState(false);

useEffect(() => {
  async function loadCloudReview() {
    try {
      const cloudData = await loadUserData("human-unlocked-weekly-reviews");

      if (cloudData && typeof cloudData === "object") {
        const reviews = cloudData as Record<string, Review>;

        Object.entries(reviews).forEach(([key, data]) => {
          localStorage.setItem(key, JSON.stringify(data));
        });
      }
    } catch (error) {
      console.error("Could not load cloud reviews:", error);
    } finally {
      setCloudLoaded(true);
    }
  }

  loadCloudReview();
}, []);
  useEffect(() => {
    if (!cloudLoaded) return;
    try {
      const existing = localStorage.getItem(storageKey);
      if (existing) {
        setReview({ ...emptyReview, ...JSON.parse(existing) });
      }
    } catch {
      setReview(emptyReview);
    }
  }, [storageKey, cloudLoaded]);

  function updateField(field: keyof Review, value: string) {
    setReview((previous) => ({
      ...previous, 
      [field]: value,
    }));
    setSaved(false);
  }

async function saveReview() {
  localStorage.setItem(storageKey, JSON.stringify(review));

  try {
    const allReviews: Record<string, Review> = {};

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);

      if (key?.startsWith("human-unlocked-weekly-review-")) {
        const data = localStorage.getItem(key);

        if (data) {
          allReviews[key] = JSON.parse(data);
        }
      }
    }

    await saveUserData("human-unlocked-weekly-reviews", allReviews);
    setSaved(true);
  } catch (error) {
    console.error("Could not save cloud reviews:", error);
    setSaved(false);
  }
}

  const questions: {
    field: keyof Review;
    number: string;
    title: string;
    placeholder: string;
  }[] = [
    {
      field: "realization",
      number: "01",
      title: "My biggest realization",
      placeholder: "What did you understand about yourself this week?",
    },
    {
      field: "achievement",
      number: "02",
      title: "My biggest achievement",
      placeholder: "What are you proud of?",
    },
    {
      field: "challenge",
      number: "03",
      title: "What challenged me",
      placeholder: "What felt difficult, and what did it teach you?",
    },
    {
      field: "improvement",
      number: "04",
      title: "What I want to improve",
      placeholder: "What would you like to approach differently?",
    },
    {
      field: "intention",
      number: "05",
      title: "My intention for next week",
      placeholder: "What do you want to focus on next week?",
    },
  ];

  return (
    <section className="mt-20 border-y border-line py-12">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-beige-deep">
        Weekly Review
      </p>

      <h2 className="mt-5 font-serif text-4xl sm:text-5xl">
        Look back. Move forward.
      </h2>

      <p className="mt-5 max-w-xl leading-relaxed text-ink-soft">
        Take a moment to understand your week. Recognize your progress,
        learn from your challenges and choose your next direction.
      </p>

      <div className="mt-12 space-y-10">
        {questions.map((question) => (
          <div key={question.field}>
            <label className="block font-serif text-xl">
              <span className="mr-3 text-xs tracking-widest text-beige-deep">
                {question.number}
              </span>
              {question.title}
            </label>

            <textarea
              value={review[question.field]}
              onChange={(event) =>
                updateField(question.field, event.target.value)
              }
              rows={3}
              placeholder={question.placeholder}
              className="mt-4 w-full resize-y border border-line bg-transparent p-4 text-sm leading-relaxed outline-none transition focus:border-ink"
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={saveReview}
        className="mt-10 border border-ink px-7 py-4 text-[11px] font-medium uppercase tracking-[0.18em] transition hover:bg-ink hover:text-white"
      >
        Save weekly review
      </button>

      {saved && (
        <p className="mt-4 text-sm text-ink-soft">
          Your weekly review has been saved.
        </p>
      )}

      <p className="mt-6 text-xs text-muted">
        Your weekly review is saved in this browser on this device.
      </p>
    </section>
  );
}
