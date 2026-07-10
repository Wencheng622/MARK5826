import Link from "next/link";
import { packages } from "@/data/packages";
import PackageCard from "@/components/PackageCard";

const features = [
  {
    icon: "🐨",
    title: "CoachRoo weekly study coach",
    text: "Tell CoachRoo how much time you have each day and it builds a personalised weekly plan around it.",
  },
  {
    icon: "🧩",
    title: "RooSets adaptive practice",
    text: "Every RooSet is built from your recent mistakes and strengths — not random questions.",
  },
  {
    icon: "🎁",
    title: "Free trial for every package",
    text: "Try before you unlock the full package. Experience real question quality and explanation depth first.",
  },
  {
    icon: "🔍",
    title: "Option-level explanations",
    text: "Understand not just what is correct, but why your answer was close — every option is explained.",
  },
  {
    icon: "📓",
    title: "Automatic wrong-question collection",
    text: "Turn mistakes into your next study plan with a notebook that builds itself while you practise.",
  },
  {
    icon: "🤝",
    title: "RooMates study buddies",
    text: "Invite a friend preparing for the same course and grow together, not against each other.",
  },
  {
    icon: "🗓️",
    title: "Goals & daily check-in",
    text: "Build a daily study habit with streaks, goals, and rewards designed for long-term consistency.",
  },
  {
    icon: "🏆",
    title: "RooRewards points & coupons",
    text: "High-frequency users earn real discount coupons — consistency pays off, literally.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="pill bg-white text-brand-700 shadow-card">
              🇦🇺 Built for Aussie high school students
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight text-ink-900 sm:text-5xl">
              Prep smarter. Stay motivated.{" "}
              <span className="text-brand-500">Improve every week.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink-500">
              PrepRoo is an AI-style study coach and gamified mock exam platform for students
              preparing for selective schools, scholarships, and school assessments — with CoachRoo
              planning your week and RooSets keeping every practice session personalised.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/free-test" className="btn-primary text-base">
                🎯 Try a Free Test
              </Link>
              <Link href="/packages" className="btn-secondary text-base">
                Explore Packages
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-4 text-sm text-ink-500">
              <span>✅ Free trial on every package</span>
              <span>✅ No card required</span>
              <span>✅ Weekly plans from CoachRoo</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="card animate-float-y p-6">
              <div className="flex items-center justify-between">
                <p className="font-display font-extrabold text-ink-800">🐨 CoachRoo says</p>
                <span className="pill bg-gold-100 text-gold-700">🔥 8 day streak</span>
              </div>
              <div className="mt-4 space-y-3">
                <div className="rounded-2xl bg-brand-50 p-3 text-sm font-semibold text-brand-700">
                  ✅ Grammar Basics — completed
                </div>
                <div className="rounded-2xl bg-gold-50 p-3 text-sm font-semibold text-gold-700">
                  📖 Today&apos;s RooSet: Reading Recovery — in progress
                </div>
                <div className="rounded-2xl bg-ink-50 p-3 text-sm font-semibold text-ink-400">
                  🔒 Mock Test 1 — locked
                </div>
              </div>
              <div className="mt-4 rounded-2xl bg-grape-50 p-3 text-sm text-grape-700">
                &ldquo;Mia (your RooMate) just completed a mock test today — study together and keep
                each other going!&rdquo;
              </div>
            </div>
            <div className="absolute -right-4 -top-4 rounded-2xl bg-white px-4 py-2 shadow-card">
              <p className="text-xs font-bold text-ink-400">Points earned</p>
              <p className="font-display text-xl font-extrabold text-brand-600">+860 ⭐</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why different */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="pill bg-grape-100 text-grape-700">Why PrepRoo is different</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-ink-900">
            Not just another mock test download site
          </h2>
          <p className="mt-3 text-ink-500">
            Ordinary Australian mock exam and study resource sites feel like static question
            banks. PrepRoo combines exam practice with an AI-style weekly coach and daily
            motivation, so students actually come back.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="card p-5">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-2xl">
                {f.icon}
              </span>
              <p className="mt-3 font-bold text-ink-800">{f.title}</p>
              <p className="mt-1 text-sm text-ink-500">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust for parents */}
      <section className="bg-brand-900 py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-3">
          <div>
            <h2 className="font-display text-2xl font-extrabold">Trusted by parents, too</h2>
            <p className="mt-3 text-brand-100">
              Designed for Australian students preparing for school, scholarship, and selective
              exams — with a dashboard that shows parents exactly where their child&apos;s revision
              time is going.
            </p>
          </div>
          <div className="rounded-3xl bg-white/10 p-5">
            <p className="font-bold">📊 Transparent progress</p>
            <p className="mt-1 text-sm text-brand-100">
              Weekly accuracy trends, weak topics, and study minutes — no guesswork about value.
            </p>
          </div>
          <div className="rounded-3xl bg-white/10 p-5">
            <p className="font-bold">🎁 Try before you buy</p>
            <p className="mt-1 text-sm text-brand-100">
              Every package includes a free trial test so families can judge quality first.
            </p>
          </div>
        </div>
      </section>

      {/* Packages preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="pill bg-brand-100 text-brand-700">Popular packages</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-ink-900">
              Pick a package, try it free
            </h2>
          </div>
          <Link href="/packages" className="hidden font-bold text-brand-600 sm:block">
            View all →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6">
        <div className="card flex flex-col items-center gap-4 bg-gradient-to-br from-brand-500 to-brand-700 p-10 text-center text-white">
          <h2 className="font-display text-3xl font-extrabold">
            Turn mistakes into your next study plan
          </h2>
          <p className="max-w-xl text-brand-50">
            Start with a free trial test today — no card required. See how PrepRoo and CoachRoo
            turn daily practice into visible progress.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <Link href="/free-test" className="rounded-2xl bg-white px-6 py-3 font-bold text-brand-700 shadow-pop">
              Try a Free Test
            </Link>
            <Link href="/packages" className="rounded-2xl border-2 border-white/70 px-6 py-3 font-bold text-white">
              Explore Packages
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
