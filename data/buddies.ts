import { StudyBuddy } from "@/types";

export const defaultBuddies: StudyBuddy[] = [
  {
    id: "buddy-mia",
    name: "Mia",
    avatar: "🌟",
    activePackageId: "pkg-english-mastery",
    completion: 58,
    testsCompleted: 4,
    streak: 6,
    lastActive: "Today",
    weakestTopic: "Reading",
    invited: true,
    encouragementSent: false,
  },
  {
    id: "buddy-leo",
    name: "Leo",
    avatar: "🚀",
    activePackageId: "pkg-english-mastery",
    completion: 35,
    testsCompleted: 2,
    streak: 3,
    lastActive: "Yesterday",
    weakestTopic: "Grammar",
    invited: true,
    encouragementSent: false,
  },
];

export const suggestedBuddies: StudyBuddy[] = [
  {
    id: "buddy-priya",
    name: "Priya",
    avatar: "🎯",
    activePackageId: "pkg-english-mastery",
    completion: 20,
    testsCompleted: 1,
    streak: 1,
    lastActive: "2 days ago",
    weakestTopic: "Vocabulary",
    invited: false,
    encouragementSent: false,
  },
  {
    id: "buddy-jack",
    name: "Jack",
    avatar: "🐨",
    activePackageId: "pkg-maths-methods",
    completion: 12,
    testsCompleted: 1,
    streak: 2,
    lastActive: "3 days ago",
    weakestTopic: "Mathematics",
    invited: false,
    encouragementSent: false,
  },
];
