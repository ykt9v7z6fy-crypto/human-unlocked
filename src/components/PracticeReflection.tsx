"use client";

import { useEffect, useState } from "react";

const questions = [
  {
    question: "What is the most important change I want to make in my life?",
    placeholder: "Describe the change you want to create...",
  },
  {
    question: "Which daily habits would support the person I want to become?",
    placeholder: "Think about small habits you can repeat consistently...",
  },
  {
    question: "What does a realistic morning or evening routine look like for me?",
    placeholder: "Create a routine that fits your actual life...",
  },
  {
    question: "How will I track my progress and stay accountable?",
    placeholder: "Consider weekly reviews, journaling or measurable milestones...",
  },
  {
    question: "What will I do when motivation disappears?",
    placeholder: "Create a plan for difficult days and setbacks...",
  },
];

export function PracticeReflection() {
  const [answers, setAnswers] = useState<string[]>(
    Array(questions.length).fill("")
  );

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("hu-practice-answers");

    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length === questions.length) {
          setAnswers(parsed);
        }
      } catch {
        localStorage.removeItem("hu-practice-answers");
      }
    }
  }, []);

  function updateAnswer(index: number, value: string) {
    const updated = [...answers];
    updated[index] = value;
    setAnswers(updated);
    localStorage.setItem("hu-practice-answers", JSON.stringify(updated));
    setSaved(true);
  }

  return (
    <div className="mt-8 space-y-8">
      {questions.map((item, index) => (
        <div key={index} className="space-y-3">
          <label
            htmlFor={`practice-${index}`}
            className="block text-base font-medium leading-relaxed"
          >
            {String(index + 1).padStart(2, "0")}. {item.question}
          </label>

          <textarea
            id={`practice-${index}`}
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