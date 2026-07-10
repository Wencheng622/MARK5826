import { DayOfWeek } from "@/types";

const presets = [0, 15, 30, 45, 60, 90, 120];

export default function DayAvailabilityCard({
  day,
  minutes,
  onChange,
}: {
  day: DayOfWeek;
  minutes: number;
  onChange: (minutes: number) => void;
}) {
  return (
    <div className={`card p-4 ${minutes === 0 ? "opacity-70" : ""}`}>
      <div className="flex items-center justify-between">
        <p className="font-display font-extrabold text-ink-800">{day}</p>
        <span className={`pill ${minutes === 0 ? "bg-ink-100 text-ink-500" : "bg-brand-100 text-brand-700"}`}>
          {minutes === 0 ? "Rest day" : `${minutes} min`}
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {presets.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p)}
            className={`rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
              minutes === p
                ? "bg-brand-500 text-white"
                : "bg-ink-50 text-ink-500 hover:bg-ink-100"
            }`}
          >
            {p === 0 ? "0" : `${p}m`}
          </button>
        ))}
      </div>
    </div>
  );
}
