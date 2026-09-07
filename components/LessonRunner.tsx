"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { VirtualKeyboard } from "./VirtualKeyboard";
import { HandGuide } from "./HandGuide";
import { TypingGame } from "./TypingGame";
import { sound } from "@/lib/audio";
import { recordAttemptAndUpdateProfile } from "@/lib/storage";
import { useAutoScrollPrompt } from "@/lib/useAutoScrollPrompt";
import type { ActivityType, Lesson, TypingAttemptRecord, UserProfile, UserSettings } from "@/lib/types";

type LessonRunnerProps = {
  lesson: Lesson;
  initialActivityIndex?: number;
  settings: UserSettings;
  onExit: () => void;
  onLessonCompleted: (updatedProfile: UserProfile, attempt: TypingAttemptRecord) => void;
  onNextLesson?: () => void;
};

const ACTIVITIES_FLOW: { type: ActivityType; name: string; icon: string }[] = [
  { type: "tips", name: "1. Learning Tips", icon: "💡" },
  { type: "new-keys", name: "2. New Keys", icon: "⌨️" },
  { type: "warmup", name: "3. Warm-up", icon: "🔥" },
  { type: "words", name: "4. Word Drill", icon: "📝" },
  { type: "sentences", name: "5. Sentence Drill", icon: "💬" },
  { type: "paragraph", name: "6. Paragraph", icon: "📄" },
  { type: "interactive", name: "7. Interactive", icon: "⚡" },
  { type: "game", name: "8. Mini-Game", icon: "🎮" },
  { type: "test", name: "9. Skills Test", icon: "🏆" },
  { type: "result", name: "10. Completion", icon: "⭐" },
];

