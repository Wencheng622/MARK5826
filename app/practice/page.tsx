"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Topic } from "@/types";
import { getQuestionsByTopic } from "@/data/questions";
import TopicCard from "@/components/TopicCard";
import QuestionCard from "@/components/QuestionCard";
import ExplanationPanel from "@/components/ExplanationPanel";
import ProgressBar from "@/components/ProgressBar";
import { useTestSession } from "@/hooks/useTestSession";
import { useAppState } from "@/hooks/useAppState";

const topics: Topic[] = ["Grammar", "Vocabulary", "Reading", "Mathematics", "Logical Reasoning"];

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function PracticePage() {
  const [activeTopic, setActiveTopic] = useState<Topic | null>(null);
  const { wrongQuestions } = useAppState();

  const questions = useMemo(
    () => (activeTopic ? getQuestionsByTopic(activeTopic).slice(0, 6) : []),
    [activeTopic]
  );
  const session = useTestSession(questions);

  if (!activeTopic) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <span className="pill bg-grape-100 text-grape-700">Topic-based practice</span>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-ink-900">
          Choose a topic to sharpen
        </h1>
        <p className="mt-2 max-w-2xl text-ink-500">
          Personalised, focused practice reusing the same interactive question flow, explanation
          panels, and wrong-question tracking as your mock tests.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => {
            const topicQuestions = getQuestionsByTopic(topic);
            const wrongInTopic = wrongQuestions.filter((w) => w.topic === topic);
            const masteredInTopic = wrongInTopic.filter((w) => w.mastered).length;
            const accuracy = wrongInTopic.length
              ? Math.round((masteredInTopic / wrongInTopic.length) * 100)
              : null;
            return (
              <TopicCard
                key={topic}
                topic={topic}
                questionCount={topicQuestions.length}
                accuracy={accuracy}
                onStart={() => setActiveTopic(topic)}
              />
            );
          })}
        </div>
      </div>
    );
  }

  if (session.finished && session.result) {
    const r = session.result;
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="card p-6 text-center sm:p-8">
          <p className="text-4xl">✨</p>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-ink-900">
            {activeTopic} practice complete
          </h1>
          <p className="mt-1 text-ink-500">You are building consistency, one topic at a time.</p>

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

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button onClick={() => setActiveTopic(null)} className="btn-secondary">
              Choose Another Topic
            </button>
            <Link href="/wrong-questions" className="btn-secondary">
              Review Wrong Questions
            </Link>
            <Link href="/dashboard" className="btn-primary">
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!session.currentQuestion) return null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <button
        onClick={() => setActiveTopic(null)}
        className="text-sm font-bold text-brand-600"
      >
        ← Choose another topic
      </button>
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
