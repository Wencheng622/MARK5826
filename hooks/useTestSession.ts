"use client";

import { useEffect, useMemo, useState } from "react";
import { Question, Topic } from "@/types";
import { useAppState } from "./useAppState";

export interface TestSessionResult {
  score: number;
  total: number;
  accuracy: number;
  timeSpentSeconds: number;
  wrongCount: number;
  weakestTopic: Topic | null;
}

function mostFrequentTopic(topics: Topic[]): Topic | null {
  if (topics.length === 0) return null;
  const counts = new Map<Topic, number>();
  topics.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1));
  let best: Topic = topics[0];
  let bestCount = 0;
  counts.forEach((count, topic) => {
    if (count > bestCount) {
      best = topic;
      bestCount = count;
    }
  });
  return best;
}

export function useTestSession(questions: Question[]) {
  const { recordAnswer, recordTestCompletion, addStudyMinutes } = useAppState();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongTopics, setWrongTopics] = useState<Topic[]>([]);
  const [startTime] = useState(() => Date.now());
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);
  const [result, setResult] = useState<TestSessionResult | null>(null);

  useEffect(() => {
    if (finished || questions.length === 0) return;
    const timer = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, [finished, startTime, questions.length]);

  const currentQuestion = questions[index] ?? null;
  const isLastQuestion = index >= questions.length - 1;

  const selectOption = (optionId: string) => {
    if (submitted) return;
    setSelected(optionId);
  };

  const submitAnswer = () => {
    if (!selected || submitted || !currentQuestion) return;
    setSubmitted(true);
    const isCorrect = recordAnswer(currentQuestion, selected);
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
    } else {
      setWrongTopics((t) => [...t, currentQuestion.topic]);
    }
  };

  const goNext = () => {
    if (!currentQuestion) return;
    if (isLastQuestion) {
      const timeSpentSeconds = Math.max(1, elapsed);
      const finalScore = correctCount;
      recordTestCompletion({
        packageId: currentQuestion.packageId,
        score: finalScore,
        totalQuestions: questions.length,
        timeSpentSeconds,
        wrongTopics,
      });
      addStudyMinutes(Math.max(1, Math.round(timeSpentSeconds / 60)));
      setResult({
        score: finalScore,
        total: questions.length,
        accuracy: Math.round((finalScore / questions.length) * 100),
        timeSpentSeconds,
        wrongCount: questions.length - finalScore,
        weakestTopic: mostFrequentTopic(wrongTopics),
      });
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setSubmitted(false);
  };

  const progressPct = useMemo(
    () => (questions.length ? ((index + (submitted ? 1 : 0)) / questions.length) * 100 : 0),
    [index, submitted, questions.length]
  );

  return {
    currentQuestion,
    index,
    total: questions.length,
    selected,
    submitted,
    elapsed,
    finished,
    result,
    isLastQuestion,
    progressPct,
    selectOption,
    submitAnswer,
    goNext,
  };
}
