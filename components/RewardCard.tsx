export default function RewardCard({
  icon,
  title,
  description,
  points,
}: {
  icon: string;
  title: string;
  description: string;
  points: string;
}) {
  return (
    <div className="card flex items-center gap-4 p-5">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-grape-50 text-2xl">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-bold text-ink-800">{title}</p>
        <p className="text-sm text-ink-500">{description}</p>
      </div>
      <span className="pill shrink-0 bg-grape-100 text-grape-700">{points}</span>
    </div>
  );
}
