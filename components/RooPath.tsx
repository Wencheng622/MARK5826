import { JourneyMilestone } from "@/types";

const statusStyle: Record<JourneyMilestone["status"], string> = {
  completed: "bg-brand-500 text-white shadow-pop",
  current: "bg-gold-500 text-white shadow-pop animate-wiggle",
  locked: "bg-ink-100 text-ink-400",
  reward: "bg-grape-500 text-white shadow-pop",
};

const statusLabel: Record<JourneyMilestone["status"], string> = {
  completed: "Completed",
  current: "In progress",
  locked: "Locked",
  reward: "Reward available",
};

export default function RooPath({ milestones }: { milestones: JourneyMilestone[] }) {
  return (
    <div className="card p-6 sm:p-8">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-xl font-extrabold text-ink-800">🐾 Your RooPath</h3>
        <span className="pill bg-ink-100 text-ink-600">Gamified learning journey</span>
      </div>
      <p className="mt-1 text-sm text-ink-500">
        Every milestone brings you closer to exam-day confidence.
      </p>

      <div className="mt-8 flex flex-wrap items-start justify-between gap-y-8">
        {milestones.map((m, idx) => (
          <div key={m.id} className="flex flex-1 min-w-[110px] flex-col items-center text-center">
            <div className="flex w-full items-center">
              <div className={`mx-auto h-0.5 flex-1 ${idx === 0 ? "opacity-0" : "bg-ink-100"}`} />
            </div>
            <div
              className={`-mt-4 grid h-16 w-16 place-items-center rounded-full text-2xl ${statusStyle[m.status]}`}
            >
              {m.icon}
            </div>
            <p className="mt-2 max-w-[110px] text-sm font-bold text-ink-800">{m.label}</p>
            <span
              className={`pill mt-1 ${
                m.status === "locked" ? "bg-ink-100 text-ink-400" : "bg-brand-50 text-brand-700"
              }`}
            >
              {statusLabel[m.status]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
