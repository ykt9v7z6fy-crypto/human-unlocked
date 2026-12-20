"use client";

import { useEffect, useState } from "react";

const questions = [
  {
    question: "Who am I when nobody expects anything from me?",
    placeholder: "Take a moment to reflect and write your thoughts...",
  },
  {
    question: "What do I value most in life?",
    placeholder: "What matters most to you, and why?",
  },
  {
    question: "Which beliefs about myself might be holding me back?",
    placeholder: "What do you believe about yourself that may not be true?",
  },
  {
    question:
      "Am I making decisions based on my values or other people's expectations?",
    placeholder: "Think about a recent decision. What influenced it?",
  },
  {
    question: "What would I like to understand about myself better?",
    placeholder: "What would you like to explore or change?",
  },
];

export function BlueprintReflection() {
  const [answers, setAnswers] = useState<string[]>(
    Array(questions.length).fill("")
  );

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("hu-mirror-answers");

    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length === questions.length) {
          setAnswers(parsed);
        }
      } catch {
        localStorage.removeItem("hu-mirror-answers");
      }
    }
  }, []);

  function updateAnswer(index: number, value: string) {
    const updated = [...answers];
    updated[index] = value;
    setAnswers(updated);
    localStorage.setItem("hu-mirror-answers", JSON.stringify(updated));
    setSaved(true);
  }

  return (
    <div className="mt-8 space-y-8">
      {questions.map((item, index) => (
        <div key={index} className="space-y-3">
          <label
            htmlFor={`mirror-${index}`}
            className="block text-base font-medium leading-relaxed"
          >
            {String(index + 1).padStart(2, "0")}. {item.question}
          </label>

          <textarea
            id={`mirror-${index}`}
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
