import type { Achievement, ActivityType, CourseActivityType, CourseChapterActivityType, CourseChapterProgress, LessonProgress, TypingAttemptRecord, UserProfile, UserSettings } from "./types";
import { lessonsData } from "./lessonsData";
import { coursePhases } from "./courseData";

export const STORAGE_KEY = "typingmagic_user_profile_v2";

export const ALL_ACHIEVEMENTS: Achievement[] = [
  { id: "first-lesson", title: "First Steps", description: "Complete your very first lesson.", icon: "🌱", xpValue: 100 },
  { id: "home-row-hero", title: "Home Row Hero", description: "Master the Home Row with 95%+ accuracy.", icon: "🛡️", xpValue: 150 },
  { id: "speed-20", title: "Speed 20 WPM", description: "Hit a speed of 20 Words Per Minute.", icon: "⚡", xpValue: 150 },
  { id: "speed-40", title: "Speed 40 WPM", description: "Break through the 40 WPM milestone.", icon: "🚀", xpValue: 300 },
  { id: "speed-60", title: "Speed Demon 60 WPM", description: "Achieve blistering 60+ Words Per Minute.", icon: "🔥", xpValue: 500 },
  { id: "accuracy-95", title: "Precision Typist", description: "Finish a test with 95%+ accuracy.", icon: "🎯", xpValue: 150 },
  { id: "accuracy-100", title: "Flawless Execution", description: "Complete any typing test with 100% accuracy.", icon: "💎", xpValue: 400 },
  { id: "streak-3", title: "3-Day Streak", description: "Practice typing 3 consecutive days.", icon: "📅", xpValue: 200 },
  { id: "streak-7", title: "7-Day Dedication", description: "Maintain a 7-day daily typing streak.", icon: "👑", xpValue: 500 },
  { id: "halfway", title: "Halfway There", description: "Complete the first 7 lessons.", icon: "🏔️", xpValue: 350 },
  { id: "course-complete", title: "Typing Master", description: "Graduate Course 1 by completing all 13 lessons.", icon: "🎓", xpValue: 1000 },
  { id: "game-master", title: "Arcade Ace", description: "Score over 400 points in any typing arcade game.", icon: "🎮", xpValue: 250 },
];

export const defaultSettings: UserSettings = {
  soundEnabled: true,
  soundVolume: 0.5,
  soundType: "mechanical",
  showHands: true,
  keyboardTheme: "blue",
  fontSize: "medium",
  backspaceEnabled: true,
};

export const defaultProfile = (): UserProfile => {
  const initialLessons: Record<number, LessonProgress> = {};
  lessonsData.forEach((l) => {
    initialLessons[l.number] = {
      status: l.number === 1 ? "available" : "locked",
      completedActivities: [],
      currentActivityIndex: 0,
      bestWpm: 0,
      bestAccuracy: 0,
      stars: 0,
      attempts: 0,
    };
  });

  const initialCourseChapters: Record<string, CourseChapterProgress> = {};
  coursePhases.forEach((phase) => {
    phase.chapters.forEach((ch) => {
      const isFirstChapter = phase.number === 1 && ch.chapterNumber === 1;
      initialCourseChapters[ch.id] = {
        status: isFirstChapter ? "available" : "locked",
        completedActivities: [],
        currentActivityIndex: 0,
        bestWpm: 0,
        bestAccuracy: 0,
        stars: 0,
        attempts: 0,
      };
    });
  });

  return {
    xp: 0,
    level: 1,
    streak: 1,
    lastActiveDate: new Date().toISOString().split("T")[0],
    totalSecondsTrained: 0,
    totalWordsTyped: 0,
    totalCharactersTyped: 0,
    lessons: initialLessons,
    courseChapters: initialCourseChapters,
    keyStats: {},
    recentAttempts: [],
    achievements: [],
    settings: defaultSettings,
  };
};