export function LessonRunner({
  lesson,
  initialActivityIndex = 0,
  settings,
  onExit,
  onLessonCompleted,
  onNextLesson,
}: LessonRunnerProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(initialActivityIndex);
  const currentActivity = ACTIVITIES_FLOW[currentStepIndex];

  // Completed Test Results
  const [finalAttempt, setFinalAttempt] = useState<TypingAttemptRecord | null>(null);
  const [earnedXp, setEarnedXp] = useState(0);

  const goToNextActivity = () => {
    if (currentStepIndex < ACTIVITIES_FLOW.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  const handleTestFinished = (attempt: TypingAttemptRecord, profile: UserProfile, xp: number) => {
    setFinalAttempt(attempt);
    setEarnedXp(xp);
    onLessonCompleted(profile, attempt);
    setCurrentStepIndex(ACTIVITIES_FLOW.length - 1);
  };

  return (
    <div className="lesson-runner-container">
      {/* Top Header Bar */}
      <header className="runner-header">
        <div className="runner-header-left">
          <button type="button" className="btn-back" onClick={onExit} aria-label="Exit to Dashboard">
            ← Exit Lesson
          </button>
          <div className="runner-lesson-meta">
            <span className="lesson-badge">{lesson.eyebrow}</span>
            <h1 className="lesson-title">{lesson.title}</h1>
          </div>
        </div>
        <div className="runner-header-right">
          <div className="runner-chapter-progress">
            <div className="runner-progress-labels">
              <span className="progress-step-text">Step {currentStepIndex + 1} of {ACTIVITIES_FLOW.length}</span>
              <span className="progress-percent-text">
                {Math.round((currentStepIndex / (ACTIVITIES_FLOW.length - 1)) * 100)}%
              </span>
            </div>
            <div className="chapter-progress-track">
              <div
                className="chapter-progress-fill fill-in-progress"
                style={{ width: `${Math.round((currentStepIndex / (ACTIVITIES_FLOW.length - 1)) * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* 10-Step Activity Navigation Bar */}
      <nav className="activity-stepper" aria-label="Lesson Activities Progression">
        {ACTIVITIES_FLOW.map((act, index) => {
          const isActive = index === currentStepIndex;
          const isDone = index < currentStepIndex;
          return (
            <button
              key={act.type}
              type="button"
              className={`stepper-tab ${isActive ? "tab-active" : ""} ${isDone ? "tab-done" : ""}`}
              onClick={() => setCurrentStepIndex(index)}
            >
              <span className="tab-icon">{act.icon}</span>
              <span className="tab-name">{act.name}</span>
            </button>
          );
        })}
      </nav>

      {/* Main Activity Work Area */}
      <main className="runner-main">
        {/* ACTIVITY 1: Learning Tips */}
        {currentActivity.type === "tips" && (
          <div className="activity-card tips-view">
            <div className="activity-header">
              <span className="activity-eyebrow">Activity 1 of 10</span>
              <h2>Ergonomics & Learning Tips</h2>
              <p className="activity-sub">
                Follow these core habits to build effortless speed and protect your hands.
              </p>
            </div>
            <div className="tips-grid">
              {lesson.learningTips.map((tip, idx) => (
                <div key={idx} className="tip-card">
                  <span className="tip-icon">{tip.icon || "💡"}</span>
                  <div className="tip-content">
                    <h3>{tip.title}</h3>
                    <p>{tip.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="activity-footer">
              <button type="button" className="btn-primary-lg" onClick={goToNextActivity}>
                Start Key Training →
              </button>
            </div>
          </div>
        )}

        {/* ACTIVITY 2: New Keys Guided Walkthrough */}
        {currentActivity.type === "new-keys" && (
          <NewKeysActivity
            key={currentStepIndex}
            lesson={lesson}
            settings={settings}
            onComplete={goToNextActivity}
          />
        )}

        {/* ACTIVITIES 3, 4, 5, 6, 7: Drills */}
        {(currentActivity.type === "warmup" ||
          currentActivity.type === "words" ||
          currentActivity.type === "sentences" ||
          currentActivity.type === "paragraph" ||
          currentActivity.type === "interactive") && (
          <GenericDrillActivity
            key={currentStepIndex}
            activity={currentActivity}
            lesson={lesson}
            settings={settings}
            onComplete={goToNextActivity}
          />
        )}

        {/* ACTIVITY 8: Mini-Game */}
        {currentActivity.type === "game" && (
          <div className="activity-card game-wrapper-view">
            <TypingGame
              config={lesson.miniGame}
              onFinish={() => {
                goToNextActivity();
              }}
              onExit={goToNextActivity}
            />
          </div>
        )}

        {/* ACTIVITY 9: Skills Test */}
        {currentActivity.type === "test" && (
          <SkillsTestActivity
            key={currentStepIndex}
            lesson={lesson}
            settings={settings}
            onTestComplete={handleTestFinished}
          />
        )}

        {/* ACTIVITY 10: Lesson Completion Results Screen */}
        {currentActivity.type === "result" && (
          <div className="activity-card result-view">
            <div className="celebration-hero">
              <span className="celebration-icon">🎓</span>
              <h2>{finalAttempt && finalAttempt.accuracy >= 90 ? "Lesson Passed!" : "Practice Complete"}</h2>
              <p className="celebration-subtitle">
                {finalAttempt && finalAttempt.accuracy >= 90
                  ? `Outstanding work! You have completed Lesson ${lesson.number}: ${lesson.title}.`
                  : "Good effort! Practice this lesson once more with calm rhythm to unlock the next level."}
              </p>

              {/* Star Rating Display */}
              <div className="stars-earned">
                {[1, 2, 3].map((star) => {
                  const isEarned =
                    finalAttempt &&
                    ((star === 1 && finalAttempt.accuracy >= 90) ||
                      (star === 2 && finalAttempt.accuracy >= 94) ||
                      (star === 3 && finalAttempt.accuracy >= 98 && finalAttempt.wpm >= 25));
                  return (
                    <span key={star} className={`star-badge ${isEarned ? "star-gold" : "star-dim"}`}>
                      ★
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Metrics Breakdown Grid */}
            <div className="result-stats-card-grid">
              <div className="stat-card">
                <span className="sc-label">Net Speed</span>
                <strong className="sc-val">{finalAttempt?.wpm ?? 0} <small>WPM</small></strong>
              </div>
              <div className="stat-card">
                <span className="sc-label">Accuracy</span>
                <strong className="sc-val">{finalAttempt?.accuracy ?? 100}%</strong>
              </div>
              <div className="stat-card">
                <span className="sc-label">Errors</span>
                <strong className="sc-val">{finalAttempt?.errors ?? 0}</strong>
              </div>
              <div className="stat-card">
                <span className="sc-label">XP Earned</span>
                <strong className="sc-val text-primary">+{earnedXp} XP</strong>
              </div>
            </div>

            {/* Actions */}
            <div className="result-action-buttons">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setCurrentStepIndex(1)}
              >
                Replay Lesson 🔄
              </button>
              {lesson.number < 13 && onNextLesson && (
                <button type="button" className="btn-primary-lg" onClick={onNextLesson}>
                  Continue to Lesson {lesson.number + 1} →
                </button>
              )}
              <button type="button" className="btn-secondary" onClick={onExit}>
                Back to Course Dashboard
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// --------------------------------------------------------------------------
// Sub-Component: New Keys Guided Activity
// --------------------------------------------------------------------------
function NewKeysActivity({
  lesson,
  settings,
  onComplete,
}: {
  lesson: Lesson;
  settings: UserSettings;
  onComplete: () => void;
}) {
  const [subIndex, setSubIndex] = useState(0);
  const currentKey = lesson.newKeys[subIndex]?.key || "a";
  const [targetText, setTargetText] = useState(`${currentKey} ${currentKey} ${currentKey}`);
  const [input, setInput] = useState("");
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const [isDone, setIsDone] = useState(false);
  const promptRef = useAutoScrollPrompt(input.length);

  const handleKeyPress = useCallback(
    (key: string) => {
      if (isDone) return;
      setPressedKey(key);
      setTimeout(() => setPressedKey(null), 120);

      if (key === "Backspace") {
        if (settings.backspaceEnabled && input.length > 0) {
          setInput((prev) => prev.slice(0, -1));
        }
        return;
      }

      if (key.length !== 1) return;

      const expected = targetText[input.length];
      if (!expected) return;

      if (key === expected) {
        sound.playKey(key === " ");
      } else {
        sound.playError();
      }

      const next = input + key;
      setInput(next);

      if (next.length >= targetText.length) {
        sound.playSuccess();
        const nextSub = subIndex + 1;
        if (nextSub < lesson.newKeys.length) {
          setSubIndex(nextSub);
          const nextKeyChar = lesson.newKeys[nextSub].key;
          setInput("");
          setTargetText(`${nextKeyChar} ${nextKeyChar} ${nextKeyChar}`);
        } else {
          setIsDone(true);
        }
      }
    },
    [isDone, input, targetText, settings.backspaceEnabled, subIndex, lesson.newKeys]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.key === "Tab") {
        e.preventDefault();
        return;
      }
      if (e.key === "Backspace" || e.key.length === 1) {
        e.preventDefault();
        handleKeyPress(e.key);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleKeyPress]);

  const activeChar = targetText[input.length];

  return (
    <div className="activity-card new-keys-view">
      <div className="activity-header">
        <span className="activity-eyebrow">Activity 2 of 10</span>
        <h2>Meet Your New Keys</h2>
        <p className="activity-sub">
          Key {subIndex + 1} of {lesson.newKeys.length}: Type the sequence below to lock in muscle memory.
        </p>
      </div>

      {lesson.newKeys[subIndex] && (
        <div className="current-key-highlight">
          <div className="key-badge-lg">{lesson.newKeys[subIndex].key.toUpperCase()}</div>
          <div className="key-info">
            <h3>Finger: {lesson.newKeys[subIndex].finger}</h3>
            <p>{lesson.newKeys[subIndex].tip}</p>
          </div>
        </div>
      )}

      {/* Real-time Typing Progress Bar */}
      <div className="drill-live-progress-container">
        <div className="drill-live-progress-header">
          <span className="drill-progress-label">Typing Progress</span>
          <span className="drill-progress-stats">
            <strong>{targetText.length > 0 ? Math.round((Math.min(input.length, targetText.length) / targetText.length) * 100) : 0}%</strong> ({Math.min(input.length, targetText.length)} / {targetText.length} chars)
          </span>
        </div>
        <div className="chapter-progress-track">
          <div
            className="chapter-progress-fill fill-drill-live"
            style={{
              width: `${targetText.length > 0 ? Math.round((Math.min(input.length, targetText.length) / targetText.length) * 100) : 0}%`,
            }}
          />
        </div>
      </div>

      <div className="prompt-display-box" ref={promptRef}>
        <div className="char-stream">
          {targetText.split("").map((c, i) => {
            let cls = "char-pending";
            if (i < input.length) {
              cls = input[i] === c ? "char-correct" : "char-wrong";
            } else if (i === input.length) {
              cls = "char-current";
            }
            return (
              <span key={i} className={`char-node ${cls}`}>
                {c === " " ? "\u00A0" : c}
              </span>
            );
          })}
        </div>
      </div>

      {settings.showHands && <HandGuide activeKey={activeChar} />}

      <VirtualKeyboard
        activeKey={activeChar}
        targetKeys={lesson.targetKeys}
        pressedKey={pressedKey}
        onKeyPress={handleKeyPress}
        theme={settings.keyboardTheme}
      />

      {isDone && (
        <div className="activity-success-banner">
          <p>🎉 All new keys practiced! Ready for warm-ups.</p>
          <button type="button" className="btn-primary" onClick={onComplete}>
            Proceed to Warm-up →
          </button>
        </div>
      )}
    </div>
  );
}

// --------------------------------------------------------------------------
// Sub-Component: Generic Typing Drill Activity (Warmup, Words, Sentences, etc.)
// --------------------------------------------------------------------------
function GenericDrillActivity({
  activity,
  lesson,
  settings,
  onComplete,
}: {
  activity: { type: ActivityType; name: string };
  lesson: Lesson;
  settings: UserSettings;
  onComplete: () => void;
}) {
  const getPrompt = () => {
    if (activity.type === "warmup") return lesson.warmups.join(" ");
    if (activity.type === "words") return lesson.wordDrill.slice(0, 10).join(" ");
    if (activity.type === "sentences") return lesson.sentenceDrill.slice(0, 3).join(" ");
    if (activity.type === "paragraph") return lesson.paragraphDrill[0] || lesson.sentenceDrill.join(" ");
    return lesson.interactivePrompts[0] || lesson.wordDrill.join(" ");
  };

  const targetText = getPrompt();
  const [input, setInput] = useState("");
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const [keyMistakes, setKeyMistakes] = useState<Record<number, boolean>>({});
  const keyStatsMap = useRef<Record<string, { correct: number; errors: number }>>({});
  const [isDone, setIsDone] = useState(false);
  const promptRef = useAutoScrollPrompt(input.length);

  useEffect(() => {
    if (!startedAt || isDone) return;
    const timer = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startedAt) / 1000));
    }, 250);
    return () => clearInterval(timer);
  }, [startedAt, isDone]);

  const totalChars = input.length;
  const errorCount = Object.keys(keyMistakes).length;
  const correctChars = Math.max(0, totalChars - errorCount);
  const accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;
  const effectiveSeconds = Math.max(1, elapsed);
  const wpm = Math.round((correctChars / 5 / effectiveSeconds) * 60);

  const activeChar = targetText[input.length];

  const handleKeyPress = useCallback(
    (key: string) => {
      if (isDone) return;
      setPressedKey(key);
      setTimeout(() => setPressedKey(null), 120);

      if (key === "Backspace") {
        if (settings.backspaceEnabled && input.length > 0) {
          setInput((prev) => prev.slice(0, -1));
        }
        return;
      }

      if (key.length !== 1) return;

      const now = Date.now();
      if (!startedAt) setStartedAt(now);

      const expected = targetText[input.length];
      if (!expected) return;

      const isCorrect = key === expected;
      const normalized = expected.toLowerCase();

      if (!keyStatsMap.current[normalized]) {
        keyStatsMap.current[normalized] = { correct: 0, errors: 0 };
      }

      if (isCorrect) {
        keyStatsMap.current[normalized].correct += 1;
        sound.playKey(key === " ");
      } else {
        keyStatsMap.current[normalized].errors += 1;
        setKeyMistakes((prev) => ({ ...prev, [input.length]: true }));
        sound.playError();
      }

      const next = input + key;
      setInput(next);

      if (next.length >= targetText.length) {
        setIsDone(true);
        sound.playSuccess();
        const record: TypingAttemptRecord = {
          id: `${Date.now()}`,
          lessonNumber: lesson.number,
          activityType: activity.type,
          wpm,
          accuracy,
          errors: errorCount,
          correctChars,
          totalChars,
          durationSeconds: effectiveSeconds,
          timestamp: new Date().toISOString(),
        };
        recordAttemptAndUpdateProfile(record, keyStatsMap.current);
      }
    },
    [
      isDone,
      startedAt,
      targetText,
      input,
      settings.backspaceEnabled,
      lesson.number,
      activity.type,
      wpm,
      accuracy,
      errorCount,
      correctChars,
      totalChars,
      effectiveSeconds,
    ]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.key === "Tab") {
        e.preventDefault();
        return;
      }
      if (e.key === "Backspace" || e.key.length === 1) {
        e.preventDefault();
        handleKeyPress(e.key);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleKeyPress]);

  return (
    <div className="activity-card typing-drill-view">
      <div className="activity-header">
        <span className="activity-eyebrow">{activity.name}</span>
        <h2>
          {activity.type === "warmup" && "Muscle Memory Warm-up"}
          {activity.type === "words" && "Structured Word Drill"}
          {activity.type === "sentences" && "Sentence Flow Practice"}
          {activity.type === "paragraph" && "Continuous Paragraph Practice"}
          {activity.type === "interactive" && "Interactive Mastery Exercise"}
        </h2>
        <p className="activity-sub">
          Focus on steady rhythm and 95%+ accuracy. Speed follows accuracy.
        </p>
      </div>

      {/* Real-time Typing Progress Bar */}
      <div className="drill-live-progress-container">
        <div className="drill-live-progress-header">
          <span className="drill-progress-label">Typing Progress</span>
          <span className="drill-progress-stats">
            <strong>{targetText.length > 0 ? Math.round((Math.min(input.length, targetText.length) / targetText.length) * 100) : 0}%</strong> ({Math.min(input.length, targetText.length)} / {targetText.length} chars)
          </span>
        </div>
        <div className="chapter-progress-track">
          <div
            className="chapter-progress-fill fill-drill-live"
            style={{
              width: `${targetText.length > 0 ? Math.round((Math.min(input.length, targetText.length) / targetText.length) * 100) : 0}%`,
            }}
          />
        </div>
      </div>

      <div className="prompt-display-box" ref={promptRef}>
        <div className="char-stream">
          {targetText.split("").map((c, i) => {
            let cls = "char-pending";
            if (i < input.length) {
              cls = keyMistakes[i] ? "char-wrong" : "char-correct";
            } else if (i === input.length) {
              cls = "char-current";
            }
            return (
              <span key={i} className={`char-node ${cls}`}>
                {c === " " ? "\u00A0" : c}
              </span>
            );
          })}
        </div>
      </div>

      {settings.showHands && <HandGuide activeKey={activeChar} />}

      <VirtualKeyboard
        activeKey={activeChar}
        targetKeys={lesson.targetKeys}
        pressedKey={pressedKey}
        onKeyPress={handleKeyPress}
        theme={settings.keyboardTheme}
      />

      {isDone && (
        <div className="activity-success-banner">
          <div className="success-stats">
            <span>WPM: <strong>{wpm}</strong></span>
            <span>Accuracy: <strong>{accuracy}%</strong></span>
          </div>
          <button type="button" className="btn-primary" onClick={onComplete}>
            Next Activity →
          </button>
        </div>
      )}
    </div>
  );
}

// --------------------------------------------------------------------------
// Sub-Component: Skills Test Activity
// --------------------------------------------------------------------------
function SkillsTestActivity({
  lesson,
  settings,
  onTestComplete,
}: {
  lesson: Lesson;
  settings: UserSettings;
  onTestComplete: (record: TypingAttemptRecord, profile: UserProfile, xp: number) => void;
}) {
  const targetText = lesson.skillsTest.prompt;
  const [input, setInput] = useState("");
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(lesson.skillsTest.durationSeconds);
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const [keyMistakes, setKeyMistakes] = useState<Record<number, boolean>>({});
  const keyStatsMap = useRef<Record<string, { correct: number; errors: number }>>({});
  const [isDone, setIsDone] = useState(false);
  const promptRef = useAutoScrollPrompt(input.length);

  const finishTest = useCallback(() => {
    if (isDone) return;
    setIsDone(true);

    const totalChars = input.length;
    const errors = Object.keys(keyMistakes).length;
    const correctChars = Math.max(0, totalChars - errors);
    const accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;
    const elapsedSec = Math.max(1, lesson.skillsTest.durationSeconds - timeLeft);
    const wpm = Math.round((correctChars / 5 / elapsedSec) * 60);

    const record: TypingAttemptRecord = {
      id: `${Date.now()}`,
      lessonNumber: lesson.number,
      activityType: "test",
      wpm,
      accuracy,
      errors,
      correctChars,
      totalChars,
      durationSeconds: elapsedSec,
      timestamp: new Date().toISOString(),
    };

    const { updatedProfile, xpEarned } = recordAttemptAndUpdateProfile(record, keyStatsMap.current);
    sound.playLevelUp();
    onTestComplete(record, updatedProfile, xpEarned);
  }, [isDone, input.length, keyMistakes, lesson.skillsTest.durationSeconds, lesson.number, timeLeft, onTestComplete]);

  useEffect(() => {
    if (!startedAt || isDone) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          finishTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [startedAt, isDone, finishTest]);

  const activeChar = targetText[input.length];

  const handleKeyPress = useCallback(
    (key: string) => {
      if (isDone) return;
      setPressedKey(key);
      setTimeout(() => setPressedKey(null), 120);

      if (key === "Backspace") {
        if (settings.backspaceEnabled && input.length > 0) {
          setInput((prev) => prev.slice(0, -1));
        }
        return;
      }

      if (key.length !== 1) return;

      const now = Date.now();
      if (!startedAt) setStartedAt(now);

      const expected = targetText[input.length];
      if (!expected) return;

      const isCorrect = key === expected;
      const normalized = expected.toLowerCase();

      if (!keyStatsMap.current[normalized]) {
        keyStatsMap.current[normalized] = { correct: 0, errors: 0 };
      }

      if (isCorrect) {
        keyStatsMap.current[normalized].correct += 1;
        sound.playKey(key === " ");
      } else {
        keyStatsMap.current[normalized].errors += 1;
        setKeyMistakes((prev) => ({ ...prev, [input.length]: true }));
        sound.playError();
      }

      const next = input + key;
      setInput(next);

      if (next.length >= targetText.length) {
        finishTest();
      }
    },
    [isDone, startedAt, targetText, input, settings.backspaceEnabled, finishTest]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.key === "Tab") {
        e.preventDefault();
        return;
      }
      if (e.key === "Backspace" || e.key.length === 1) {
        e.preventDefault();
        handleKeyPress(e.key);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleKeyPress]);

  return (
    <div className="activity-card test-view">
      <div className="activity-header">
        <span className="activity-eyebrow">Official Lesson Skills Test</span>
        <h2>{lesson.skillsTest.title}</h2>
        <div className="test-goals-pill">
          <span>Goal: {lesson.skillsTest.targetWpm} WPM</span>
          <span>Min Accuracy: {lesson.skillsTest.minAccuracy}%</span>
          <span>Time Remaining: {timeLeft}s</span>
        </div>
      </div>

      {/* Real-time Typing Progress Bar */}
      <div className="drill-live-progress-container">
        <div className="drill-live-progress-header">
          <span className="drill-progress-label">Test Completion</span>
          <span className="drill-progress-stats">
            <strong>{targetText.length > 0 ? Math.round((Math.min(input.length, targetText.length) / targetText.length) * 100) : 0}%</strong> ({Math.min(input.length, targetText.length)} / {targetText.length} chars)
          </span>
        </div>
        <div className="chapter-progress-track">
          <div
            className="chapter-progress-fill fill-drill-live"
            style={{
              width: `${targetText.length > 0 ? Math.round((Math.min(input.length, targetText.length) / targetText.length) * 100) : 0}%`,
            }}
          />
        </div>
      </div>

      <div className="prompt-display-box test-prompt" ref={promptRef}>
        <div className="char-stream">
          {targetText.split("").map((c, i) => {
            let cls = "char-pending";
            if (i < input.length) {
              cls = keyMistakes[i] ? "char-wrong" : "char-correct";
            } else if (i === input.length) {
              cls = "char-current";
            }
            return (
              <span key={i} className={`char-node ${cls}`}>
                {c === " " ? "\u00A0" : c}
              </span>
            );
          })}
        </div>
      </div>

      {settings.showHands && <HandGuide activeKey={activeChar} />}

      <VirtualKeyboard
        activeKey={activeChar}
        targetKeys={lesson.targetKeys}
        pressedKey={pressedKey}
        onKeyPress={handleKeyPress}
        theme={settings.keyboardTheme}
      />
    </div>
  );
}
