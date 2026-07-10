"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useAppState } from "@/hooks/useAppState";
import WrongQuestionCard from "@/components/WrongQuestionCard";
import { Topic } from "@/types";

const topics: Topic[] = ["Grammar", "Vocabulary", "Reading", "Mathematics", "Logical Reasoning"];

export default function WrongQuestionsPage() {
  const { wrongQuestions, markMastered, loaded } = useAppState();
  const [filter, setFilter] = useState<Topic | "All">("All");
  const [showMastered, setShowMastered] = useState(true);

  const filtered = useMemo(() => {
    return wrongQuestions
      .filter((w) => (filter === "All" ? true : w.topic === filter))
      .filter((w) => (showMastered ? true : !w.mastered));
  }, [wrongQuestions, filter, showMastered]);

  const masteredCount = wrongQuestions.filter((w) => w.mastered).length;

  if (loaded && wrongQuestions.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <p className="text-5xl">📓</p>
        <h1 className="mt-4 font-display text-2xl font-extrabold text-ink-900">
          Your wrong-question notebook is empty
        </h1>
        <p className="mt-2 text-ink-500">
          Your wrong-question notebook is built automatically while you practise. Take a free
          trial test or a topic practice session to get started.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/free-test" className="btn-primary">
            Try a Free Test
          </Link>
          <Link href="/practice" className="btn-secondary">
            Topic Practice
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <span className="pill bg-sunset-100 text-sunset-700">Wrong-question notebook</span>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-ink-900">
        Mistakes are your fastest path to improvement
      </h1>
      <p className="mt-2 text-ink-500">
        Review these to turn weak spots into strengths. Mastered questions move into your
        achievement list below.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-4 rounded-3xl bg-white p-4 shadow-card">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter("All")}
            className={`pill ${filter === "All" ? "bg-brand-500 text-white" : "bg-ink-100 text-ink-600"}`}
          >
            All topics
          </button>
          {topics.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`pill ${filter === t ? "bg-brand-500 text-white" : "bg-ink-100 text-ink-600"}`}
            >
              {t}
            </button>
          ))}
        </div>
        <label className="ml-auto flex items-center gap-2 text-sm font-semibold text-ink-500">
          <input
            type="checkbox"
            checked={showMastered}
            onChange={(e) => setShowMastered(e.target.checked)}
            className="h-4 w-4 accent-brand-500"
          />
          Show mastered ({masteredCount})
        </label>
      </div>

      <div className="mt-6 grid gap-4">
        {filtered.map((record) => (
          <WrongQuestionCard key={record.questionId} record={record} onMarkMastered={markMastered} />
        ))}
        {filtered.length === 0 && (
          <p className="rounded-3xl bg-white p-6 text-center text-ink-400 shadow-card">
            No wrong questions match this filter — nice work!
          </p>
        )}
      </div>
    </div>
  );
}
