"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useAppState } from "@/hooks/useAppState";
import { DAY_ORDER, getTodayDayOfWeek, studyGoalOptions } from "@/data/coachroo";
import { getPackageById } from "@/data/packages";
import { resolveRooSetQuestions } from "@/utils/roosets";
import { RooSetMode } from "@/types";
import DayAvailabilityCard from "./DayAvailabilityCard";
import WeeklyPlanCard from "./WeeklyPlanCard";
import WorkloadAdjuster from "./WorkloadAdjuster";
import RooSetCard from "./RooSetCard";
import RooSetPracticeRunner from "./RooSetPracticeRunner";
import RecommendationCard from "./RecommendationCard";

const rooSetModes: { mode: RooSetMode; label: string; icon: string }[] = [
  { mode: "recovery", label: "Recovery (weak topics)", icon: "🌱" },
  { mode: "challenge", label: "Challenge (strong topics)", icon: "🏆" },
  { mode: "mixed", label: "Mixed practice", icon: "🎲" },
];

export default function CoachRooPlanner() {
  const {
    user,
    weeklyPlan,
    rooSets,
    setDailyAvailability,
    setWorkloadMode,
    setStudyGoalType,
    generateWeeklyPlan,
    extendGoalDeadline,
    replaceMockWithMiniQuiz,
    generateRooSet,
  } = useAppState();

  const [toast, setToast] = useState<string | null>(null);
  const [selectedRooSetMode, setSelectedRooSetMode] = useState<RooSetMode>("recovery");
  const [practice, setPractice] = useState<{ title: string; questionIds: string[] } | null>(null);
  const prevWorkloadRef = useRef(user.workloadMode);

  useEffect(() => {
    if (prevWorkloadRef.current !== user.workloadMode) {
      prevWorkloadRef.current = user.workloadMode;
      if (weeklyPlan.length > 0) {
        generateWeeklyPlan();
        setToast(`Workload updated to ${user.workloadMode} — your plan has been refreshed.`);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.workloadMode]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const activePackage = getPackageById(user.activePackageId);
  const today = getTodayDayOfWeek();
  const todayPlan = weeklyPlan.find((d) => d.day === today);
  const latestRooSet = rooSets[rooSets.length - 1];

  const latestAccuracy = user.accuracyHistory[user.accuracyHistory.length - 1]?.accuracy ?? 0;
  const prevAccuracy = user.accuracyHistory[user.accuracyHistory.length - 2]?.accuracy ?? latestAccuracy;
  const improving = latestAccuracy > prevAccuracy;
  const longestDay = weeklyPlan
    .filter((d) => !d.isRestDay)
    .sort((a, b) => b.availableMinutes - a.availableMinutes)[0];

  if (practice) {
    const questions = resolveRooSetQuestions({
      id: "session",
      title: practice.title,
      estimatedMinutes: 0,
      questionIds: practice.questionIds,
      topicDistribution: [],
      difficultyDistribution: [],
      reason: "",
      mode: "mixed",
      generatedAt: "",
    });
    return (
      <div className="card p-6 sm:p-8">
        <RooSetPracticeRunner
          title={practice.title}
          questions={questions}
          onExit={() => setPractice(null)}
        />
      </div>
    );
  }

  const handleStartToday = () => {
    if (!todayPlan || todayPlan.isRestDay) return;
    const mode: RooSetMode =
      todayPlan.focus === "Full mock practice"
        ? "mixed"
        : user.weakestTopics.includes(todayPlan.targetTopic ?? user.weakestTopics[0])
          ? "recovery"
          : "challenge";
    const rooSet = generateRooSet(mode, todayPlan.availableMinutes, todayPlan.questionCount);
    setPractice({ title: `${today}'s Plan — ${todayPlan.focus}`, questionIds: rooSet.questionIds });
  };

  const handleGenerateRooSet = () => {
    const rooSet = generateRooSet(selectedRooSetMode, todayPlan?.availableMinutes ?? 20);
    setToast(`${rooSet.title} is ready below.`);
  };

  return (
    <div className="space-y-6">
      <div className="card p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="pill bg-brand-100 text-brand-700">🐨 CoachRoo setup</span>
            <h2 className="mt-2 font-display text-xl font-extrabold text-ink-800">
              Your Aussie study coach for smarter mock exam prep
            </h2>
          </div>
          <span className="pill bg-ink-100 text-ink-600">
            {activePackage?.emoji} {activePackage?.name}
          </span>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm font-bold text-ink-500">Study goal</label>
            <select
              value={user.studyGoalType}
              onChange={(e) => setStudyGoalType(e.target.value as typeof user.studyGoalType)}
              className="mt-2 w-full rounded-2xl border-2 border-ink-100 bg-white px-4 py-3 font-semibold text-ink-700 focus:border-brand-400 focus:outline-none"
            >
              {studyGoalOptions.map((g) => (
                <option key={g.value} value={g.value}>
                  {g.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-bold text-ink-500">Goal deadline</label>
            <div className="mt-2 flex items-center gap-3 rounded-2xl border-2 border-ink-100 bg-ink-50 px-4 py-3">
              <span className="font-display text-lg font-extrabold text-ink-800">
                {user.goalDeadlineDays} days
              </span>
              <span className="text-sm text-ink-400">remaining</span>
            </div>
          </div>
        </div>

        <p className="mt-6 text-sm font-bold text-ink-500">
          Set your available study time for each day this week
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {DAY_ORDER.map((day) => (
            <DayAvailabilityCard
              key={day}
              day={day}
              minutes={user.dailyAvailability[day]}
              onChange={(minutes) => setDailyAvailability(day, minutes)}
            />
          ))}
        </div>

        <button onClick={() => generateWeeklyPlan()} className="btn-primary mt-6 w-full text-base">
          Generate My Weekly Plan
        </button>
      </div>

      <WorkloadAdjuster
        mode={user.workloadMode}
        onChange={setWorkloadMode}
        onReduceWorkload={() => setWorkloadMode("Light")}
        onExtendDeadline={() => {
          extendGoalDeadline(7);
          setToast("Goal deadline extended by 7 days — no pressure, keep steady progress.");
        }}
        onFocusWeakOnly={() => {
          generateWeeklyPlan({ focusWeakTopicsOnly: true });
          setToast("This week's plan now focuses only on your weak topics.");
        }}
        onReplaceMockWithQuiz={() => {
          replaceMockWithMiniQuiz();
          setToast("Swapped your full mock test for a shorter mini quiz.");
        }}
      />

      {toast && (
        <p className="animate-pop-in rounded-2xl bg-brand-50 p-3 text-center text-sm font-semibold text-brand-700">
          {toast}
        </p>
      )}

      {weeklyPlan.length > 0 && (
        <div className="card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-xl font-extrabold text-ink-800">Your Weekly Plan</h3>
            {todayPlan && !todayPlan.isRestDay && (
              <button onClick={handleStartToday} className="btn-primary text-sm">
                Start Today&apos;s Plan
              </button>
            )}
          </div>

          <div className="mt-4 space-y-2">
            <RecommendationCard text="This plan fits your available time this week." />
            <RecommendationCard
              color={improving ? "brand" : "gold"}
              text={
                improving
                  ? `Your ${user.weakestTopics[0] ?? "weak topic"} accuracy is improving, so this week we are reducing basic revision and adding more mixed practice.`
                  : "Keep going — consistent practice is the fastest way to raise your accuracy."
              }
            />
            {longestDay && (
              <RecommendationCard
                color="gold"
                text={`Your ${longestDay.day} session is ideal for a longer mock test.`}
              />
            )}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {weeklyPlan.map((plan) => (
              <WeeklyPlanCard key={plan.day} plan={plan} isToday={plan.day === today} />
            ))}
          </div>
        </div>
      )}

      <div className="card p-6 sm:p-8">
        <h3 className="font-display text-xl font-extrabold text-ink-800">🧩 RooSets — Personalised Practice</h3>
        <p className="mt-1 text-sm text-ink-500">
          Built from your recent mistakes and strengths — not random questions.
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {rooSetModes.map((m) => (
            <button
              key={m.mode}
              onClick={() => setSelectedRooSetMode(m.mode)}
              className={`rounded-2xl border-2 p-3 text-left text-sm font-bold transition ${
                selectedRooSetMode === m.mode
                  ? "border-brand-400 bg-brand-50 text-brand-700"
                  : "border-ink-100 text-ink-600 hover:border-brand-200"
              }`}
            >
              {m.icon} {m.label}
            </button>
          ))}
        </div>
        <button onClick={handleGenerateRooSet} className="btn-primary mt-4 w-full text-base">
          Generate RooSet
        </button>

        {latestRooSet && (
          <div className="mt-5">
            <RooSetCard
              rooSet={latestRooSet}
              onStart={() =>
                setPractice({ title: latestRooSet.title, questionIds: latestRooSet.questionIds })
              }
            />
          </div>
        )}
      </div>

      <p className="text-center text-sm text-ink-400">
        Prefer a specific subject instead?{" "}
        <Link href="/practice" className="font-bold text-brand-600">
          Go to topic-based Practice →
        </Link>
      </p>
    </div>
  );
}
