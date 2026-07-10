"use client";

import { StudyBuddy, UserProfile } from "@/types";
import { getPackageById } from "@/data/packages";
import ProgressBar from "./ProgressBar";

function comparisonMessage(buddy: StudyBuddy, user: UserProfile) {
  const diff = buddy.completion - user.overallProgress;
  if (Math.abs(diff) <= 5) {
    return `You and ${buddy.name} are both around the same stage — keep going together!`;
  }
  if (diff > 0) {
    return `${buddy.name} is ${diff}% ahead — try one quick practice to catch up.`;
  }
  return `You're ${Math.abs(diff)}% ahead of ${buddy.name} — send them some encouragement!`;
}

export default function BuddyCard({
  buddy,
  user,
  onSendEncouragement,
}: {
  buddy: StudyBuddy;
  user: UserProfile;
  onSendEncouragement: (id: string) => void;
}) {
  const pkg = getPackageById(buddy.activePackageId);
  return (
    <div className="card p-5">
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-grape-100 text-2xl">
          {buddy.avatar}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display font-extrabold text-ink-800">{buddy.name}</p>
          <p className="truncate text-xs text-ink-400">{pkg?.name ?? "Exploring packages"}</p>
        </div>
        <span className="pill bg-brand-100 text-brand-700 shrink-0">🔥 {buddy.streak}d</span>
      </div>

      <div className="mt-4">
        <div className="mb-1 flex justify-between text-xs font-bold text-ink-500">
          <span>Course progress</span>
          <span>{buddy.completion}%</span>
        </div>
        <ProgressBar value={buddy.completion} color="grape" />
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
        <span className="pill bg-ink-100 text-ink-600">{buddy.testsCompleted} tests done</span>
        <span className="pill bg-ink-100 text-ink-600">Active: {buddy.lastActive}</span>
        <span className="pill bg-sunset-100 text-sunset-700">
          Weakest: {buddy.weakestTopic}
        </span>
      </div>

      <p className="mt-3 rounded-2xl bg-brand-50 p-3 text-sm text-brand-700">
        {comparisonMessage(buddy, user)}
      </p>

      <button
        onClick={() => onSendEncouragement(buddy.id)}
        disabled={buddy.encouragementSent}
        className="btn-secondary mt-4 w-full text-sm disabled:cursor-default disabled:opacity-50"
      >
        {buddy.encouragementSent ? "💌 Encouragement sent" : "Send Encouragement"}
      </button>
    </div>
  );
}
