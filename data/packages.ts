import { TestPackage } from "@/types";

export const packages: TestPackage[] = [
  {
    id: "pkg-nsw-selective",
    name: "NSW Selective School Preparation",
    examType: "Selective School Placement Test",
    yearLevel: "Year 5–6",
    difficulty: "Hard",
    totalTests: 12,
    totalQuestions: 480,
    price: 89,
    hasFreeTrial: true,
    hasDetailedExplanations: true,
    description:
      "Full coverage of Reading, Mathematical & Thinking Skills, and Writing for the NSW Selective School placement test.",
    topics: ["Reading", "Mathematics", "Logical Reasoning", "Vocabulary"],
    color: "brand",
    emoji: "🏫",
  },
  {
    id: "pkg-scholarship-booster",
    name: "Australian Scholarship Exam Booster",
    examType: "Scholarship Entrance Exam",
    yearLevel: "Year 6–8",
    difficulty: "Hard",
    totalTests: 10,
    totalQuestions: 400,
    price: 79,
    hasFreeTrial: true,
    hasDetailedExplanations: true,
    description:
      "Targeted practice for private school scholarship exams, covering verbal reasoning, numeracy, and reading comprehension.",
    topics: ["Vocabulary", "Reading", "Logical Reasoning", "Mathematics"],
    color: "sunset",
    emoji: "🎓",
  },
  {
    id: "pkg-english-mastery",
    name: "Year 9–10 English Grammar & Reading Mastery",
    examType: "School Assessment Preparation",
    yearLevel: "Year 9–10",
    difficulty: "Medium",
    totalTests: 8,
    totalQuestions: 320,
    price: 59,
    hasFreeTrial: true,
    hasDetailedExplanations: true,
    description:
      "Build strong grammar accuracy and comprehension skills for NAPLAN-style and school-based English assessments.",
    topics: ["Grammar", "Reading", "Vocabulary"],
    color: "grape",
    emoji: "📖",
  },
  {
    id: "pkg-maths-methods",
    name: "Year 11–12 Maths Methods Practice",
    examType: "Senior Maths Assessment Preparation",
    yearLevel: "Year 11–12",
    difficulty: "Hard",
    totalTests: 9,
    totalQuestions: 360,
    price: 69,
    hasFreeTrial: true,
    hasDetailedExplanations: true,
    description:
      "Exam-style problem sets covering functions, calculus foundations, and problem solving for senior maths methods.",
    topics: ["Mathematics", "Logical Reasoning"],
    color: "gold",
    emoji: "📐",
  },
];

export const getPackageById = (id: string) =>
  packages.find((p) => p.id === id);
