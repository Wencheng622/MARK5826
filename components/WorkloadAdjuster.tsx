import { WorkloadMode } from "@/types";
import { workloadModes } from "@/data/coachroo";

export default function WorkloadAdjuster({
  mode,
  onChange,
  onReduceWorkload,
  onExtendDeadline,
  onFocusWeakOnly,
  onReplaceMockWithQuiz,
}: {
  mode: WorkloadMode;
  onChange: (mode: WorkloadMode) => void;
  onReduceWorkload?: () => void;
  onExtendDeadline?: () => void;
  onFocusWeakOnly?: () => void;
  onReplaceMockWithQuiz?: () => void;
}) {
  return (
    <div className="card p-5">
      <p className="font-display text-lg font-extrabold text-ink-800">Workload</p>
      <p className="mt-1 text-sm text-ink-500">
        Feeling too busy or too light? Adjust your workload and CoachRoo will replan instantly.
      </p>

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {workloadModes.map((w) => (
          <button
            key={w.mode}
            type="button"
            onClick={() => onChange(w.mode)}
            className={`rounded-2xl border-2 p-3 text-left transition ${
              mode === w.mode
                ? "border-brand-400 bg-brand-50"
                : "border-ink-100 hover:border-brand-200"
            }`}
          >
            <p className="font-bold text-ink-800">
              {w.icon} {w.mode}
            </p>
            <p className="mt-1 text-xs text-ink-500">{w.description}</p>
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {onReduceWorkload && (
          <button onClick={onReduceWorkload} className="btn-secondary !px-4 !py-2 text-sm">
            Reduce Workload
          </button>
        )}
        {onFocusWeakOnly && (
          <button onClick={onFocusWeakOnly} className="btn-secondary !px-4 !py-2 text-sm">
            Focus Only on Weak Topics
          </button>
        )}
        {onReplaceMockWithQuiz && (
          <button onClick={onReplaceMockWithQuiz} className="btn-secondary !px-4 !py-2 text-sm">
            Replace Mock Test with Mini Quiz
          </button>
        )}
        {onExtendDeadline && (
          <button onClick={onExtendDeadline} className="btn-secondary !px-4 !py-2 text-sm">
            Extend Goal Deadline
          </button>
        )}
      </div>
    </div>
  );
}
