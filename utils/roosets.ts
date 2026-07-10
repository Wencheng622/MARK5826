import { Difficulty, Question, RooSet, RooSetMode, Topic } from "@/types";
import { questions } from "@/data/questions";
import { getPackageById } from "@/data/packages";

interface GenerateRooSetParams {
  mode: RooSetMode;
  packageId: string;
  weakestTopics: Topic[];
  strongestTopics: Topic[];
  availableMinutes?: number;
  questionCount?: number;
  masteredQuestionIds?: string[];
  recentlyMissedQuestionIds?: string[];
}

const MIN_QUESTIONS = 6;
const MAX_QUESTIONS = 14;

const easyFirst: Difficulty[] = ["Easy", "Medium", "Hard"];
const hardFirst: Difficulty[] = ["Hard", "Medium", "Easy"];

function difficultyRank(mode: RooSetMode) {
  if (mode === "recovery") return easyFirst;
  if (mode === "challenge") return hardFirst;
  return ["Medium", "Easy", "Hard"] as Difficulty[];
}

function pickTopicWeights(
  mode: RooSetMode,
  packageTopics: Topic[],
  weakestTopics: Topic[],
  strongestTopics: Topic[]
): { topic: Topic; weight: number }[] {
  if (mode === "recovery") {
    const primary = weakestTopics[0] ?? packageTopics[0];
    const secondary = weakestTopics[1] ?? packageTopics.find((t) => t !== primary) ?? primary;
    const rest = packageTopics.filter((t) => t !== primary && t !== secondary);
    const weights: { topic: Topic; weight: number }[] = [
      { topic: primary, weight: 0.6 },
      { topic: secondary, weight: 0.2 },
    ];
    if (rest.length > 0) {
      const restShare = 0.2 / rest.length;
      rest.forEach((t) => weights.push({ topic: t, weight: restShare }));
    } else {
      weights[1].weight += 0.2;
    }
    return weights;
  }

  if (mode === "challenge") {
    const primary = strongestTopics[0] ?? packageTopics[0];
    const secondary = strongestTopics[1] ?? packageTopics.find((t) => t !== primary) ?? primary;
    return [
      { topic: primary, weight: 0.7 },
      { topic: secondary, weight: 0.3 },
    ];
  }

  const topics = packageTopics.slice(0, 4);
  const share = 1 / topics.length;
  return topics.map((t) => ({ topic: t, weight: share }));
}

function titleFor(mode: RooSetMode, primaryTopic: Topic) {
  if (mode === "recovery") return `Your Personalised ${primaryTopic} Recovery RooSet`;
  if (mode === "challenge") return `Advanced ${primaryTopic} Challenge RooSet`;
  return "Your Balanced Mixed RooSet";
}

function reasonFor(mode: RooSetMode, primaryTopic: Topic) {
  if (mode === "recovery")
    return `${primaryTopic} is your weakest area this week, so this set focuses on rebuilding accuracy before your next mock test.`;
  if (mode === "challenge")
    return `${primaryTopic} is one of your strongest areas, so this set increases difficulty to improve high-score readiness.`;
  return "This set blends topics from your active package for balanced, well-rounded revision.";
}

export function generateRooSet(params: GenerateRooSetParams): RooSet {
  const {
    mode,
    packageId,
    weakestTopics,
    strongestTopics,
    availableMinutes = 20,
    questionCount,
    masteredQuestionIds = [],
    recentlyMissedQuestionIds = [],
  } = params;

  const pkg = getPackageById(packageId);
  const packageTopics = pkg?.topics ?? ["Grammar", "Reading", "Vocabulary"];
  const totalCount = questionCount
    ? Math.min(MAX_QUESTIONS, Math.max(MIN_QUESTIONS, questionCount))
    : Math.min(MAX_QUESTIONS, Math.max(MIN_QUESTIONS, Math.round(availableMinutes / 2)));

  const weights = pickTopicWeights(mode, packageTopics, weakestTopics, strongestTopics);
  const difficultyOrder = difficultyRank(mode);

  const selected: Question[] = [];
  const usedIds = new Set<string>();

  weights.forEach((w, i) => {
    const isLast = i === weights.length - 1;
    const remainingSlots = totalCount - selected.length;
    const targetForTopic = isLast
      ? remainingSlots
      : Math.max(1, Math.round(w.weight * totalCount));

    const candidates = questions
      .filter((q) => q.topic === w.topic && !usedIds.has(q.id))
      .sort((a, b) => {
        const aMissed = recentlyMissedQuestionIds.includes(a.id) ? 0 : 1;
        const bMissed = recentlyMissedQuestionIds.includes(b.id) ? 0 : 1;
        if (aMissed !== bMissed) return aMissed - bMissed;
        const aMastered = masteredQuestionIds.includes(a.id) ? 1 : 0;
        const bMastered = masteredQuestionIds.includes(b.id) ? 1 : 0;
        if (aMastered !== bMastered) return aMastered - bMastered;
        return difficultyOrder.indexOf(a.difficulty) - difficultyOrder.indexOf(b.difficulty);
      });

    candidates.slice(0, targetForTopic).forEach((q) => {
      selected.push(q);
      usedIds.add(q.id);
    });
  });

  // Backfill from the wider bank if we're short (e.g. a topic had too few questions)
  if (selected.length < totalCount) {
    const backfill = questions
      .filter((q) => !usedIds.has(q.id) && packageTopics.includes(q.topic))
      .sort((a, b) => difficultyOrder.indexOf(a.difficulty) - difficultyOrder.indexOf(b.difficulty));
    for (const q of backfill) {
      if (selected.length >= totalCount) break;
      selected.push(q);
      usedIds.add(q.id);
    }
  }

  const final = selected.slice(0, totalCount);

  const topicCounts = new Map<Topic, number>();
  const difficultyCounts = new Map<Difficulty, number>();
  final.forEach((q) => {
    topicCounts.set(q.topic, (topicCounts.get(q.topic) ?? 0) + 1);
    difficultyCounts.set(q.difficulty, (difficultyCounts.get(q.difficulty) ?? 0) + 1);
  });

  const topicDistribution = Array.from(topicCounts.entries()).map(([topic, count]) => ({
    topic,
    percent: Math.round((count / Math.max(1, final.length)) * 100),
  }));
  const difficultyDistribution = Array.from(difficultyCounts.entries()).map(
    ([difficulty, count]) => ({
      difficulty,
      percent: Math.round((count / Math.max(1, final.length)) * 100),
    })
  );

  const primaryTopic = weights[0]?.topic ?? packageTopics[0];

  return {
    id: `rooset-${Date.now()}`,
    title: titleFor(mode, primaryTopic),
    estimatedMinutes: Math.max(10, final.length * 2),
    questionIds: final.map((q) => q.id),
    topicDistribution,
    difficultyDistribution,
    reason: reasonFor(mode, primaryTopic),
    mode,
    generatedAt: new Date().toISOString(),
  };
}

export function resolveRooSetQuestions(rooSet: RooSet): Question[] {
  const byId = new Map(questions.map((q) => [q.id, q]));
  return rooSet.questionIds.map((id) => byId.get(id)).filter((q): q is Question => Boolean(q));
}
