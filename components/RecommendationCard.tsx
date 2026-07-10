export default function RecommendationCard({
  icon = "💡",
  text,
  color = "brand",
}: {
  icon?: string;
  text: string;
  color?: "brand" | "sunset" | "grape" | "gold";
}) {
  const bg: Record<string, string> = {
    brand: "bg-brand-50 text-brand-700",
    sunset: "bg-sunset-50 text-sunset-700",
    grape: "bg-grape-50 text-grape-700",
    gold: "bg-gold-50 text-gold-700",
  };
  return (
    <p className={`rounded-2xl p-3 text-sm font-medium ${bg[color]}`}>
      {icon} {text}
    </p>
  );
}