export function loadProfile(): UserProfile {
  if (typeof window === "undefined") return defaultProfile();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const fresh = defaultProfile();
      saveProfile(fresh);
      return fresh;
    }
    const parsed = JSON.parse(raw);
    const defaults = defaultProfile();
    // Ensure all 13 lessons exist
    const mergedLessons = { ...defaults.lessons, ...(parsed.lessons || {}) };
    // Ensure all course chapters exist
    const mergedCourseChapters = { ...defaults.courseChapters, ...(parsed.courseChapters || {}) };
    return {
      ...defaults,
      ...parsed,
      lessons: mergedLessons,
      courseChapters: mergedCourseChapters,
      settings: { ...defaults.settings, ...(parsed.settings || {}) },
    };
  } catch {
    return defaultProfile();
  }
}

export function saveProfile(profile: UserProfile): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.error("Failed to save typing profile", e);
  }
}

export function computeLevel(xp: number): { level: number; currentLevelXp: number; nextLevelXp: number; title: string } {
  // Level threshold: 500 XP per level with slight scaling
  const levelTitles = [
    "Novice Typist",
    "Home Row Explorer",
    "Apprentice Typist",
    "Keyboard Navigator",
    "Fluent Touch Typist",
    "Speed Specialist",
    "Accuracy Virtuoso",
    "Grand Keyboard Master",
    "Typing Wizard",
    "Typing Legend"
  ];

  const level = Math.max(1, Math.floor(xp / 500) + 1);
  const currentLevelXp = xp % 500;
  const nextLevelXp = 500;
  const title = levelTitles[Math.min(level - 1, levelTitles.length - 1)];

  return { level, currentLevelXp, nextLevelXp, title };
}

