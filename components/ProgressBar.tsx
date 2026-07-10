interface ProgressBarProps {
  value: number;
  max?: number;
  color?: "brand" | "sunset" | "grape" | "gold";
  size?: "sm" | "md";
  showLabel?: boolean;
}

const colorMap: Record<string, string> = {
  brand: "bg-brand-500",
  sunset: "bg-sunset-500",
  grape: "bg-grape-500",
  gold: "bg-gold-500",
};

export default function ProgressBar({
  value,
  max = 100,
  color = "brand",
  size = "md",
  showLabel = false,
}: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className="w-full">
      <div
        className={`w-full overflow-hidden rounded-full bg-ink-100 ${
          size === "sm" ? "h-2" : "h-3.5"
        }`}
      >
        <div
          className={`h-full rounded-full ${colorMap[color]} transition-all duration-700 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <p className="mt-1 text-xs font-bold text-ink-500">{Math.round(pct)}% complete</p>
      )}
    </div>
  );
}
