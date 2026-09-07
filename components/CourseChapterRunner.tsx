"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { VirtualKeyboard } from "./VirtualKeyboard";
import { HandGuide } from "./HandGuide";
import { TypingGame } from "./TypingGame";
import { sound } from "@/lib/audio";
import { recordCourseChapterAttempt } from "@/lib/storage";
import { useAutoScrollPrompt } from "@/lib/useAutoScrollPrompt";
import type { CourseChapter, CourseActivityType, UserProfile, UserSettings } from "@/lib/types";

type CourseChapterRunnerProps = {
  chapter: CourseChapter;
  phaseNumber: number;
  settings: UserSettings;
  onExit: () => void;
  onChapterCompleted: (updatedProfile: UserProfile) => void;
  onNextChapter?: () => void;
};

const ACTIVITIES_FLOW: { type: CourseActivityType; name: string; icon: string }[] = [
  { type: "word-drill", name: "1. Word Drill", icon: "📝" },
  { type: "sentence-drill", name: "2. Sentence Drill", icon: "💬" },
  { type: "paragraph-drill", name: "3. Paragraph Drill", icon: "📄" },
  { type: "mini-game", name: "4. Mini-Game", icon: "🎮" },
  { type: "result", name: "5. Results", icon: "⭐" },
];

export function CourseChapterRunner({
  chapter,
  phaseNumber,
  settings,
  onExit,
  onChapterCompleted,
  onNextChapter,
}: CourseChapterRunnerProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const currentActivity = ACTIVITIES_FLOW[currentStepIndex];

  const [finalStats, setFinalStats] = useState<{ wpm: number; accuracy: number } | null>(null);

  const goToNextActivity = () => {
    if (currentStepIndex < ACTIVITIES_FLOW.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  const handleGameFinished = (score: number, accuracy: number, completed: boolean) => {
    const { updatedProfile } = recordCourseChapterAttempt(
      chapter.id,
      "mini-game",
      score,
      accuracy,
      0,
      0,
      0,
      0,
      {}
    );
    if (completed) {
      onChapterCompleted(updatedProfile);
    }
    setFinalStats({ wpm: score, accuracy });
    goToNextActivity();
  };

  return (
    <div className="lesson-runner-container">
      {/* Top Header Bar */}
      <header className="runner-header">
        <div className="runner-header-left">
          <button type="button" className="btn-back" onClick={onExit} aria-label="Exit to Course">
            ← Exit Chapter
          </button>
          <div className="runner-lesson-meta">
            <span className="lesson-badge">Phase {phaseNumber} — Ch {chapter.chapterNumber}</span>
            <h1 className="lesson-title">{chapter.title}</h1>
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

      {/* Activity Navigation Bar */}
      <nav className="activity-stepper" aria-label="Chapter Activities Progression">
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
        {/* WORD DRILL */}
        {currentActivity.type === "word-drill" && (
          <CourseDrillActivity
            key={`word-${currentStepIndex}`}
            activityName="Word Drill"
            activityType="word-drill"
            textContent={chapter.wordDrill.join(" ")}
            targetKeys={chapter.targetKeys}
            chapterId={chapter.id}
            settings={settings}
            onComplete={goToNextActivity}
          />
        )}

        {/* SENTENCE DRILL */}
        {currentActivity.type === "sentence-drill" && (
          <CourseDrillActivity
            key={`sent-${currentStepIndex}`}
            activityName="Sentence Drill"
            activityType="sentence-drill"
            textContent={chapter.sentenceDrill.join(" ")}
            targetKeys={chapter.targetKeys}
            chapterId={chapter.id}
            settings={settings}
            onComplete={goToNextActivity}
          />
        )}

        {/* PARAGRAPH DRILL */}
        {currentActivity.type === "paragraph-drill" && (
          <CourseDrillActivity
            key={`para-${currentStepIndex}`}
            activityName="Paragraph Drill"
            activityType="paragraph-drill"
            textContent={chapter.paragraphDrill.join(" ")}
            targetKeys={chapter.targetKeys}
            chapterId={chapter.id}
            settings={settings}
            onComplete={goToNextActivity}
          />
        )}

        {/* MINI-GAME */}
        {currentActivity.type === "mini-game" && (
          <div className="activity-card game-wrapper-view">
            <TypingGame
              config={{
                id: `game-${chapter.id}`,
                title: chapter.miniGameTitle,
                description: chapter.miniGameDescription,
                words: chapter.miniGameWords,
                speed: 1.0 + phaseNumber * 0.1,
                durationSeconds: 45,
                bonusMultiplier: 1.0 + phaseNumber * 0.1,
              }}
              onFinish={handleGameFinished}
              onExit={() => handleGameFinished(0, 0, false)}
            />
          </div>
        )}

        {/* RESULT */}
        {currentActivity.type === "result" && (
          <div className="activity-card result-view">
            <div className="celebration-hero">
              <span className="celebration-icon">🎓</span>
              <h2>Chapter Complete!</h2>
              <p className="celebration-subtitle">
                You have completed Phase {phaseNumber}, Chapter {chapter.chapterNumber}: {chapter.title}.
              </p>
              {finalStats && (
                <div className="success-stats" style={{ marginTop: "16px", justifyContent: "center" }}>
                  <span>Accuracy: <strong>{finalStats.accuracy}%</strong></span>
                </div>
              )}
            </div>

            <div className="result-action-buttons">
              {onNextChapter && (
                <button type="button" className="btn-primary-lg" onClick={onNextChapter}>
                  Continue to Next Chapter →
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

// ── Sub-Component: Course Drill Activity ─────────────────────────────────────
function CourseDrillActivity({
  activityName,
  activityType,
  textContent,
  targetKeys,
  chapterId,
  settings,
  onComplete,
}: {
  activityName: string;
  activityType: CourseActivityType;
  textContent: string;
  targetKeys: string[];
  chapterId: string;
  settings: UserSettings;
  onComplete: () => void;
}) {
  const targetText = textContent;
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
        recordCourseChapterAttempt(
          chapterId,
          activityType,
          wpm,
          accuracy,
          errorCount,
          correctChars,
          totalChars,
          effectiveSeconds,
          keyStatsMap.current
        );
      }
    },
    [
      isDone,
      startedAt,
      targetText,
      input,
      settings.backspaceEnabled,
      chapterId,
      activityType,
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
        <span className="activity-eyebrow">{activityName}</span>
        <h2>
          {activityType === "word-drill" && "Structured Word Drill"}
          {activityType === "sentence-drill" && "Sentence Flow Practice"}
          {activityType === "paragraph-drill" && "Continuous Paragraph Practice"}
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
        targetKeys={targetKeys}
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
