"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  Coupon,
  DayOfWeek,
  Goal,
  JourneyMilestone,
  Question,
  RooSet,
  RooSetMode,
  StudyBuddy,
  Topic,
  TopicAccuracyMap,
  UserProfile,
  WorkloadMode,
  WrongQuestionRecord,
} from "@/types";
import { defaultUser } from "@/data/user";
import { defaultBuddies } from "@/data/buddies";
import { defaultGoals } from "@/data/goals";
import { defaultCoupons } from "@/data/coupons";
import { defaultJourney } from "@/data/journey";
import { STORAGE_KEYS, readStorage, writeStorage } from "@/utils/storage";
import { generateWeeklyPlan as buildWeeklyPlan } from "@/utils/coachroo";
import { generateRooSet as buildRooSet } from "@/utils/roosets";
import { WeeklyPlanDay } from "@/types";

interface TestCompletionInput {
  packageId: string;
  score: number;
  totalQuestions: number;
  timeSpentSeconds: number;
  wrongTopics: Topic[];
}

interface AppState {
  loaded: boolean;
  user: UserProfile;
  wrongQuestions: WrongQuestionRecord[];
  buddies: StudyBuddy[];
  goals: Goal[];
  coupons: Coupon[];
  journey: JourneyMilestone[];
  weeklyPlan: WeeklyPlanDay[];
  rooSets: RooSet[];
  lastEncouragement: string | null;
  checkIn: () => { alreadyCheckedIn: boolean; pointsEarned: number };
  recordAnswer: (question: Question, selectedOptionId: string) => boolean;
  recordTestCompletion: (input: TestCompletionInput) => void;
  markMastered: (questionId: string) => void;
  addStudyMinutes: (minutes: number) => void;
  inviteBuddy: (buddy: StudyBuddy) => void;
  sendEncouragement: (buddyId: string) => void;
  updateGoalProgress: (goalId: string, amount: number) => void;
  addPoints: (amount: number) => void;
  clearLastEncouragement: () => void;
  setDailyAvailability: (day: DayOfWeek, minutes: number) => void;
  setWorkloadMode: (mode: WorkloadMode) => void;
  setStudyGoalType: (type: UserProfile["studyGoalType"]) => void;
  generateWeeklyPlan: (options?: { focusWeakTopicsOnly?: boolean }) => WeeklyPlanDay[];
  extendGoalDeadline: (days?: number) => void;
  replaceMockWithMiniQuiz: () => void;
  generateRooSet: (mode: RooSetMode, availableMinutes?: number, questionCount?: number) => RooSet;
}

