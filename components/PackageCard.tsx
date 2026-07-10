import Link from "next/link";
import { TestPackage } from "@/types";
import ProgressBar from "./ProgressBar";

const colorClasses: Record<string, { bg: string; text: string; ring: string }> = {
  brand: { bg: "bg-brand-50", text: "text-brand-700", ring: "ring-brand-200" },
  sunset: { bg: "bg-sunset-50", text: "text-sunset-700", ring: "ring-sunset-200" },
  grape: { bg: "bg-grape-50", text: "text-grape-700", ring: "ring-grape-200" },
  gold: { bg: "bg-gold-50", text: "text-gold-700", ring: "ring-gold-200" },
};

export default function PackageCard({
  pkg,
  progress,
}: {
  pkg: TestPackage;
  progress?: number;
}) {
  const c = colorClasses[pkg.color];
  return (
    <div className="card flex flex-col p-6 transition hover:-translate-y-1 hover:shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-3xl ${c.bg}`}>
          {pkg.emoji}
        </div>
        <div className="flex flex-wrap justify-end gap-1.5">
          {pkg.hasFreeTrial && (
            <span className="pill bg-brand-100 text-brand-700">🎁 Free trial</span>
          )}
          {pkg.hasDetailedExplanations && (
            <span className="pill bg-grape-100 text-grape-700">🔎 Deep explanations</span>
          )}
        </div>
      </div>

      <h3 className="mt-4 font-display text-lg font-extrabold leading-snug text-ink-800">
        {pkg.name}
      </h3>
      <p className="mt-1 text-sm text-ink-500">{pkg.examType}</p>
      <p className="mt-3 text-sm text-ink-500">{pkg.description}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        <span className={`pill ${c.bg} ${c.text}`}>{pkg.yearLevel}</span>
        <span className="pill bg-ink-100 text-ink-600">{pkg.difficulty}</span>
        <span className="pill bg-ink-100 text-ink-600">{pkg.totalTests} tests</span>
        <span className="pill bg-ink-100 text-ink-600">{pkg.totalQuestions} questions</span>
      </div>

      {typeof progress === "number" && progress > 0 && (
        <div className="mt-4">
          <ProgressBar value={progress} color={pkg.color} showLabel />
        </div>
      )}

      <div className="mt-5 flex items-center justify-between">
        <div>
          <p className="font-display text-2xl font-extrabold text-ink-800">${pkg.price}</p>
          <p className="text-xs text-ink-400">one-time unlock</p>
        </div>
        <div className="flex gap-2">
          <Link href={`/free-test?package=${pkg.id}`} className="btn-secondary !px-4 !py-2 text-sm">
            Try Free Test
          </Link>
          <Link href={`/packages/${pkg.id}`} className="btn-primary !px-4 !py-2 text-sm">
            Unlock
          </Link>
        </div>
      </div>
    </div>
  );
}
