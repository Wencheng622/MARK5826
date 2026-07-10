export const STORAGE_KEYS = {
  user: "preproo_user",
  wrongQuestions: "preproo_wrong_questions",
  buddies: "preproo_buddies",
  goals: "preproo_goals",
  coupons: "preproo_coupons",
  journey: "preproo_roopath",
  weeklyPlan: "preproo_weekly_plan",
  rooSets: "preproo_roosets",
} as const;

export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota / serialization errors in demo environment
  }
}

export function resetAllStorage(): void {
  if (typeof window === "undefined") return;
  Object.values(STORAGE_KEYS).forEach((key) => window.localStorage.removeItem(key));
}
