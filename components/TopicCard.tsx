import { Topic } from "@/types";

const topicMeta: Record<Topic, { icon: string; description: string; color: string }> = {
  Grammar: {
    icon: "✏️",
    description: "Strengthen sentence structure and expression.",
    color: "bg-grape-50 text-grape-700",
  },
  Vocabulary: {
    icon: "🔤",
    description: "Build word meaning and context skills.",
    color: "bg-sunset-50 text-sunset-700",
  },
  Reading: {
    icon: "📖",
    description: "Practise comprehension for Australian school-style passages.",
    color: "bg-brand-50 text-brand-700",
  },
  Mathematics: {
    icon: "📐",
    description: "Sharpen problem solving and exam speed.",
    color: "bg-gold-50 text-gold-700",
  },
  "Logical Reasoning": {
    icon: "🧩",
    description: "Improve pattern, sequence, and reasoning accuracy.",
    color: "bg-ink-100 text-ink-700",
  },
};

export default function TopicCard({
  topic,
  questionCount,
  accuracy,
  onStart,
}: {
  topic: Topic;
  questionCount: number;
  accuracy: number | null;
  onStart: () => void;
}) {
  const meta = topicMeta[topic];
  return (
    <div className="card flex flex-col p-6 transition hover:-translate-y-1 hover:shadow-soft">
      <div className={`grid h-14 w-14 place-items-center rounded-2xl text-3xl ${meta.color}`}>
        {meta.icon}
      </div>
      <h3 className="mt-4 font-display text-lg font-extrabold text-ink-800">{topic}</h3>
      <p className="mt-1 text-sm text-ink-500">{meta.description}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        <span className="pill bg-ink-100 text-ink-600">{questionCount} questions</span>
        {accuracy !== null && (
          <span className="pill bg-brand-100 text-brand-700">{accuracy}% accuracy</span>
        )}
      </div>
      <button onClick={onStart} className="btn-primary mt-5">
        Start Practice
      </button>
    </div>
  );
}
