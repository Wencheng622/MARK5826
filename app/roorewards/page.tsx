"use client";

import { useAppState } from "@/hooks/useAppState";
import StatCard from "@/components/StatCard";
import CouponCard from "@/components/CouponCard";
import RewardCard from "@/components/RewardCard";
import ProgressBar from "@/components/ProgressBar";

const earnMethods = [
  { icon: "✅", title: "Daily check-in", description: "Check in once per day to keep your streak alive.", points: "+20 pts" },
  { icon: "🎯", title: "Completing a mock test", description: "Finish a free trial or full mock test.", points: "+30 pts" },
  { icon: "✏️", title: "Correct answers", description: "Answer a question correctly during practice.", points: "+5 pts" },
  { icon: "🔁", title: "Reviewing wrong questions", description: "Revisit a question you previously missed.", points: "+2 pts" },
  { icon: "🏅", title: "Mastering wrong questions", description: "Mark a wrong question as mastered.", points: "+15 pts" },
  { icon: "🔥", title: "Long streaks", description: "Keep a long streak for bonus coupon unlocks.", points: "Unlocks coupons" },
];

export default function RooRewardsPage() {
  const { user, coupons, wrongQuestions } = useAppState();
  const masteredCount = wrongQuestions.filter((w) => w.mastered).length;
  const nextCoupon = coupons.find((c) => !c.unlocked);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <span className="pill bg-gold-100 text-gold-700">RooRewards</span>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-ink-900">
        Your consistency is turning into real rewards
      </h1>
      <p className="mt-2 max-w-2xl text-ink-500">
        Parents get better value when students build regular study habits — every check-in,
        mastered question, and completed test adds up.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatCard icon="⭐" label="Total points" value={user.points} color="grape" />
        <StatCard icon="🔥" label="Current streak" value={`${user.currentStreak} days`} color="sunset" />
        <StatCard icon="🏅" label="Mastered questions" value={masteredCount} color="brand" />
      </div>

      {nextCoupon && (
        <div className="card mt-6 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-lg font-extrabold text-ink-800">
              Next reward: {nextCoupon.title}
            </h3>
            <span className="pill bg-gold-100 text-gold-700">{nextCoupon.discount}</span>
          </div>
          <p className="mt-1 text-sm text-ink-500">
            Keep your streak for {Math.max(0, nextCoupon.streakRequired - user.currentStreak)} more
            day{Math.max(0, nextCoupon.streakRequired - user.currentStreak) === 1 ? "" : "s"} to unlock
            a {nextCoupon.discount} coupon.
          </p>
          <div className="mt-3">
            <ProgressBar value={user.currentStreak} max={nextCoupon.streakRequired} color="gold" showLabel />
          </div>
        </div>
      )}

      <h2 className="mt-10 font-display text-xl font-extrabold text-ink-800">Your Coupons</h2>
      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {coupons.map((coupon) => (
          <CouponCard key={coupon.id} coupon={coupon} streak={user.currentStreak} />
        ))}
      </div>

      <h2 className="mt-10 font-display text-xl font-extrabold text-ink-800">Ways to Earn Points</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {earnMethods.map((m) => (
          <RewardCard key={m.title} icon={m.icon} title={m.title} description={m.description} points={m.points} />
        ))}
      </div>
    </div>
  );
}