const AppStateContext = createContext<AppState | null>(null);

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function recomputeTopicRankings(topicAccuracy: TopicAccuracyMap) {
  const entries = Object.entries(topicAccuracy) as [Topic, number][];
  const sorted = [...entries].sort((a, b) => a[1] - b[1]);
  const weakest = sorted.slice(0, 2).map(([t]) => t);
  const strongest = sorted
    .slice()
    .reverse()
    .slice(0, 2)
    .map(([t]) => t);
  return { weakest, strongest };
}

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  const [user, setUser] = useState<UserProfile>(defaultUser);
  const [wrongQuestions, setWrongQuestions] = useState<WrongQuestionRecord[]>([]);
  const [buddies, setBuddies] = useState<StudyBuddy[]>(defaultBuddies);
  const [goals, setGoals] = useState<Goal[]>(defaultGoals);
  const [coupons, setCoupons] = useState<Coupon[]>(defaultCoupons);
  const [journey, setJourney] = useState<JourneyMilestone[]>(defaultJourney);
  const [weeklyPlan, setWeeklyPlan] = useState<WeeklyPlanDay[]>([]);
  const [rooSets, setRooSets] = useState<RooSet[]>([]);
  const [lastEncouragement, setLastEncouragement] = useState<string | null>(null);

  useEffect(() => {
    setUser({ ...defaultUser, ...readStorage(STORAGE_KEYS.user, defaultUser) });
    setWrongQuestions(readStorage(STORAGE_KEYS.wrongQuestions, [] as WrongQuestionRecord[]));
    setBuddies(readStorage(STORAGE_KEYS.buddies, defaultBuddies));
    setGoals(readStorage(STORAGE_KEYS.goals, defaultGoals));
    setCoupons(readStorage(STORAGE_KEYS.coupons, defaultCoupons));
    setJourney(readStorage(STORAGE_KEYS.journey, defaultJourney));
    setWeeklyPlan(readStorage(STORAGE_KEYS.weeklyPlan, [] as WeeklyPlanDay[]));
    setRooSets(readStorage(STORAGE_KEYS.rooSets, [] as RooSet[]));
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) writeStorage(STORAGE_KEYS.user, user);
  }, [user, loaded]);
  useEffect(() => {
    if (loaded) writeStorage(STORAGE_KEYS.wrongQuestions, wrongQuestions);
  }, [wrongQuestions, loaded]);
  useEffect(() => {
    if (loaded) writeStorage(STORAGE_KEYS.buddies, buddies);
  }, [buddies, loaded]);
  useEffect(() => {
    if (loaded) writeStorage(STORAGE_KEYS.goals, goals);
  }, [goals, loaded]);
  useEffect(() => {
    if (loaded) writeStorage(STORAGE_KEYS.coupons, coupons);
  }, [coupons, loaded]);
  useEffect(() => {
    if (loaded) writeStorage(STORAGE_KEYS.journey, journey);
  }, [journey, loaded]);
  useEffect(() => {
    if (loaded) writeStorage(STORAGE_KEYS.weeklyPlan, weeklyPlan);
  }, [weeklyPlan, loaded]);
  useEffect(() => {
    if (loaded) writeStorage(STORAGE_KEYS.rooSets, rooSets);
  }, [rooSets, loaded]);

  // auto-unlock coupons whenever streak changes
  useEffect(() => {
    if (!loaded) return;
    setCoupons((prev) =>
      prev.map((c) =>
        !c.unlocked && user.currentStreak >= c.streakRequired
          ? { ...c, unlocked: true }
          : c
      )
    );
  }, [user.currentStreak, loaded]);

  const addPoints = useCallback((amount: number) => {
    setUser((prev) => ({ ...prev, points: prev.points + amount }));
  }, []);

  const checkIn = useCallback(() => {
    const today = todayStr();
    if (user.lastCheckIn === today) {
      return { alreadyCheckedIn: true, pointsEarned: 0 };
    }
    const pointsEarned = 20;
    setUser((prev) => ({
      ...prev,
      checkedInToday: true,
      lastCheckIn: today,
      currentStreak: prev.currentStreak + 1,
      longestStreak: Math.max(prev.longestStreak, prev.currentStreak + 1),
      points: prev.points + pointsEarned,
    }));
    return { alreadyCheckedIn: false, pointsEarned };
  }, [user.lastCheckIn]);

  const addStudyMinutes = useCallback((minutes: number) => {
    setUser((prev) => ({
      ...prev,
      totalStudyMinutes: prev.totalStudyMinutes + minutes,
    }));
  }, []);

  const recordAnswer = useCallback(
    (question: Question, selectedOptionId: string) => {
      const correctOption = question.options.find((o) => o.isCorrect);
      const isCorrect = correctOption?.id === selectedOptionId;

      setUser((prev) => {
        const currentAccuracy = prev.topicAccuracy[question.topic] ?? 60;
        const nextAccuracy = isCorrect
          ? Math.min(100, currentAccuracy + 1)
          : Math.max(0, currentAccuracy - 2);
        const nextTopicAccuracy = { ...prev.topicAccuracy, [question.topic]: nextAccuracy };
        const { weakest, strongest } = recomputeTopicRankings(nextTopicAccuracy);
        return {
          ...prev,
          topicAccuracy: nextTopicAccuracy,
          weakestTopics: weakest,
          strongestTopics: strongest,
        };
      });

      if (!isCorrect) {
        setWrongQuestions((prev) => {
          const existing = prev.find((w) => w.questionId === question.id);
          if (existing) {
            return prev.map((w) =>
              w.questionId === question.id
                ? {
                    ...w,
                    userAnswerId: selectedOptionId,
                    timesWrong: w.timesWrong + 1,
                    mastered: false,
                    lastAttempt: todayStr(),
                  }
                : w
            );
          }
          const record: WrongQuestionRecord = {
            questionId: question.id,
            packageId: question.packageId,
            topic: question.topic,
            difficulty: question.difficulty,
            question: question.question,
            userAnswerId: selectedOptionId,
            correctAnswerId: correctOption?.id ?? "A",
            learningTip: question.learningTip,
            mastered: false,
            timesWrong: 1,
            lastAttempt: todayStr(),
          };
          return [...prev, record];
        });
      } else {
        addPoints(5);
      }
      return isCorrect;
    },
    [addPoints]
  );

  const recordTestCompletion = useCallback((input: TestCompletionInput) => {
    setUser((prev) => {
      const accuracy = Math.round((input.score / input.totalQuestions) * 100);
      const nextHistory = [
        ...prev.accuracyHistory,
        { week: `Week ${prev.accuracyHistory.length + 1}`, accuracy },
      ].slice(-6);
      const weakest = input.wrongTopics.length
        ? Array.from(new Set(input.wrongTopics)).slice(0, 2)
        : prev.weakestTopics;
      return {
        ...prev,
        testsCompleted: prev.testsCompleted + 1,
        overallProgress: Math.min(100, prev.overallProgress + 8),
        points: prev.points + 30 + input.score * 5,
        accuracyHistory: nextHistory,
        weakestTopics: weakest,
      };
    });
    setGoals((prev) =>
      prev.map((g) =>
        g.type === "tests"
          ? { ...g, progress: Math.min(g.target, g.progress + 1) }
          : g
      )
    );
  }, []);

  const markMastered = useCallback(
    (questionId: string) => {
      setWrongQuestions((prev) =>
        prev.map((w) => (w.questionId === questionId ? { ...w, mastered: true } : w))
      );
      addPoints(15);
      setGoals((prev) =>
        prev.map((g) =>
          g.type === "questions"
            ? { ...g, progress: Math.min(g.target, g.progress + 1) }
            : g
        )
      );
    },
    [addPoints]
  );

  const inviteBuddy = useCallback((buddy: StudyBuddy) => {
    setBuddies((prev) => {
      if (prev.some((b) => b.id === buddy.id)) return prev;
      return [...prev, { ...buddy, invited: true }];
    });
  }, []);

  const sendEncouragement = useCallback((buddyId: string) => {
    setBuddies((prev) =>
      prev.map((b) => (b.id === buddyId ? { ...b, encouragementSent: true } : b))
    );
    const buddy = buddies.find((b) => b.id === buddyId);
    setLastEncouragement(
      buddy ? `Encouragement sent! ${buddy.name} will see your study nudge.` : null
    );
  }, [buddies]);

  const clearLastEncouragement = useCallback(() => setLastEncouragement(null), []);

  const updateGoalProgress = useCallback((goalId: string, amount: number) => {
    setGoals((prev) =>
      prev.map((g) =>
        g.id === goalId
          ? { ...g, progress: Math.min(g.target, g.progress + amount) }
          : g
      )
    );
  }, []);

  const setDailyAvailability = useCallback((day: DayOfWeek, minutes: number) => {
    setUser((prev) => ({
      ...prev,
      dailyAvailability: { ...prev.dailyAvailability, [day]: minutes },
    }));
  }, []);

  const setWorkloadMode = useCallback((mode: WorkloadMode) => {
    setUser((prev) => ({ ...prev, workloadMode: mode }));
  }, []);

  const setStudyGoalType = useCallback((type: UserProfile["studyGoalType"]) => {
    setUser((prev) => ({ ...prev, studyGoalType: type }));
  }, []);

  const generateWeeklyPlan = useCallback(
    (options?: { focusWeakTopicsOnly?: boolean }) => {
      const latestAccuracy = user.accuracyHistory[user.accuracyHistory.length - 1]?.accuracy ?? 0;
      const prevAccuracy =
        user.accuracyHistory[user.accuracyHistory.length - 2]?.accuracy ?? latestAccuracy;
      const wrongCount = wrongQuestions.filter((w) => !w.mastered).length;
      const plan = buildWeeklyPlan({
        availability: user.dailyAvailability,
        workloadMode: user.workloadMode,
        weakestTopics: user.weakestTopics,
        strongestTopics: options?.focusWeakTopicsOnly ? [] : user.strongestTopics,
        wrongCount,
        accuracyImproving: latestAccuracy > prevAccuracy,
      });
      setWeeklyPlan(plan);
      return plan;
    },
    [user, wrongQuestions]
  );

  const extendGoalDeadline = useCallback((days: number = 7) => {
    setUser((prev) => ({ ...prev, goalDeadlineDays: prev.goalDeadlineDays + days }));
    setGoals((prev) =>
      prev.map((g, idx) =>
        idx === 0 ? { ...g, deadlineDays: g.deadlineDays + days } : g
      )
    );
  }, []);

  const replaceMockWithMiniQuiz = useCallback(() => {
    setWeeklyPlan((prev) =>
      prev.map((d) =>
        d.focus === "Full mock practice"
          ? {
              ...d,
              activity: "Complete a shorter mini quiz instead of a full mock test, then review mistakes",
              questionCount: Math.max(6, Math.round(d.questionCount * 0.5)),
              difficulty: "Easy to Medium",
              reason: d.reason + " Swapped to a mini quiz to keep this week lighter.",
            }
          : d
      )
    );
  }, []);

  const generateRooSet = useCallback(
    (mode: RooSetMode, availableMinutes?: number, questionCount?: number) => {
      const masteredQuestionIds = wrongQuestions.filter((w) => w.mastered).map((w) => w.questionId);
      const recentlyMissedQuestionIds = wrongQuestions
        .filter((w) => !w.mastered)
        .map((w) => w.questionId);
      const rooSet = buildRooSet({
        mode,
        packageId: user.activePackageId,
        weakestTopics: user.weakestTopics,
        strongestTopics: user.strongestTopics,
        availableMinutes,
        questionCount,
        masteredQuestionIds,
        recentlyMissedQuestionIds,
      });
      setRooSets((prev) => [...prev.slice(-4), rooSet]);
      return rooSet;
    },
    [user, wrongQuestions]
  );

  const value = useMemo<AppState>(
    () => ({
      loaded,
      user,
      wrongQuestions,
      buddies,
      goals,
      coupons,
      journey,
      weeklyPlan,
      rooSets,
      lastEncouragement,
      checkIn,
      recordAnswer,
      recordTestCompletion,
      markMastered,
      addStudyMinutes,
      inviteBuddy,
      sendEncouragement,
      updateGoalProgress,
      addPoints,
      clearLastEncouragement,
      setDailyAvailability,
      setWorkloadMode,
      setStudyGoalType,
      generateWeeklyPlan,
      extendGoalDeadline,
      replaceMockWithMiniQuiz,
      generateRooSet,
    }),
    [
      loaded,
      user,
      wrongQuestions,
      buddies,
      goals,
      coupons,
      journey,
      weeklyPlan,
      rooSets,
      lastEncouragement,
      checkIn,
      recordAnswer,
      recordTestCompletion,
      markMastered,
      addStudyMinutes,
      inviteBuddy,
      sendEncouragement,
      updateGoalProgress,
      addPoints,
      clearLastEncouragement,
      setDailyAvailability,
      setWorkloadMode,
      setStudyGoalType,
      generateWeeklyPlan,
      extendGoalDeadline,
      replaceMockWithMiniQuiz,
      generateRooSet,
    ]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used within AppStateProvider");
  return ctx;
}
