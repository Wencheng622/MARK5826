"use client";

import Link from "next/link";
import { useAppState } from "@/hooks/useAppState";
import { getPackageById } from "@/data/packages";
import { getTodayDayOfWeek } from "@/data/coachroo";
import StatCard from "@/components/StatCard";
import ProgressBar from "@/components/ProgressBar";
import RooPath from "@/components/RooPath";
import RecommendationCard from "@/components/RecommendationCard";
import TopicStrengthCard from "@/components/TopicStrengthCard";

export default function DashboardPage() {
  const { user, wrongQuestions, coupons, journey, weeklyPlan } = useAppState();
  const activePackage = getPackageById(user.activePackageId);
  const unmasteredCount = wrongQuestions.filter((w) => !w.mastered).length;
  const masteredCount = wrongQuestions.filter((w) => w.mastered).length;
  const unlockedCoupons = coupons.filter((c) => c.unlocked);
  const nextCoupon = coupons.find((c) => !c.unlocked);

  const today = getTodayDayOfWeek();
  const todayPlan = weeklyPlan.find((d) => d.day === today);

  const history = user.accuracyHistory;
  const latestAccuracy = history[history.length - 1]?.accuracy ?? 0;
  const previousAccuracy = history[history.length - 2]?.accuracy ?? latestAccuracy;
  const accuracyDelta = latestAccuracy - previousAccuracy;

  const recommendations: string[] = [];
  if (todayPlan && !todayPlan.isRestDay && todayPlan.availableMinutes <= 30) {
    recommendations.push(
      `CoachRoo has kept today light because you only have ${todayPlan.availableMinutes} minutes available.`
    );
  }
  if (user.weakestTopics[0]) {
    recommendations.push(
      `Your weakest topic this week is ${user.weakestTopics[0]}. Start a 10-minute ${user.weakestTopics[0]} Recovery RooSet.`
    );
  }
  if (user.strongestTopics[0]) {
    recommendations.push(
      `${user.strongestTopics[0]} is one of your strongest areas, so your next RooSet includes harder challenge questions.`
    );
  }
  if (accuracyDelta > 0) {
    recommendations.push(
      `You improved your accuracy by ${accuracyDelta}% this week, so your basic revision load has been reduced.`
    );
  }
  if (nextCoupon) {
    const daysLeft = Math.max(0, nextCoupon.streakRequired - user.currentStreak);
    if (daysLeft > 0 && daysLeft <= 5) {
      recommendations.push(
        `You are close to earning a ${nextCoupon.discount} coupon. Check in for ${daysLeft} more day${
          daysLeft === 1 ? "" : "s"
        }.`
      );
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="pill bg-brand-100 text-brand-700">Student Dashboard</span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-ink-900">
            Welcome back, {user.name} 👋
          </h1>
          <p className="mt-1 text-ink-500">
            {user.role} · {user.location}
          </p>
        </div>
        <Link href={activePackage ? `/packages/${activePackage.id}` : "/packages"} className="btn-secondary">
          {activePackage?.emoji} {activePackage?.name}
        </Link>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon="📈" label="Overall progress" value={`${user.overallProgress}%`} color="brand" />
        <StatCard icon="🔥" label="Study streak" value={`${user.currentStreak} days`} color="sunset" />
        <StatCard icon="⭐" label="Points earned" value={user.points} color="grape" />
        <StatCard icon="🎟️" label="Coupons earned" value={unlockedCoupons.length} color="gold" />
      </div>

      <div className="card mt-6 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="pill bg-brand-100 text-brand-700">🐨 CoachRoo</span>
            <h3 className="mt-2 font-display text-lg font-extrabold text-ink-800">
              Today&apos;s task — {today}
            </h3>
          </div>
          <span className="pill bg-ink-100 text-ink-600">Workload: {user.workloadMode}</span>
        </div>

        {todayPlan ? (
          todayPlan.isRestDay ? (
            <p className="mt-4 text-sm text-ink-500">
              😴 Rest day — no session scheduled today. Recovery matters too.
            </p>
          ) : (
            <div className="mt-4">
              <p className="font-bold text-brand-700">{todayPlan.focus}</p>
              <p className="mt-1 text-sm text-ink-600">{todayPlan.activity}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <span className="pill bg-gold-100 text-gold-700">{todayPlan.difficulty}</span>
                <span className="pill bg-ink-100 text-ink-600">{todayPlan.questionCount} questions</span>
                <span className="pill bg-ink-100 text-ink-600">⏱ {todayPlan.availableMinutes} min</span>
              </div>
            </div>
          )
        ) : (
          <p className="mt-4 text-sm text-ink-500">
            You haven&apos;t generated a weekly plan yet. Set up CoachRoo to get a personalised plan
            built around your available time.
          </p>
        )}

        {weeklyPlan.length > 0 && (
          <div className="mt-4">
            <div className="mb-1 flex justify-between text-xs font-bold text-ink-500">
              <span>Weekly study goal</span>
              <span>
                {weeklyPlan.reduce((sum, d) => sum + d.availableMinutes, 0)} min planned this week
              </span>
            </div>
            <ProgressBar
              value={weeklyPlan.reduce((sum, d) => sum + d.availableMinutes, 0)}
              max={300}
              color="brand"
            />
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/coachroo" className="btn-secondary text-sm">
            Open Weekly Plan
          </Link>
          <Link href="/coachroo" className="btn-primary text-sm">
            Generate RooSet
          </Link>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RooPath milestones={journey} />
        </div>

        <div className="card p-6">
          <h3 className="font-display text-lg font-extrabold text-ink-800">Recommended Next Steps</h3>
          <div className="mt-4 space-y-3">
            {recommendations.map((rec, i) => (
              <RecommendationCard key={i} text={rec} />
            ))}
          </div>
          <Link href="/practice" className="btn-primary mt-4 w-full text-sm">
            Start Recommended Practice
          </Link>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-extrabold text-ink-800">Accuracy Trend</h3>
            <span className={`pill ${accuracyDelta >= 0 ? "bg-brand-100 text-brand-700" : "bg-sunset-100 text-sunset-700"}`}>
              {accuracyDelta >= 0 ? "▲" : "▼"} {Math.abs(accuracyDelta)}% vs last week
            </span>
          </div>
          <div className="mt-6 flex h-40 items-end gap-3">
            {history.map((point) => (
              <div key={point.week} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex h-32 w-full items-end rounded-xl bg-ink-50">
                  <div
                    className="w-full rounded-xl bg-brand-500 transition-all"
                    style={{ height: `${point.accuracy}%` }}
                  />
                </div>
                <span className="text-xs font-bold text-ink-400">{point.week}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="font-display text-lg font-extrabold text-ink-800">Topic Strength</h3>
          <div className="mt-4 space-y-2">
            {user.weakestTopics.map((topic) => (
              <TopicStrengthCard
                key={`weak-${topic}`}
                topic={topic}
                accuracy={user.topicAccuracy[topic] ?? 0}
                type="weak"
              />
            ))}
            {user.strongestTopics.map((topic) => (
              <TopicStrengthCard
                key={`strong-${topic}`}
                topic={topic}
                accuracy={user.topicAccuracy[topic] ?? 0}
                type="strong"
              />
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-2xl bg-ink-50 p-3">
              <p className="font-display text-xl font-extrabold text-ink-800">{unmasteredCount}</p>
              <p className="text-xs text-ink-400">Wrong questions</p>
            </div>
            <div className="rounded-2xl bg-brand-50 p-3">
              <p className="font-display text-xl font-extrabold text-brand-700">{masteredCount}</p>
              <p className="text-xs text-ink-400">Mastered</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card mt-6 p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-extrabold text-ink-800">
            {activePackage?.name} progress
          </h3>
          <span className="pill bg-ink-100 text-ink-600">{user.testsCompleted} tests completed</span>
        </div>
        <div className="mt-4">
          <ProgressBar value={user.overallProgress} showLabel />
        </div>
      </div>
    </div>
  );
}
