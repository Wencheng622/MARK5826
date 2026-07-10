interface StatCardProps {
  icon: string;
  label: string;
  value: string | number;
  subtext?: string;
  color?: "brand" | "sunset" | "grape" | "gold";
}

const bg: Record<string, string> = {
  brand: "bg-brand-50 text-brand-700",
  sunset: "bg-sunset-50 text-sunset-700",
  grape: "bg-grape-50 text-grape-700",
  gold: "bg-gold-50 text-gold-700",
};

export default function StatCard({ icon, label, value, subtext, color = "brand" }: StatCardProps) {
  return (
    <div className="card flex items-center gap-4 p-5">
      <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-2xl ${bg[color]}`}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-ink-400">{label}</p>
        <p className="font-display text-2xl font-extrabold text-ink-800">{value}</p>
        {subtext && <p className="truncate text-xs text-ink-400">{subtext}</p>}
      </div>
    </div>
  );
}
