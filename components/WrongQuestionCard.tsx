"use client";

import { useState } from "react";
import { WrongQuestionRecord } from "@/types";
import { questions } from "@/data/questions";
import { useAppState } from "@/hooks/useAppState";
import QuestionCard from "./QuestionCard";
import ExplanationPanel from "./ExplanationPanel";

export default function WrongQuestionCard({
  record,
  onMarkMastered,
}: {
  record: WrongQuestionRecord;
  onMarkMastered: (id: string) => void;
}) {
  const { recordAnswer } = useAppState();
  const [showExplanation, setShowExplanation] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const [retrySelected, setRetrySelected] = useState<string | null>(null);
  const [retrySubmitted, setRetrySubmitted] = useState(false);
  const [retryCorrect, setRetryCorrect] = useState(false);

  const fullQuestion = questions.find((q) => q.id === record.questionId);
  const userOption = fullQuestion?.options.find((o) => o.id === record.userAnswerId);
  const correctOption = fullQuestion?.options.find((o) => o.id === record.correctAnswerId);

  const startRetry = () => {
    setRetrying(true);
    setRetrySelected(null);
    setRetrySubmitted(false);
  };

  const submitRetry = () => {
    if (!retrySelected || !fullQuestion) return;
    setRetrySubmitted(true);
    const isCorrect = recordAnswer(fullQuestion, retrySelected);
    setRetryCorrect(isCorrect);
  };

  return (
    <div
      className={`card p-5 transition ${record.mastered ? "border-2 border-brand-200 bg-brand-50/40" : ""}`}
    >
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="pill bg-grape-100 text-grape-700">{record.topic}</span>
        <span className="pill bg-ink-100 text-ink-600">{record.difficulty}</span>
        {record.mastered ? (
          <span className="pill bg-brand-500 text-white">✅ Mastered</span>
        ) : (
          <span className="pill bg-sunset-100 text-sunset-700">
            Missed {record.timesWrong}x
          </span>
        )}
      </div>

      <p className="mt-3 font-semibold text-ink-800">{record.question}</p>

      <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
        <p className="rounded-2xl bg-sunset-50 p-3 text-sunset-700">
          Your answer: <span className="font-bold">{record.userAnswerId}</span>
          {userOption ? ` — ${userOption.text}` : ""}
        </p>
        <p className="rounded-2xl bg-brand-50 p-3 text-brand-700">
          Correct answer: <span className="font-bold">{record.correctAnswerId}</span>
          {correctOption ? ` — ${correctOption.text}` : ""}
        </p>
      </div>

      <button
        onClick={() => setShowExplanation((s) => !s)}
        className="mt-3 text-sm font-bold text-grape-600 underline decoration-dotted underline-offset-4"
      >
        {showExplanation ? "Hide learning tip" : "Re-read learning tip"}
      </button>
      {showExplanation && (
        <p className="mt-2 rounded-2xl bg-gold-50 p-3 text-sm text-ink-600">
          💡 {record.learningTip}
        </p>
      )}

      {retrying && fullQuestion && (
        <div className="animate-pop-in mt-4">
          <QuestionCard
            question={fullQuestion}
            selectedOptionId={retrySelected}
            submitted={retrySubmitted}
            onSelect={setRetrySelected}
          />
          {retrySubmitted && retrySelected && (
            <ExplanationPanel question={fullQuestion} selectedOptionId={retrySelected} />
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            {!retrySubmitted ? (
              <button
                onClick={submitRetry}
                disabled={!retrySelected}
                className="btn-primary !px-4 !py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                Submit Answer
              </button>
            ) : (
              <>
                {retryCorrect && !record.mastered && (
                  <p className="rounded-2xl bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
                    Great — you got it this time! Mark it mastered when you&apos;re confident.
                  </p>
                )}
                <button onClick={() => setRetrying(false)} className="btn-secondary !px-4 !py-2 text-sm">
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={startRetry} className="btn-secondary !px-4 !py-2 text-sm">
          Practice Again
        </button>
        {!record.mastered && (
          <button
            onClick={() => onMarkMastered(record.questionId)}
            className="btn-primary !px-4 !py-2 text-sm"
          >
            Mark as Mastered
          </button>
        )}
      </div>
    </div>
  );
}
