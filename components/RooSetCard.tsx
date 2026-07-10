import { RooSet } from "@/types";

const modeCopy: Record<RooSet["mode"], string> = {
  recovery: "Weak areas get confidence-building questions.",
  challenge: "Strong areas get challenge questions.",
  mixed: "Built from your recent mistakes and strengths.",
};

export default function RooSetCard({
  rooSet,
  onStart,
}: {
  rooSet: RooSet;
  onStart: () => void;
}) {
  return (
    <div className="card animate-pop-in p-6">
      <div className="flex items-center justify-between gap-2">
        <span className="pill bg-grape-100 text-grape-700">🧩 RooSet</span>
        <span className="pill bg-ink-100 text-ink-600">⏱ {rooSet.estimatedMinutes} min</span>
      </div>
      <h3 className="mt-3 font-display text-xl font-extrabold text-ink-800">{rooSet.title}</h3>
      <p className="mt-1 text-sm text-ink-500">{rooSet.questionIds.length} questions</p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-ink-50 p-3">
          <p className="text-xs font-bold uppercase tracking-wide text-ink-400">Topic mix</p>
          <div className="mt-2 space-y-1">
            {rooSet.topicDistribution.map((t) => (
              <div key={t.topic} className="flex items-center justify-between text-sm">
                <span className="font-semibold text-ink-700">{t.topic}</span>
                <span className="text-ink-400">{t.percent}%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-ink-50 p-3">
          <p className="text-xs font-bold uppercase tracking-wide text-ink-400">Difficulty mix</p>
          <div className="mt-2 space-y-1">
            {rooSet.difficultyDistribution.map((d) => (
              <div key={d.difficulty} className="flex items-center justify-between text-sm">
                <span className="font-semibold text-ink-700">{d.difficulty}</span>
                <span className="text-ink-400">{d.percent}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-4 rounded-2xl bg-brand-50 p-3 text-sm text-brand-700">💡 {rooSet.reason}</p>
      <p className="mt-2 text-xs font-semibold text-ink-400">{modeCopy[rooSet.mode]}</p>

      <button onClick={onStart} className="btn-primary mt-4 w-full">
        Start Personalised Practice
      </button>
    </div>
  );
}
