"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { packages, getPackageById } from "@/data/packages";
import { getQuestionsByPackage } from "@/data/questions";
import QuestionCard from "@/components/QuestionCard";
import ExplanationPanel from "@/components/ExplanationPanel";
import ProgressBar from "@/components/ProgressBar";
import { useTestSession } from "@/hooks/useTestSession";

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function FreeTestClient() {
  const searchParams = useSearchParams();
  const packageIdParam = searchParams.get("package");
  const [selectedPackageId, setSelectedPackageId] = useState(packageIdParam ?? packages[0].id);
  const [started, setStarted] = useState(false);

  const pkg = getPackageById(selectedPackageId) ?? packages[0];
  const questions = getQuestionsByPackage(pkg.id).slice(0, 8);

  const session = useTestSession(questions);

  if (!started) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <span className="pill bg-brand-100 text-brand-700">Free Trial Test</span>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-ink-900">
          See the full experience before you unlock
        </h1>
        <p className="mt-2 text-ink-500">
          This free trial gives you a preview of the full package experience — real questions,
          real explanations, no card required.
        </p>

        <div className="card mt-8 p-6 sm:p-8">
          <label className="text-sm font-bold text-ink-500">Choose a package to trial</label>
          <select
            value={selectedPackageId}
            onChange={(e) => setSelectedPackageId(e.target.value)}
            className="mt-2 w-full rounded-2xl border-2 border-ink-100 bg-white px-4 py-3 font-semibold text-ink-700 focus:border-brand-400 focus:outline-none"
          >
            {packages.map((p) => (
              <option key={p.id} value={p.id}>
                {p.emoji} {p.name}
              </option>
            ))}
          </select>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-ink-50 p-4 text-center">
              <p className="font-display text-2xl font-extrabold text-ink-800">{questions.length}</p>
              <p className="text-xs font-semibold text-ink-400">Trial questions</p>
            </div>
            <div className="rounded-2xl bg-ink-50 p-4 text-center">
              <p className="font-display text-2xl font-extrabold text-ink-800">{pkg.difficulty}</p>
              <p className="text-xs font-semibold text-ink-400">Difficulty</p>
            </div>
            <div className="rounded-2xl bg-ink-50 p-4 text-center">
              <p className="font-display text-2xl font-extrabold text-ink-800">~10 min</p>
              <p className="text-xs font-semibold text-ink-400">Estimated time</p>
            </div>
          </div>

          <button onClick={() => setStarted(true)} className="btn-primary mt-6 w-full text-base">
            Start Free Trial Test
          </button>
        </div>
      </div>
    );
  }

  if (session.finished && session.result) {
    const r = session.result;
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="card p-6 text-center sm:p-8">
          <p className="text-4xl">🎉</p>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-ink-900">
            You are building strong exam habits.
          </h1>
          <p className="mt-1 text-ink-500">
            This free trial gives you a preview of the full package experience.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-4">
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
            <div className="rounded-2xl bg-sunset-50 p-4">
              <p className="font-display text-2xl font-extrabold text-sunset-700">{r.wrongCount}</p>
              <p className="text-xs font-semibold text-ink-400">Wrong answers</p>
            </div>
          </div>

          <div className="mt-6 rounded-3xl bg-ink-50 p-5 text-left">
            <p className="font-bold text-ink-800">Your next best step</p>
            <p className="mt-1 text-sm text-ink-500">
              {r.weakestTopic
                ? `Your next best step is to review ${r.weakestTopic} before the next mock test.`
                : "Great consistency across every topic — keep the momentum going with a full mock test."}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/wrong-questions" className="btn-secondary">
              Review Wrong Questions
            </Link>
            <Link href="/practice" className="btn-secondary">
              Continue Practicing
            </Link>
            <Link href={`/packages/${pkg.id}`} className="btn-primary">
              Unlock Full Package
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!session.currentQuestion) return null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="flex items-center justify-between text-sm font-bold text-ink-500">
        <span>
          Question {session.index + 1} of {session.total}
        </span>
        <span>⏱ {formatTime(session.elapsed)}</span>
      </div>
      <div className="mt-2">
        <ProgressBar value={session.progressPct} />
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
