export type ActivityType =
  | 'tips'
  | 'new-keys'
  | 'warmup'
  | 'words'
  | 'sentences'
  | 'paragraph'
  | 'interactive'
  | 'game'
  | 'test'
  | 'result';

export type CourseActivityType =
  | 'word-drill'
  | 'sentence-drill'
  | 'paragraph-drill'
  | 'mini-game'
  | 'result';

export type LearningTip = {
  title: string;
  text: string;
  icon?: string;
};

export type NewKeyIntro = {
  key: string;
  finger: string;
  hand: 'left' | 'right' | 'both';
  tip: string;
  row: 'home' | 'top' | 'bottom' | 'number';
};

export type MiniGameConfig = {
  id: string;
  title: string;
  description: string;
  words: string[];
  speed: number;
  durationSeconds: number;
  bonusMultiplier: number;
};

export type SkillsTestConfig = {
  title: string;
  prompt: string;
  targetWpm: number;
  minAccuracy: number;
  durationSeconds: number;
};

export type LessonActivity = {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
};

export type Lesson = {
  id: string;
  number: number;
  title: string;
  eyebrow: string;
  description: string;
  targetKeys: string[];
  fingerFocus: string;
  learningTips: LearningTip[];
  newKeys: NewKeyIntro[];
  warmups: string[];
  wordDrill: string[];
  sentenceDrill: string[];
  paragraphDrill: string[];
  interactivePrompts: string[];
  miniGame: MiniGameConfig;
  skillsTest: SkillsTestConfig;
};

export type LessonStatus = 'locked' | 'available' | 'in-progress' | 'completed';

export type LessonProgress = {
  status: LessonStatus;
  completedActivities: ActivityType[];
  currentActivityIndex: number;
  bestWpm: number;
  bestAccuracy: number;
  stars: number;
  attempts: number;
  lastAttemptDate?: string;
};

export type KeyStat = {
  total: number;
  correct: number;
  errors: number;
};

export type TypingAttemptRecord = {
  id: string;
  lessonNumber: number;
  activityType: ActivityType | CourseActivityType;
  wpm: number;
  accuracy: number;
  errors: number;
  correctChars: number;
  totalChars: number;
  durationSeconds: number;
  timestamp: string;
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  xpValue: number;
};

export type UserSettings = {
  soundEnabled: boolean;
  soundVolume: number;
  soundType: 'mechanical' | 'soft' | 'typewriter';
  showHands: boolean;
  keyboardTheme: 'light' | 'dark' | 'blue';
  fontSize: 'small' | 'medium' | 'large';
  backspaceEnabled: boolean;
};

export type UserProfile = {
  xp: number;
  level: number;
  streak: number;
  lastActiveDate: string;
  totalSecondsTrained: number;
  totalWordsTyped: number;
  totalCharactersTyped: number;
  lessons: Record<number, LessonProgress>;
  courseChapters: Record<string, CourseChapterProgress>;
  keyStats: Record<string, KeyStat>;
  recentAttempts: TypingAttemptRecord[];
  achievements: string[];
  settings: UserSettings;
};

export type FingerMapping = {
  key: string;
  hand: 'left' | 'right' | 'both';
  finger: 'pinky' | 'ring' | 'middle' | 'index' | 'thumb';
  fingerName: string;
  color: string;
};

// ── Course (Phase-based learning) ────────────────────────────────────────────

export type CourseChapterActivityType =
  | 'word-drill'
  | 'sentence-drill'
  | 'paragraph-drill'
  | 'mini-game';

export type CourseChapter = {
  id: string;
  phaseNumber: number;
  chapterNumber: number;
  title: string;
  description: string;
  targetKeys: string[];
  wordDrill: string[];
  sentenceDrill: string[];
  paragraphDrill: string[];
  miniGameWords: string[];
  miniGameTitle: string;
  miniGameDescription: string;
};

export type CoursePhase = {
  number: number;
  title: string;
  description: string;
  newKeys: string[];
  allKeys: string[];
  chapters: CourseChapter[];
};

export type CourseChapterProgress = {
  status: LessonStatus;
  completedActivities: CourseChapterActivityType[];
  currentActivityIndex: number;
  bestWpm: number;
  bestAccuracy: number;
  stars: number;
  attempts: number;
  lastAttemptDate?: string;
};
