"use client";

import { Question } from "@/types";

const difficultyColor: Record<string, string> = {
  Easy: "bg-brand-100 text-brand-700",
  Medium: "bg-gold-100 text-gold-700",
  Hard: "bg-sunset-100 text-sunset-700",
};

interface QuestionCardProps {
  question: Question;
  selectedOptionId: string | null;
  submitted: boolean;
  onSelect: (optionId: string) => void;
}

export default function QuestionCard({
  question,
  selectedOptionId,
  submitted,
  onSelect,
}: QuestionCardProps) {
  const correctId = question.options.find((o) => o.isCorrect)?.id;

  return (
    <div className="card p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-2">
        <span className="pill bg-grape-100 text-grape-700">📚 {question.topic}</span>
        <span className={`pill ${difficultyColor[question.difficulty]}`}>
          {question.difficulty}
        </span>
        <span className="pill bg-ink-100 text-ink-600">⏱ {question.estimatedTime}</span>
      </div>

      <h2 className="mt-4 font-display text-xl font-bold leading-snug text-ink-800 sm:text-2xl">
        {question.question}
      </h2>

      <div className="mt-6 grid gap-3">
        {question.options.map((option) => {
          const isSelected = selectedOptionId === option.id;
          const isCorrectOption = option.id === correctId;

          let stateClasses =
            "border-ink-100 hover:border-brand-300 hover:bg-brand-50/50";
          if (submitted) {
            if (isCorrectOption) {
              stateClasses = "border-brand-400 bg-brand-50 ring-2 ring-brand-300";
            } else if (isSelected && !isCorrectOption) {
              stateClasses = "border-sunset-400 bg-sunset-50 ring-2 ring-sunset-300";
            } else {
              stateClasses = "border-ink-100 opacity-60";
            }
          } else if (isSelected) {
            stateClasses = "border-brand-400 bg-brand-50 ring-2 ring-brand-200";
          }

          return (
            <button
              key={option.id}
              type="button"
              disabled={submitted}
              onClick={() => onSelect(option.id)}
              className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left text-sm font-semibold text-ink-700 transition ${stateClasses} disabled:cursor-default`}
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-ink-100 text-xs font-extrabold text-ink-600">
                {option.id}
              </span>
              <span className="flex-1">{option.text}</span>
              {submitted && isCorrectOption && <span className="text-lg">✅</span>}
              {submitted && isSelected && !isCorrectOption && (
                <span className="text-lg">💭</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
