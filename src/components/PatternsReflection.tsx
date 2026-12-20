"use client";

import { useEffect, useState } from "react";

const questions = [
  {
    question: "What situations tend to trigger strong emotional reactions in me?",
    placeholder: "Describe situations that affect you emotionally...",
  },
  {
    question: "What do I usually do when I feel stressed or overwhelmed?",
    placeholder: "Think about your automatic reactions...",
  },
  {
    question: "Which habits do I repeat even when they don't help me?",
    placeholder: "Notice patterns you would like to change...",
  },
  {
    question: "What thoughts tend to hold me back?",
    placeholder: "Write down recurring thoughts or beliefs...",
  },
  {
    question: "What could I do differently the next time this pattern appears?",
    placeholder: "Identify one small alternative response...",
  },
];

export function PatternsReflection() {
  const [answers, setAnswers] = useState<string[]>(
    Array(questions.length).fill("")
  );

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("hu-patterns-answers");

    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length === questions.length) {
          setAnswers(parsed);
        }
      } catch {
        localStorage.removeItem("hu-patterns-answers");
      }
    }
  }, []);

  function updateAnswer(index: number, value: string) {
    const updated = [...answers];
    updated[index] = value;
    setAnswers(updated);
    localStorage.setItem("hu-patterns-answers", JSON.stringify(updated));
    setSaved(true);
  }

  return (
    <div className="mt-8 space-y-8">
      {questions.map((item, index) => (
        <div key={index} className="space-y-3">
          <label
            htmlFor={`patterns-${index}`}
            className="block text-base font-medium leading-relaxed"
          >
            {String(index + 1).padStart(2, "0")}. {item.question}
          </label>

          <textarea
            id={`patterns-${index}`}
            value={answers[index]}
            onChange={(event) => updateAnswer(index, event.target.value)}
            placeholder={item.placeholder}
            className="min-h-36 w-full border border-line bg-white p-4 text-base leading-relaxed outline-none transition focus:border-ink"
          />
        </div>
      ))}

      <p className="text-sm text-muted">
        {saved || answers.some((answer) => answer.length > 0)
          ? "Your reflections are saved in this browser."
          : "Your reflections will be saved in this browser as you write."}
      </p>
    </div>
  );
}