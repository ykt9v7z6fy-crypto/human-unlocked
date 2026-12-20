"use client";

import { useEffect, useState } from "react";

const questions = [
  {
    question: "What would my ideal life look like three years from now?",
    placeholder: "Describe an ordinary day in the life you want to create...",
  },
  {
    question: "What matters most to me in the next chapter of my life?",
    placeholder: "Think about your values and priorities...",
  },
  {
    question: "What goals would make the biggest difference in my life?",
    placeholder: "Write down the goals that genuinely matter to you...",
  },
  {
    question: "What might be holding me back from moving forward?",
    placeholder: "Consider fears, habits, assumptions or circumstances...",
  },
  {
    question: "What is one meaningful step I can take this week?",
    placeholder: "Choose one realistic action you can take...",
  },
];

export function HorizonReflection() {
  const [answers, setAnswers] = useState<string[]>(
    Array(questions.length).fill("")
  );

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("hu-horizon-answers");

    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length === questions.length) {
          setAnswers(parsed);
        }
      } catch {
        localStorage.removeItem("hu-horizon-answers");
      }
    }
  }, []);

  function updateAnswer(index: number, value: string) {
    const updated = [...answers];
    updated[index] = value;
    setAnswers(updated);
    localStorage.setItem("hu-horizon-answers", JSON.stringify(updated));
    setSaved(true);
  }

  return (
    <div className="mt-8 space-y-8">
      {questions.map((item, index) => (
        <div key={index} className="space-y-3">
          <label
            htmlFor={`horizon-${index}`}
            className="block text-base font-medium leading-relaxed"
          >
            {String(index + 1).padStart(2, "0")}. {item.question}
          </label>

          <textarea
            id={`horizon-${index}`}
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