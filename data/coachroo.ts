import { DayOfWeek, WorkloadMode } from "@/types";

export const DAY_ORDER: DayOfWeek[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const workloadModes: { mode: WorkloadMode; icon: string; description: string }[] = [
  {
    mode: "Light",
    icon: "🌱",
    description: "Fewer questions, mini quizzes instead of full mocks, focused on weak topics.",
  },
  {
    mode: "Balanced",
    icon: "⚖️",
    description: "A steady mix of weak-topic revision, normal practice, and one mock test.",
  },
  {
    mode: "Intensive",
    icon: "🔥",
    description: "More mixed and timed practice, plus harder challenge questions.",
  },
];

export const studyGoalOptions: { value: string; label: string }[] = [
  { value: "accuracy", label: "Improve my accuracy" },
  { value: "finish_package", label: "Finish my current package" },
  { value: "assessment_prep", label: "Prepare for an upcoming assessment" },
];

export function getTodayDayOfWeek(): DayOfWeek {
  const jsDay = new Date().getDay(); // 0 = Sunday
  const index = jsDay === 0 ? 6 : jsDay - 1;
  return DAY_ORDER[index];
}
