"use client";

import { Question } from "@/types";
import { useTestSession } from "@/hooks/useTestSession";
import QuestionCard from "./QuestionCard";
import ExplanationPanel from "./ExplanationPanel";
import ProgressBar from "./ProgressBar";

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function RooSetPracticeRunner({
  title,
  questions,
  onExit,
}: {
  title: string;
  questions: Question[];
  onExit: () => void;
}) {
  const session = useTestSession(questions);

  if (session.finished && session.result) {
    const r = session.result;
    return (
      <div className="card p-6 text-center sm:p-8">
        <p className="text-4xl">🎉</p>
        <h2 className="mt-2 font-display text-2xl font-extrabold text-ink-900">{title} complete</h2>
        <p className="mt-1 text-ink-500">Your plan adapts as your accuracy improves.</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-brand-50 p-4">
            <p className="font-display text-2xl font-extrabold text-brand-700">
              {r.score}/{r.total}
            </p>
            <p className="text-xs font-semibold text-ink-400">Score</p>
          </div>
          <div className="rounded-2xl bg-grape-50 p-4">
            <p className="font-display text-2xl font-extrabold text-grape-700">{r.accuracy}%</p>
            <p className="text-xs font-semibold text-ink-400">Accuracy</p>
          </div>
          <div className="rounded-2xl bg-gold-50 p-4">
            <p className="font-display text-2xl font-extrabold text-gold-700">
              {formatTime(r.timeSpentSeconds)}
            </p>
            <p className="text-xs font-semibold text-ink-400">Time spent</p>
          </div>
        </div>

        <button onClick={onExit} className="btn-primary mt-6">
          Back to CoachRoo
        </button>
      </div>
    );
  }

  if (!session.currentQuestion) return null;

  return (
    <div>
      <div className="flex items-center justify-between">
        <button onClick={onExit} className="text-sm font-bold text-brand-600">
          ← Exit practice
        </button>
        <span className="pill bg-grape-100 text-grape-700">{title}</span>
      </div>
      <div className="mt-3 flex items-center justify-between text-sm font-bold text-ink-500">
        <span>
          Question {session.index + 1} of {session.total}
        </span>
        <span>⏱ {formatTime(session.elapsed)}</span>
      </div>
      <div className="mt-2">
        <ProgressBar value={session.progressPct} color="grape" />
      </div>

      <div className="mt-5">
        <QuestionCard
          question={session.currentQuestion}
          selectedOptionId={session.selected}
          submitted={session.submitted}
          onSelect={session.selectOption}
        />
      </div>

      {session.submitted && session.selected && (
        <ExplanationPanel question={session.currentQuestion} selectedOptionId={session.selected} />
      )}

      <div className="mt-6 flex justify-end">
        {!session.submitted ? (
          <button
            onClick={session.submitAnswer}
            disabled={!session.selected}
            className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            Submit Answer
          </button>
        ) : (
          <button onClick={session.goNext} className="btn-primary">
            {session.isLastQuestion ? "See Results" : "Next Question"}
          </button>
        )}
      </div>
    </div>
  );
}
