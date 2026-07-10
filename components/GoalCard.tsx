import { Goal } from "@/types";
import ProgressBar from "./ProgressBar";

function unitLabel(goal: Goal) {
  switch (goal.type) {
    case "days":
      return "days";
    case "minutes":
      return "min";
    case "tests":
      return "tests";
    case "questions":
      return "questions";
  }
}

export default function GoalCard({ goal }: { goal: Goal }) {
  const isComplete = goal.progress >= goal.target;
  return (
    <div className={`card p-5 ${isComplete ? "border-2 border-brand-200 bg-brand-50/30" : ""}`}>
      <div className="flex items-start gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold-50 text-2xl">
          {goal.icon}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display font-extrabold text-ink-800">{goal.title}</p>
          <p className="text-sm text-ink-500">{goal.description}</p>
        </div>
        {isComplete && <span className="pill bg-brand-500 text-white">🏆 Done</span>}
      </div>
      <div className="mt-4">
        <div className="mb-1 flex justify-between text-xs font-bold text-ink-500">
          <span>
            {goal.progress}/{goal.target} {unitLabel(goal)}
          </span>
          <span>
            Day {goal.daysElapsed}/{goal.deadlineDays}
          </span>
        </div>
        <ProgressBar value={goal.progress} max={goal.target} color={isComplete ? "brand" : "gold"} />
      </div>
    </div>
  );
}
