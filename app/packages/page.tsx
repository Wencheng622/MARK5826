import { packages } from "@/data/packages";
import PackageCard from "@/components/PackageCard";

export default function PackagesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <span className="pill bg-brand-100 text-brand-700">Package marketplace</span>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-ink-900 sm:text-4xl">
          Every package includes a free trial test
        </h1>
        <p className="mt-3 text-ink-500">
          Try before you unlock the full package. Compare difficulty, subject coverage, and
          explanation depth across our Australian exam-prep packages.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
        {packages.map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} />
        ))}
      </div>
    </div>
  );
}
