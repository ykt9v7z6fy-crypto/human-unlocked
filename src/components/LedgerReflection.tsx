"use client";

import { useEffect, useState } from "react";

const questions = [
  {
    question: "What did I learn about money while growing up?",
    placeholder: "Think about the messages, habits and attitudes you observed...",
  },
  {
    question: "What beliefs do I currently have about wealth and success?",
    placeholder: "Write down the thoughts that come to mind...",
  },
  {
    question: "How do I usually make spending decisions?",
    placeholder: "Consider emotions, habits and everyday choices...",
  },
  {
    question: "What is my biggest challenge when it comes to managing money?",
    placeholder: "Be honest about the habits or situations you find difficult...",
  },
  {
    question: "What would financial freedom mean in my life?",
    placeholder: "Describe what financial freedom would look and feel like...",
  },
];

export function LedgerReflection() {
  const [answers, setAnswers] = useState<string[]>(
    Array(questions.length).fill("")
  );

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("hu-ledger-answers");

    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length === questions.length) {
          setAnswers(parsed);
        }
      } catch {
        localStorage.removeItem("hu-ledger-answers");
      }
    }
  }, []);

  function updateAnswer(index: number, value: string) {
    const updated = [...answers];
    updated[index] = value;
    setAnswers(updated);
    localStorage.setItem("hu-ledger-answers", JSON.stringify(updated));
    setSaved(true);
  }

  return (
    <div className="mt-8 space-y-8">
      {questions.map((item, index) => (
        <div key={index} className="space-y-3">
          <label
            htmlFor={`ledger-${index}`}
            className="block text-base font-medium leading-relaxed"
          >
            {String(index + 1).padStart(2, "0")}. {item.question}
          </label>

          <textarea
            id={`ledger-${index}`}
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