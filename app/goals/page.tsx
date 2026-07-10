"use client";

import { useAppState } from "@/hooks/useAppState";
import CheckInCard from "@/components/CheckInCard";
import GoalCard from "@/components/GoalCard";
import StatCard from "@/components/StatCard";

const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function motivationalMessage(streak: number) {
  if (streak >= 14) return "You are building serious consistency — this is what turns into real results.";
  if (streak >= 7) return "One small session today keeps your goal moving.";
  if (streak >= 1) return "Nice! You kept your streak alive.";
  return "Start today — consistent revision is stronger than last-minute cramming.";
}

export default function GoalsPage() {
  const { user, goals } = useAppState();
  const filledDays = Math.min(7, user.currentStreak);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <span className="pill bg-gold-100 text-gold-700">Goals & Check-in</span>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-ink-900">
        Build a daily study habit
      </h1>
      <p className="mt-2 max-w-2xl text-ink-500">
        {motivationalMessage(user.currentStreak)}
      </p>

      <div className="mt-6">
        <CheckInCard />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatCard icon="🔥" label="Current streak" value={`${user.currentStreak} days`} color="sunset" />
        <StatCard icon="⏱️" label="Total study time" value={`${user.totalStudyMinutes} min`} color="brand" />
        <StatCard icon="🏆" label="Longest streak" value={`${user.longestStreak} days`} color="gold" />
      </div>

      <div className="card mt-6 p-6">
        <h3 className="font-display text-lg font-extrabold text-ink-800">This week</h3>
        <p className="mt-1 text-sm text-ink-500">
          Consistency across the week matters more than any single big session.
        </p>
        <div className="mt-4 flex justify-between gap-2">
          {dayLabels.map((day, idx) => (
            <div key={day} className="flex flex-1 flex-col items-center gap-2">
              <div
                className={`grid h-10 w-10 place-items-center rounded-2xl text-sm font-bold ${
                  idx < filledDays ? "bg-brand-500 text-white" : "bg-ink-100 text-ink-400"
                }`}
              >
                {idx < filledDays ? "✓" : ""}
              </div>
              <span className="text-xs font-semibold text-ink-400">{day}</span>
            </div>
          ))}
        </div>
      </div>

      <h2 className="mt-10 font-display text-xl font-extrabold text-ink-800">Your Goals</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {goals.map((goal) => (
          <GoalCard key={goal.id} goal={goal} />
        ))}
      </div>
    </div>
  );
}
