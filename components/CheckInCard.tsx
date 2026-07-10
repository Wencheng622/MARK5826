"use client";

import { useState } from "react";
import { useAppState } from "@/hooks/useAppState";

export default function CheckInCard() {
  const { user, checkIn } = useAppState();
  const [message, setMessage] = useState<string | null>(null);

  const handleCheckIn = () => {
    const result = checkIn();
    if (result.alreadyCheckedIn) {
      setMessage("You already checked in today — nice! Come back tomorrow to keep the streak alive.");
    } else {
      setMessage(`Nice! You kept your streak alive and earned ${result.pointsEarned} points.`);
    }
  };

  const checkedInToday = user.lastCheckIn === new Date().toISOString().slice(0, 10);

  return (
    <div className="card overflow-hidden p-6">
      <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="pill bg-sunset-100 text-sunset-700">Daily Check-in</p>
          <p className="mt-2 font-display text-2xl font-extrabold text-ink-800">
            🔥 {user.currentStreak}-day streak
          </p>
          <p className="mt-1 text-sm text-ink-500">
            Consistent revision is stronger than last-minute cramming.
          </p>
        </div>
        <button
          onClick={handleCheckIn}
          disabled={checkedInToday}
          className={`btn-primary text-base ${checkedInToday ? "!bg-brand-200 cursor-default" : ""}`}
        >
          {checkedInToday ? "✅ Checked in today" : "Check In Today"}
        </button>
      </div>
      {message && (
        <p className="animate-pop-in mt-4 rounded-2xl bg-brand-50 p-3 text-center text-sm font-semibold text-brand-700">
          {message}
        </p>
      )}
    </div>
  );
}
