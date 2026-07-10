import { JourneyMilestone } from "@/types";

export const defaultJourney: JourneyMilestone[] = [
  { id: "m1", label: "Free Trial Completed", icon: "🎉", status: "completed" },
  { id: "m2", label: "Grammar Basics", icon: "✏️", status: "completed" },
  { id: "m3", label: "Reading Practice", icon: "📖", status: "current" },
  { id: "m4", label: "Mock Test 1", icon: "📝", status: "locked" },
  { id: "m5", label: "Wrong Question Review", icon: "🔁", status: "locked" },
  { id: "m6", label: "Final Readiness Check", icon: "🏁", status: "reward" },
];
