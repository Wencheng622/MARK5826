import { Coupon } from "@/types";

export default function CouponCard({ coupon, streak }: { coupon: Coupon; streak: number }) {
  const remaining = Math.max(0, coupon.streakRequired - streak);
  return (
    <div
      className={`card relative overflow-hidden p-5 ${
        coupon.unlocked ? "border-2 border-gold-300 bg-gold-50/40" : "opacity-90"
      }`}
    >
      <div className="absolute -right-6 -top-6 h-16 w-16 rotate-12 rounded-2xl bg-gold-100" />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-lg font-extrabold text-ink-800">{coupon.title}</p>
          <p className="text-sm text-ink-500">{coupon.description}</p>
        </div>
        <span className="pill shrink-0 bg-gold-500 text-white">{coupon.discount}</span>
      </div>
      <div className="relative mt-3">
        {coupon.unlocked ? (
          <span className="pill bg-brand-500 text-white">🎉 Unlocked</span>
        ) : (
          <p className="text-sm font-semibold text-ink-500">
            🔒 {coupon.requirement} — {remaining} more day{remaining === 1 ? "" : "s"} to go
          </p>
        )}
      </div>
    </div>
  );
}
