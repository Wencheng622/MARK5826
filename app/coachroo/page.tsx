import CoachRooPlanner from "@/components/CoachRooPlanner";

export default function CoachRooPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <span className="pill bg-brand-100 text-brand-700">CoachRoo</span>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-ink-900">
        Your AI-style weekly study coach
      </h1>
      <p className="mt-2 max-w-2xl text-ink-500">
        Prep smarter. Stay motivated. Improve every week. CoachRoo builds a weekly plan around
        the time you actually have, then adapts as your accuracy changes.
      </p>

      <div className="mt-8">
        <CoachRooPlanner />
      </div>
    </div>
  );
}
