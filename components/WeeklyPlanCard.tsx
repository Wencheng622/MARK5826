import { WeeklyPlanDay } from "@/types";

export default function WeeklyPlanCard({
  plan,
  isToday,
}: {
  plan: WeeklyPlanDay;
  isToday?: boolean;
}) {
  if (plan.isRestDay) {
    return (
      <div className={`card p-4 opacity-80 ${isToday ? "ring-2 ring-brand-300" : ""}`}>
        <div className="flex items-center justify-between">
          <p className="font-display font-extrabold text-ink-800">{plan.day}</p>
          {isToday && <span className="pill bg-brand-500 text-white">Today</span>}
        </div>
        <p className="mt-3 text-2xl">😴</p>
        <p className="mt-2 text-sm font-semibold text-ink-500">{plan.activity}</p>
      </div>
    );
  }

  return (
    <div className={`card flex flex-col p-4 ${isToday ? "ring-2 ring-brand-300" : ""}`}>
      <div className="flex items-center justify-between">
        <p className="font-display font-extrabold text-ink-800">{plan.day}</p>
        {isToday && <span className="pill bg-brand-500 text-white">Today</span>}
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        <span className="pill bg-ink-100 text-ink-600">⏱ {plan.availableMinutes} min</span>
        <span className="pill bg-gold-100 text-gold-700">{plan.difficulty}</span>
      </div>
      <p className="mt-3 text-sm font-extrabold text-brand-700">{plan.focus}</p>
      <p className="mt-1 text-sm text-ink-600">{plan.activity}</p>
      <p className="mt-2 text-xs font-semibold text-ink-400">{plan.questionCount} questions</p>
      <p className="mt-3 rounded-2xl bg-brand-50 p-2.5 text-xs text-brand-700">💡 {plan.reason}</p>
    </div>
  );
}
