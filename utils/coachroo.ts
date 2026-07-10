import { DailyAvailability, Topic, WeeklyPlanDay, WorkloadMode } from "@/types";
import { DAY_ORDER } from "@/data/coachroo";

interface GeneratePlanInput {
  availability: DailyAvailability;
  workloadMode: WorkloadMode;
  weakestTopics: Topic[];
  strongestTopics: Topic[];
  wrongCount: number;
  accuracyImproving: boolean;
}

function clampCount(n: number) {
  return Math.max(3, Math.round(n));
}

export function generateWeeklyPlan(input: GeneratePlanInput): WeeklyPlanDay[] {
  const { availability, workloadMode, weakestTopics, strongestTopics, wrongCount, accuracyImproving } =
    input;
  const weakTopic = weakestTopics[0] ?? "Reading";
  const secondWeakTopic = weakestTopics[1] ?? weakTopic;
  const strongTopic = strongestTopics[0] ?? "Mathematics";

  let improvementMessageUsed = false;

  return DAY_ORDER.map((day, dayIndex) => {
    const minutes = availability[day] ?? 0;

    if (minutes === 0) {
      return {
        day,
        availableMinutes: 0,
        focus: "Rest",
        activity: "Rest day — no session scheduled today. Recovery matters too.",
        questionCount: 0,
        difficulty: "—",
        estimatedMinutes: 0,
        targetTopic: null,
        reason: "No study time available today, so CoachRoo is keeping this a rest day.",
        isRestDay: true,
      } satisfies WeeklyPlanDay;
    }

    const tier = minutes <= 30 ? "light" : minutes <= 60 ? "medium" : "long";
    const alternateWeak = dayIndex % 2 === 0 ? weakTopic : secondWeakTopic;

    let focus: string;
    let activity: string;
    let questionCount: number;
    let difficulty: string;
    let targetTopic: Topic | null;
    let reason: string;

    if (tier === "light") {
      focus = alternateWeak;
      questionCount = Math.min(5, Math.max(3, wrongCount || 5));
      activity = `Review ${questionCount} wrong questions + complete 1 mini quiz`;
      difficulty = "Easy to Medium";
      targetTopic = alternateWeak;
      reason = `We are keeping ${day} light because you only have ${minutes} minutes — ${alternateWeak} is currently one of your weaker topics.`;
    } else if (tier === "medium") {
      focus = alternateWeak;
      questionCount = 8;
      activity = `Mixed practice set covering ${alternateWeak} and general revision`;
      difficulty = "Medium";
      targetTopic = alternateWeak;
      reason = `This session balances ${alternateWeak} recovery with steady, general practice.`;
    } else {
      focus = "Full mock practice";
      questionCount = 15;
      activity = "Complete one mock test and review all incorrect answers";
      difficulty = "Mixed";
      targetTopic = null;
      reason = "Longer weekend study time is ideal for a full exam simulation.";
    }

    // Accuracy-improving adjustment: lighten basic revision, add mixed/challenge practice
    if (accuracyImproving && !improvementMessageUsed && tier !== "long") {
      questionCount = clampCount(questionCount * 0.8);
      activity = `Lighter ${alternateWeak} revision + mixed practice questions`;
      reason = `Your ${alternateWeak} accuracy is improving, so this week we are reducing basic revision and adding more mixed practice.`;
      improvementMessageUsed = true;
    }

    // Workload mode adjustments
    if (workloadMode === "Light") {
      questionCount = clampCount(questionCount * 0.6);
      if (tier === "long") {
        activity = "Complete a shorter mini quiz instead of a full mock test, then review mistakes";
        difficulty = "Easy to Medium";
        reason += " Your workload is set to Light, so this has been scaled down.";
      }
    } else if (workloadMode === "Intensive") {
      questionCount = clampCount(questionCount * 1.35);
      if (tier === "light" || tier === "medium") {
        activity += ` + timed drill on ${strongTopic}`;
        reason += ` Since your workload is Intensive, we added a timed challenge in ${strongTopic}, one of your strongest topics.`;
      } else {
        activity += ` + bonus harder questions in ${strongTopic}`;
        reason += ` Your Intensive workload adds extra challenge questions in ${strongTopic}.`;
      }
    }

    return {
      day,
      availableMinutes: minutes,
      focus,
      activity,
      questionCount,
      difficulty,
      estimatedMinutes: minutes,
      targetTopic,
      reason,
      isRestDay: false,
    } satisfies WeeklyPlanDay;
  });
}
