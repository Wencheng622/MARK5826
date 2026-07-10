"use client";

import { useState } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { getPackageById } from "@/data/packages";
import { getQuestionsByPackage } from "@/data/questions";

export default function PackageDetailPage() {
  const params = useParams<{ id: string }>();
  const pkg = getPackageById(params.id);
  const [unlocked, setUnlocked] = useState(false);

  if (!pkg) return notFound();

  const trialQuestions = getQuestionsByPackage(pkg.id);
  const topicCounts = pkg.topics.map((topic) => ({
    topic,
    count: trialQuestions.filter((q) => q.topic === topic).length,
  }));

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link href="/packages" className="text-sm font-bold text-brand-600">
        ← Back to packages
      </Link>

      <div className="card mt-4 p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-3xl">
              {pkg.emoji}
            </span>
            <div>
              <h1 className="font-display text-2xl font-extrabold text-ink-900">{pkg.name}</h1>
              <p className="text-sm text-ink-500">{pkg.examType}</p>
            </div>
          </div>
          <p className="font-display text-3xl font-extrabold text-ink-800">${pkg.price}</p>
        </div>

        <p className="mt-5 text-ink-600">{pkg.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="pill bg-ink-100 text-ink-600">{pkg.yearLevel}</span>
          <span className="pill bg-ink-100 text-ink-600">{pkg.difficulty}</span>
          <span className="pill bg-ink-100 text-ink-600">{pkg.totalTests} tests</span>
          <span className="pill bg-ink-100 text-ink-600">{pkg.totalQuestions} questions</span>
          <span className="pill bg-brand-100 text-brand-700">🎁 Free trial included</span>
          <span className="pill bg-grape-100 text-grape-700">🔎 Option-level explanations</span>
        </div>

        <div className="mt-6 rounded-3xl bg-ink-50 p-5">
          <p className="font-bold text-ink-800">Topic coverage in this package</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {topicCounts.map((t) => (
              <div key={t.topic} className="flex items-center justify-between rounded-2xl bg-white px-4 py-2 text-sm">
                <span className="font-semibold text-ink-700">{t.topic}</span>
                <span className="text-ink-400">{t.count} sample questions</span>
              </div>
            ))}
          </div>
        </div>

        {!unlocked ? (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={`/free-test?package=${pkg.id}`} className="btn-secondary flex-1 text-base">
              Try Free Test First
            </Link>
            <button onClick={() => setUnlocked(true)} className="btn-primary flex-1 text-base">
              Unlock Package — ${pkg.price}
            </button>
          </div>
        ) : (
          <div className="animate-pop-in mt-8 rounded-3xl bg-brand-50 p-6 text-center">
            <p className="text-3xl">🎉</p>
            <p className="mt-2 font-display text-lg font-extrabold text-brand-700">
              Package unlocked (demo)
            </p>
            <p className="mt-1 text-sm text-brand-700">
              This is a simulated unlock for demo purposes — no real payment was processed. In
              the full product, this package would now appear as your active package.
            </p>
            <Link href="/dashboard" className="btn-primary mt-4 inline-flex">
              Go to Dashboard
            </Link>
          </div>
        )}

        <p className="mt-4 text-center text-xs text-ink-400">
          Demo mode — no real payment is processed. This simulates the unlock experience only.
        </p>
      </div>
    </div>
  );
}
