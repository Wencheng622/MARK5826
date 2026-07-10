"use client";

import { Question } from "@/types";

interface ExplanationPanelProps {
  question: Question;
  selectedOptionId: string;
}

export default function ExplanationPanel({ question, selectedOptionId }: ExplanationPanelProps) {
  const correctOption = question.options.find((o) => o.isCorrect)!;
  const selectedOption = question.options.find((o) => o.id === selectedOptionId)!;
  const wasCorrect = selectedOption.id === correctOption.id;
  const wrongOptions = question.options.filter((o) => !o.isCorrect);

  return (
    <div className="card animate-pop-in mt-5 overflow-hidden border-2 border-brand-100 p-6 sm:p-7">
      <div className="flex items-center gap-3">
        <span className="text-3xl">{wasCorrect ? "🎉" : "💡"}</span>
        <div>
          <p className="font-display text-lg font-extrabold text-ink-800">
            {wasCorrect ? "Nice work — that's correct!" : "Good try — let's look closer."}
          </p>
          <p className="text-sm text-ink-500">
            {wasCorrect
              ? "You are building the right skill — keep going!"
              : "Mistakes are your fastest path to improvement."}
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <section className="rounded-3xl bg-brand-50 p-4">
          <p className="pill mb-2 bg-brand-500 text-white">✅ Correct Answer</p>
          <p className="text-sm font-bold text-ink-800">
            {correctOption.id}. {correctOption.text}
          </p>
          <p className="mt-2 text-sm text-ink-600">
            <span className="font-bold text-brand-700">Why this is correct: </span>
            {correctOption.explanation}
          </p>
        </section>

        <section className="rounded-3xl bg-gold-50 p-4">
          <p className="pill mb-2 bg-gold-500 text-white">💡 Learning Tip</p>
          <p className="text-sm text-ink-600">{question.learningTip}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="pill bg-white text-ink-500">Topic: {question.topic}</span>
            <span className="pill bg-white text-ink-500">Difficulty: {question.difficulty}</span>
          </div>
        </section>
      </div>

      {!wasCorrect && (
        <section className="mt-4 rounded-3xl bg-sunset-50 p-4">
          <p className="pill mb-2 bg-sunset-500 text-white">🤔 Your Misconception</p>
          <p className="text-sm text-ink-600">
            <span className="font-bold text-sunset-700">
              {selectedOption.id}. {selectedOption.text} —{" "}
            </span>
            {selectedOption.explanation}
          </p>
        </section>
      )}

      <section className="mt-4 rounded-3xl border border-ink-100 p-4">
        <p className="pill mb-3 bg-ink-100 text-ink-600">Why the other options are not right</p>
        <div className="grid gap-2">
          {wrongOptions
            .filter((o) => o.id !== selectedOption.id || wasCorrect)
            .map((o) => (
              <div key={o.id} className="rounded-2xl bg-ink-50 p-3 text-sm">
                <span className="font-bold text-ink-700">
                  {o.id}. {o.text}
                </span>
                <p className="mt-1 text-ink-500">{o.explanation}</p>
              </div>
            ))}
        </div>
      </section>
    </div>
  );
}