export function recordAttemptAndUpdateProfile(
  attempt: TypingAttemptRecord,
  keysMap: Record<string, { correct: number; errors: number }>
): { updatedProfile: UserProfile; newAchievements: Achievement[]; xpEarned: number } {
  const profile = loadProfile();
  const today = new Date().toISOString().split("T")[0];

  // 1. Streak update
  let streak = profile.streak;
  if (profile.lastActiveDate !== today) {
    const lastDate = new Date(profile.lastActiveDate);
    const currentDate = new Date(today);
    const diffDays = Math.round((currentDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));
    if (diffDays === 1) {
      streak += 1;
    } else if (diffDays > 1) {
      streak = 1;
    }
  }

  // 2. XP computation: base + accuracy multiplier + WPM bonus
  const baseAttemptXp = Math.round(attempt.totalChars * 0.5);
  const accuracyMultiplier = attempt.accuracy >= 95 ? 1.5 : attempt.accuracy >= 90 ? 1.2 : 1.0;
  const xpEarned = Math.round(baseAttemptXp * accuracyMultiplier + Math.max(0, attempt.wpm * 2));
  const newXp = profile.xp + xpEarned;
  const { level } = computeLevel(newXp);

  // 3. Lesson update
  const lessonProgress = profile.lessons[attempt.lessonNumber] || {
    status: "available",
    completedActivities: [],
    currentActivityIndex: 0,
    bestWpm: 0,
    bestAccuracy: 0,
    stars: 0,
    attempts: 0,
  };

  const updatedAttempts = lessonProgress.attempts + 1;
  const bestWpm = Math.max(lessonProgress.bestWpm, attempt.wpm);
  const bestAccuracy = Math.max(lessonProgress.bestAccuracy, attempt.accuracy);
  
  // Calculate stars (1-3)
  let stars = lessonProgress.stars;
  if (attempt.accuracy >= 98 && attempt.wpm >= 30) stars = 3;
  else if (attempt.accuracy >= 94) stars = Math.max(stars, 2);
  else if (attempt.accuracy >= 90) stars = Math.max(stars, 1);

  const isLessonActivity = (type: string): type is ActivityType =>
    ["tips", "new-keys", "warmup", "words", "sentences", "paragraph", "interactive", "game", "test", "result"].includes(type);

  const completedActivities: ActivityType[] = isLessonActivity(attempt.activityType)
    ? Array.from(new Set([...lessonProgress.completedActivities, attempt.activityType]))
    : lessonProgress.completedActivities;
  
  // Is lesson completed?
  const isLessonComplete = attempt.activityType === "test" && attempt.accuracy >= 90;
  const status: LessonProgress["status"] = isLessonComplete
    ? "completed"
    : lessonProgress.status === "completed"
    ? "completed"
    : "in-progress";

  const updatedLessons: Record<number, LessonProgress> = {
    ...profile.lessons,
    [attempt.lessonNumber]: {
      ...lessonProgress,
      status,
      completedActivities,
      bestWpm,
      bestAccuracy,
      stars,
      attempts: updatedAttempts,
      lastAttemptDate: today,
    },
  };

  // Unlock next lesson if completed!
  if (isLessonComplete && attempt.lessonNumber < 13) {
    const nextNum = attempt.lessonNumber + 1;
    const nextLesson = updatedLessons[nextNum];
    if (nextLesson && nextLesson.status === "locked") {
      updatedLessons[nextNum] = {
        ...nextLesson,
        status: "available",
      };
    }
  }

  // 4. Update Key stats
  const keyStats = { ...profile.keyStats };
  Object.entries(keysMap).forEach(([k, s]) => {
    const normalized = k.toLowerCase();
    const existing = keyStats[normalized] || { total: 0, correct: 0, errors: 0 };
    keyStats[normalized] = {
      total: existing.total + s.correct + s.errors,
      correct: existing.correct + s.correct,
      errors: existing.errors + s.errors,
    };
  });

  // 5. Check achievements
  const newAchievements: Achievement[] = [];
  const existingSet = new Set(profile.achievements);

  function grant(id: string) {
    if (!existingSet.has(id)) {
      const ach = ALL_ACHIEVEMENTS.find((a) => a.id === id);
      if (ach) {
        newAchievements.push(ach);
        existingSet.add(id);
      }
    }
  }

  if (isLessonComplete) grant("first-lesson");
  if (attempt.lessonNumber === 1 && attempt.accuracy >= 95 && isLessonComplete) grant("home-row-hero");
  if (attempt.wpm >= 20) grant("speed-20");
  if (attempt.wpm >= 40) grant("speed-40");
  if (attempt.wpm >= 60) grant("speed-60");
  if (attempt.accuracy >= 95) grant("accuracy-95");
  if (attempt.accuracy === 100 && attempt.totalChars >= 20) grant("accuracy-100");
  if (streak >= 3) grant("streak-3");
  if (streak >= 7) grant("streak-7");

  const completedCount = Object.values(updatedLessons).filter((l) => l.status === "completed").length;
  if (completedCount >= 7) grant("halfway");
  if (completedCount >= 13) grant("course-complete");

  const finalXp = newXp + newAchievements.reduce((sum, a) => sum + a.xpValue, 0);

  const updatedProfile: UserProfile = {
    ...profile,
    xp: finalXp,
    level,
    streak,
    lastActiveDate: today,
    totalSecondsTrained: profile.totalSecondsTrained + attempt.durationSeconds,
    totalWordsTyped: profile.totalWordsTyped + Math.round(attempt.correctChars / 5),
    totalCharactersTyped: profile.totalCharactersTyped + attempt.correctChars,
    lessons: updatedLessons,
    keyStats,
    recentAttempts: [attempt, ...profile.recentAttempts].slice(0, 50),
    achievements: Array.from(existingSet),
  };

  saveProfile(updatedProfile);
  return { updatedProfile, newAchievements, xpEarned };
}

