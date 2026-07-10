export type Topic =
  | "Grammar"
  | "Vocabulary"
  | "Reading"
  | "Mathematics"
  | "Logical Reasoning";

export type Difficulty = "Easy" | "Medium" | "Hard";

export interface AnswerOption {
  id: "A" | "B" | "C" | "D";
  text: string;
  isCorrect: boolean;
  explanation: string;
}

export interface Question {
  id: string;
  packageId: string;
  topic: Topic;
  difficulty: Difficulty;
  estimatedTime: string;
  question: string;
  options: AnswerOption[];
  learningTip: string;
}

export interface TestPackage {
  id: string;
  name: string;
  examType: string;
  yearLevel: string;
  difficulty: Difficulty;
  totalTests: number;
  totalQuestions: number;
  price: number;
  hasFreeTrial: boolean;
  hasDetailedExplanations: boolean;
  description: string;
  topics: Topic[];
  color: "brand" | "sunset" | "grape" | "gold";
  emoji: string;
}

export interface WrongQuestionRecord {
  questionId: string;
  packageId: string;
  topic: Topic;
  difficulty: Difficulty;
  question: string;
  userAnswerId: string;
  correctAnswerId: string;
  learningTip: string;
  mastered: boolean;
  timesWrong: number;
  lastAttempt: string;
}

export interface StudyBuddy {
  id: string;
  name: string;
  avatar: string;
  activePackageId: string;
  completion: number;
  testsCompleted: number;
  streak: number;
  lastActive: string;
  weakestTopic: Topic;
  invited: boolean;
  encouragementSent: boolean;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  type: "days" | "minutes" | "tests" | "questions";
  target: number;
  progress: number;
  deadlineDays: number;
  daysElapsed: number;
  icon: string;
}

export interface Coupon {
  id: string;
  title: string;
  description: string;
  discount: string;
  requirement: string;
  unlocked: boolean;
  streakRequired: number;
}

export interface JourneyMilestone {
  id: string;
  label: string;
  icon: string;
  status: "completed" | "current" | "locked" | "reward";
}

export interface AccuracyPoint {
  week: string;
  accuracy: number;
}

export interface UserProfile {
  name: string;
  role: string;
  location: string;
  activePackageId: string;
  currentStreak: number;
  longestStreak: number;
  totalStudyMinutes: number;
  points: number;
  weakestTopics: Topic[];
  strongestTopics: Topic[];
  topicAccuracy: TopicAccuracyMap;
  dailyAvailability: DailyAvailability;
  workloadMode: WorkloadMode;
  studyGoalType: StudyGoalType;
  goalDeadlineDays: number;
  checkedInToday: boolean;
  lastCheckIn: string | null;
  testsCompleted: number;
  overallProgress: number;
  accuracyHistory: AccuracyPoint[];
}

export interface TestResult {
  packageId: string;
  score: number;
  totalQuestions: number;
  accuracy: number;
  timeSpentSeconds: number;
  wrongCount: number;
  weakestTopic: Topic | null;
}

// ───────────────────────── CoachRoo & RooSets ─────────────────────────

export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export type WorkloadMode = "Light" | "Balanced" | "Intensive";

export type DailyAvailability = Record<DayOfWeek, number>;

export type TopicAccuracyMap = Record<Topic, number>;

export interface WeeklyPlanDay {
  day: DayOfWeek;
  availableMinutes: number;
  focus: string;
  activity: string;
  questionCount: number;
  difficulty: string;
  estimatedMinutes: number;
  targetTopic: Topic | null;
  reason: string;
  isRestDay: boolean;
}

export interface TopicDistributionEntry {
  topic: Topic;
  percent: number;
}

export interface DifficultyDistributionEntry {
  difficulty: Difficulty;
  percent: number;
}

export type RooSetMode = "recovery" | "challenge" | "mixed";

export interface RooSet {
  id: string;
  title: string;
  estimatedMinutes: number;
  questionIds: string[];
  topicDistribution: TopicDistributionEntry[];
  difficultyDistribution: DifficultyDistributionEntry[];
  reason: string;
  mode: RooSetMode;
  generatedAt: string;
}

export type StudyGoalType = "accuracy" | "finish_package" | "assessment_prep";
