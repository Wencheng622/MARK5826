"use client";

import { useEffect, useState } from "react";
import { useAppState } from "@/hooks/useAppState";
import { getPackageById } from "@/data/packages";
import { suggestedBuddies } from "@/data/buddies";
import BuddyCard from "@/components/BuddyCard";
import ProgressBar from "@/components/ProgressBar";

export default function RooMatesPage() {
  const { user, buddies, inviteBuddy, sendEncouragement, lastEncouragement, clearLastEncouragement } =
    useAppState();
  const [showSharedProgress, setShowSharedProgress] = useState(false);
  const [togetherMessage, setTogetherMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!lastEncouragement) return;
    const timeout = setTimeout(clearLastEncouragement, 3000);
    return () => clearTimeout(timeout);
  }, [lastEncouragement, clearLastEncouragement]);

  const activePackage = getPackageById(user.activePackageId);
  const availableToInvite = suggestedBuddies.filter(
    (s) => !buddies.some((b) => b.id === s.id)
  );

  const handleStudyTogether = () => {
    const names = buddies.map((b) => b.name).join(" and ");
    setTogetherMessage(
      buddies.length
        ? `Study session started! Let ${names} know you're online today.`
        : "Invite a RooMate first, then start a session together."
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <span className="pill bg-grape-100 text-grape-700">RooMates</span>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-ink-900">
        Learning feels easier when someone is progressing with you
      </h1>
      <p className="mt-2 max-w-2xl text-ink-500">
        Invite a friend preparing for the same Australian exam package. This is not a
        leaderboard — it&apos;s a supportive space to keep each other going.
      </p>

      <div className="card mt-6 flex flex-wrap items-center justify-between gap-4 p-5">
        <div>
          <p className="text-sm font-semibold text-ink-400">Your current course</p>
          <p className="font-display text-lg font-extrabold text-ink-800">
            {activePackage?.emoji} {activePackage?.name}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={handleStudyTogether} className="btn-secondary text-sm">
            Study Together Today
          </button>
          <button
            onClick={() => setShowSharedProgress((s) => !s)}
            className="btn-primary text-sm"
          >
            {showSharedProgress ? "Hide Shared Progress" : "View Shared Course Progress"}
          </button>
        </div>
      </div>

      {togetherMessage && (
        <p className="animate-pop-in mt-3 rounded-2xl bg-grape-50 p-3 text-center text-sm font-semibold text-grape-700">
          {togetherMessage}
        </p>
      )}
      {lastEncouragement && (
        <p className="animate-pop-in mt-3 rounded-2xl bg-brand-50 p-3 text-center text-sm font-semibold text-brand-700">
          {lastEncouragement}
        </p>
      )}

      {showSharedProgress && (
        <div className="card animate-pop-in mt-6 p-6">
          <h3 className="font-display text-lg font-extrabold text-ink-800">
            Shared course progress
          </h3>
          <p className="mt-1 text-sm text-ink-500">
            You and Mia are both building a strong study habit — here&apos;s how everyone is tracking
            in {activePackage?.name}.
          </p>
          <div className="mt-4 space-y-4">
            <div>
              <div className="mb-1 flex justify-between text-sm font-bold text-ink-700">
                <span>You</span>
                <span>{user.overallProgress}%</span>
              </div>
              <ProgressBar value={user.overallProgress} color="brand" />
            </div>
            {buddies.map((b) => (
              <div key={b.id}>
                <div className="mb-1 flex justify-between text-sm font-bold text-ink-700">
                  <span>{b.avatar} {b.name}</span>
                  <span>{b.completion}%</span>
                </div>
                <ProgressBar value={b.completion} color="grape" />
              </div>
            ))}
          </div>
        </div>
      )}

      <h2 className="mt-10 font-display text-xl font-extrabold text-ink-800">
        Your RooMates
      </h2>
      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {buddies.map((buddy) => (
          <BuddyCard key={buddy.id} buddy={buddy} user={user} onSendEncouragement={sendEncouragement} />
        ))}
        {buddies.length === 0 && (
          <p className="col-span-full rounded-3xl bg-white p-6 text-center text-ink-400 shadow-card">
            No RooMates yet — invite a friend below to get started.
          </p>
        )}
      </div>

      <h2 className="mt-10 font-display text-xl font-extrabold text-ink-800">
        Invite a RooMate
      </h2>
      <p className="mt-1 text-sm text-ink-500">
        Send an invite to a friend preparing for the same Australian exam package.
      </p>
      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {availableToInvite.map((buddy) => {
          const pkg = getPackageById(buddy.activePackageId);
          return (
            <div key={buddy.id} className="card p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink-100 text-2xl">
                  {buddy.avatar}
                </span>
                <div className="min-w-0">
                  <p className="font-display font-extrabold text-ink-800">{buddy.name}</p>
                  <p className="truncate text-xs text-ink-400">{pkg?.name}</p>
                </div>
              </div>
              <button onClick={() => inviteBuddy(buddy)} className="btn-primary mt-4 w-full text-sm">
                Invite RooMate
              </button>
            </div>
          );
        })}
        {availableToInvite.length === 0 && (
          <p className="col-span-full rounded-3xl bg-white p-6 text-center text-ink-400 shadow-card">
            You&apos;ve invited everyone suggested so far — nice work building your study circle!
          </p>
        )}
      </div>
    </div>
  );
}