export function recordCourseChapterAttempt(
  chapterId: string,
  activityType: CourseActivityType,
  wpm: number,
  accuracy: number,
  errors: number,
  correctChars: number,
  totalChars: number,
  durationSeconds: number,
  keysMap: Record<string, { correct: number; errors: number }>
): { updatedProfile: UserProfile; xpEarned: number } {
  const profile = loadProfile();
  const today = new Date().toISOString().split("T")[0];

  // Streak update
  let streak = profile.streak;
  if (profile.lastActiveDate !== today) {
    const lastDate = new Date(profile.lastActiveDate);
    const currentDate = new Date(today);
    const diffDays = Math.round((currentDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));
    if (diffDays === 1) streak += 1;
    else if (diffDays > 1) streak = 1;
  }

  // XP computation
  const baseAttemptXp = Math.round(totalChars * 0.5);
  const accuracyMultiplier = accuracy >= 95 ? 1.5 : accuracy >= 90 ? 1.2 : 1.0;
  const xpEarned = Math.round(baseAttemptXp * accuracyMultiplier + Math.max(0, wpm * 2));
  const newXp = profile.xp + xpEarned;
  const { level } = computeLevel(newXp);

  // Chapter progress update
  const chapterProgress = profile.courseChapters[chapterId] || {
    status: "available" as const,
    completedActivities: [],
    currentActivityIndex: 0,
    bestWpm: 0,
    bestAccuracy: 0,
    stars: 0,
    attempts: 0,
  };

  const updatedAttempts = chapterProgress.attempts + 1;
  const bestWpm = Math.max(chapterProgress.bestWpm, wpm);
  const bestAccuracy = Math.max(chapterProgress.bestAccuracy, accuracy);

  let stars = chapterProgress.stars;
  if (accuracy >= 98 && wpm >= 30) stars = 3;
  else if (accuracy >= 94) stars = Math.max(stars, 2);
  else if (accuracy >= 90) stars = Math.max(stars, 1);

  const completedActivities: CourseChapterActivityType[] =
    activityType !== "result"
      ? Array.from(new Set([...chapterProgress.completedActivities, activityType]))
      : chapterProgress.completedActivities;

  // Find the chapter and determine if completed
  let isChapterComplete = false;
  let nextChapterId: string | null = null;

  for (const phase of coursePhases) {
    for (let i = 0; i < phase.chapters.length; i++) {
      if (phase.chapters[i].id === chapterId) {
        if (activityType === "mini-game" && accuracy >= 80) {
          isChapterComplete = true;
        }
        if (i + 1 < phase.chapters.length) {
          nextChapterId = phase.chapters[i + 1].id;
        }
        break;
      }
    }
  }

  const status: CourseChapterProgress["status"] = isChapterComplete
    ? "completed"
    : chapterProgress.status === "completed"
    ? "completed"
    : "in-progress";

  const updatedCourseChapters: Record<string, CourseChapterProgress> = {
    ...profile.courseChapters,
    [chapterId]: {
      ...chapterProgress,
      status,
      completedActivities,
      bestWpm,
      bestAccuracy,
      stars,
      attempts: updatedAttempts,
      lastAttemptDate: today,
    },
  };

  // Unlock next chapter if completed
  if (isChapterComplete && nextChapterId && updatedCourseChapters[nextChapterId]?.status === "locked") {
    updatedCourseChapters[nextChapterId] = {
      ...updatedCourseChapters[nextChapterId],
      status: "available",
    };
  }

  // Key stats
  const keyStats = { ...profile.keyStats };
  Object.entries(keysMap).forEach(([k, s]) => {
    const normalized = k.toLowerCase();
    const existing = keyStats[normalized] || { total: 0, correct: 0, errors: 0 };
    keyStats[normalized] = {
      total: existing.total + s.correct + s.errors,
      correct: existing.correct + s.correct,
      errors: existing.errors + s.errors,
    };
  });

  const finalXp = newXp;
  const updatedProfile: UserProfile = {
    ...profile,
    xp: finalXp,
    level,
    streak,
    lastActiveDate: today,
    totalSecondsTrained: profile.totalSecondsTrained + durationSeconds,
    totalWordsTyped: profile.totalWordsTyped + Math.round(correctChars / 5),
    totalCharactersTyped: profile.totalCharactersTyped + correctChars,
    courseChapters: updatedCourseChapters,
    keyStats,
    recentAttempts: [
      {
        id: `${Date.now()}`,
        lessonNumber: 0,
        activityType,
        wpm,
        accuracy,
        errors,
        correctChars,
        totalChars,
        durationSeconds,
        timestamp: new Date().toISOString(),
      },
      ...profile.recentAttempts,
    ].slice(0, 50),
    achievements: profile.achievements,
  };

  saveProfile(updatedProfile);
  return { updatedProfile, xpEarned };
}
