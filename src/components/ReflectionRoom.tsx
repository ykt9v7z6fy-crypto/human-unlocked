
"use client";

import { useEffect, useState } from "react";
import { saveUserData, loadUserData } from "@/lib/userData";

type ReflectionRoomProps = {
  slug: string;
  title: string;
};

const questions = [
  "What stood out to you most in this article?",
  "Where do you recognize this pattern in your own life?",
  "What is one thing you would like to approach differently?",
];

export function ReflectionRoom({ slug, title }: ReflectionRoomProps) {
  const storageKey = `human-unlocked-reflection-${slug}`;

  const [answers, setAnswers] = useState<string[]>(() => {
    if (typeof window === "undefined") return ["", "", ""];
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : ["", "", ""];
    } catch {
      return ["", "", ""];
    }
  });
const [cloudLoaded, setCloudLoaded] = useState(false);

useEffect(() => {
  async function loadCloudReflection() {
    try {
      const cloudData = await loadUserData(
        `human-unlocked-reflection-${slug}`
      );

      if (Array.isArray(cloudData)) {
        setAnswers(cloudData as string[]);
        localStorage.setItem(storageKey, JSON.stringify(cloudData));
      }
    } catch (error) {
      console.error("Could not load cloud reflection:", error);
    } finally {
      setCloudLoaded(true);
    }
  }

  loadCloudReflection();
}, [slug, storageKey]);
function updateAnswer(index: number, value: string) {
  const next = [...answers];
  next[index] = value;

  setAnswers(next);
  localStorage.setItem(storageKey, JSON.stringify(next));

  if (cloudLoaded) {
    saveUserData(storageKey, next).catch((error) => {
      console.error("Could not save cloud reflection:", error);
    });
  }
}

  return (
    <section className="mt-24 max-w-3xl border-t border-line pt-12">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-beige-deep">
        The Reflection Room
      </p>

      <h2 className="mt-5 font-serif text-4xl tracking-tight sm:text-5xl">
        Take a moment to look inward.
      </h2>

      <p className="mt-5 max-w-xl leading-relaxed text-ink-soft">
        Understanding begins with information. Change begins when you connect
        what you learn to your own experiences.
      </p>

      <div className="mt-12 space-y-10">
        {questions.map((question, index) => (
          <div key={question}>
            <label className="block font-serif text-xl">
              0{index + 1}. {question}
            </label>
            <textarea
              value={answers[index] ?? ""}
              onChange={(event) => updateAnswer(index, event.target.value)}
              placeholder="Write your thoughts here..."
              rows={4}
              className="mt-4 w-full resize-y border border-line bg-transparent p-4 text-sm leading-relaxed outline-none transition focus:border-ink"
            />
          </div>
        ))}
      </div>

      <p className="mt-8 text-xs text-muted">
        Your reflections are saved automatically and linked to your account when you are signed in.
      </p>
    </section>
  );
}
