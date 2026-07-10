import { Topic } from "@/types";
import ProgressBar from "./ProgressBar";

export default function TopicStrengthCard({
  topic,
  accuracy,
  type,
}: {
  topic: Topic;
  accuracy: number;
  type: "weak" | "strong";
}) {
  const isWeak = type === "weak";
  return (
    <div className={`rounded-2xl p-3 ${isWeak ? "bg-sunset-50" : "bg-brand-50"}`}>
      <div className="flex items-center justify-between">
        <p className={`text-sm font-bold ${isWeak ? "text-sunset-700" : "text-brand-700"}`}>{topic}</p>
        <span className={`pill ${isWeak ? "bg-sunset-100 text-sunset-700" : "bg-brand-100 text-brand-700"}`}>
          {accuracy}%
        </span>
      </div>
      <div className="mt-2">
        <ProgressBar value={accuracy} color={isWeak ? "sunset" : "brand"} size="sm" />
      </div>
      <p className="mt-1 text-xs text-ink-500">
        {isWeak ? "Needs focused revision this week" : "A strength — ready for harder challenge questions"}
      </p>
    </div>
  );
}
