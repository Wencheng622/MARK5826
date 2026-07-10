import { Coupon } from "@/types";

export const defaultCoupons: Coupon[] = [
  {
    id: "coupon-7day",
    title: "7-Day Streak Reward",
    description: "Awarded for keeping a 7-day study streak alive.",
    discount: "5% off",
    requirement: "Reach a 7-day streak",
    unlocked: true,
    streakRequired: 7,
  },
  {
    id: "coupon-14day",
    title: "14-Day Streak Reward",
    description: "Awarded for two full weeks of consistent study.",
    discount: "10% off",
    requirement: "Reach a 14-day streak",
    unlocked: false,
    streakRequired: 14,
  },
  {
    id: "coupon-30day",
    title: "30-Day Streak Reward",
    description: "Our biggest reward for long-term consistency.",
    discount: "20% off",
    requirement: "Reach a 30-day streak",
    unlocked: false,
    streakRequired: 30,
  },
];
