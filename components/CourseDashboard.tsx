"use client";

import React, { useState } from "react";
import { lessonsData, COURSE_TITLE, COURSE_DESCRIPTION } from "@/lib/lessonsData";
import type { ActivityType, Lesson, LessonProgress, UserProfile } from "@/lib/types";

type CourseDashboardProps = {
  profile: UserProfile;
  onStartLesson: (lesson: Lesson, activityIndex?: number) => void;
};

const ACTIVITY_LABELS: { id: ActivityType; label: string; icon: string }[] = [
  { id: "tips", label: "1. Learning Tips", icon: "💡" },
  { id: "new-keys", label: "2. New Keys", icon: "⌨️" },
  { id: "warmup", label: "3. Warm-up Drill", icon: "🔥" },
  { id: "words", label: "4. Word Drill", icon: "📝" },
  { id: "sentences", label: "5. Sentence Drill", icon: "💬" },
  { id: "paragraph", label: "6. Paragraph Drill", icon: "📄" },
  { id: "interactive", label: "7. Interactive Exercise", icon: "⚡" },
  { id: "game", label: "8. Typing Mini-Game", icon: "🎮" },
  { id: "test", label: "9. Skills Test", icon: "🏆" },
  { id: "result", label: "10. Completion & Results", icon: "⭐" },
];

export function CourseDashboard({ profile, onStartLesson }: CourseDashboardProps) {
  // Determine initially active lesson (first available or in-progress)
  const [selectedLessonNum, setSelectedLessonNum] = useState<number>(() => {
    for (let i = 1; i <= 13; i++) {
      const st = profile.lessons[i]?.status;
      if (st === "available" || st === "in-progress") return i;
    }
    return 1;
  });

  const selectedLesson = lessonsData.find((l) => l.number === selectedLessonNum) || lessonsData[0];
  const lessonProgress: LessonProgress = profile.lessons[selectedLessonNum] || {
    status: selectedLessonNum === 1 ? "available" : "locked",
    completedActivities: [],
    currentActivityIndex: 0,
    bestWpm: 0,
    bestAccuracy: 0,
    stars: 0,
    attempts: 0,
  };

  // Course aggregate metrics
  const completedLessonsCount = Object.values(profile.lessons).filter(
    (l: LessonProgress) => l.status === "completed"
  ).length;
  const courseProgressPercent = Math.round((completedLessonsCount / 13) * 100);

  const completedLessonsWithStats = Object.values(profile.lessons).filter((l: LessonProgress) => l.attempts > 0);
  const avgWpm =
    completedLessonsWithStats.length > 0
      ? Math.round(
          completedLessonsWithStats.reduce((sum: number, l: LessonProgress) => sum + l.bestWpm, 0) /
            completedLessonsWithStats.length
        )
      : 0;

  const avgAccuracy =
    completedLessonsWithStats.length > 0
      ? Math.round(
          completedLessonsWithStats.reduce((sum: number, l: LessonProgress) => sum + l.bestAccuracy, 0) /
            completedLessonsWithStats.length
        )
      : 100;

  const isLocked = lessonProgress.status === "locked";
  const isCompleted = lessonProgress.status === "completed";

  const handlePrev = () => {
    if (selectedLessonNum > 1) {
      setSelectedLessonNum((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (selectedLessonNum < 13) {
      setSelectedLessonNum((prev) => prev + 1);
    }
  };

  return (
    <div className="course-dashboard">
      {/* Course Banner Header */}
      <header className="course-header">
        <div className="course-header-badge">
          <span>📚 Course 1 of 1</span>
          <span className="badge-pill">Beginner to Mastery</span>
        </div>
        <h1 className="course-title">{COURSE_TITLE}</h1>
        <p className="course-description">{COURSE_DESCRIPTION}</p>
      </header>

      {/* Lesson Navigation Strip (1 to 13) */}
      <section className="lesson-nav-bar" aria-label="Course Lessons Navigation">
        <span className="lesson-nav-label">Select Lesson:</span>
        <div className="lesson-chips-container">
          {lessonsData.map((les) => {
            const p = profile.lessons[les.number];
            const status = p?.status || (les.number === 1 ? "available" : "locked");
            const isCurrent = les.number === selectedLessonNum;

            let icon = "";
            if (status === "locked") icon = "🔒";
            else if (status === "completed") icon = "⭐";
            else if (status === "in-progress") icon = "⚡";
            else icon = "🟢";

            return (
              <button
                key={les.number}
                type="button"
                className={`lesson-chip ${isCurrent ? "chip-active" : ""} status-${status}`}
                onClick={() => setSelectedLessonNum(les.number)}
                title={`Lesson ${les.number}: ${les.title} (${status})`}
              >
                <span className="chip-num">{les.number}</span>
                <span className="chip-icon">{icon}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Selected Lesson Showcase Card */}
      <section className="lesson-detail-card">
        <div className="detail-top">
          <div className="detail-title-group">
            <div className="detail-eyebrow-row">
              <span className="lesson-tag">{selectedLesson.eyebrow}</span>
              <span className={`status-pill pill-${lessonProgress.status}`}>
                {lessonProgress.status === "completed" && "Completed ★★★"}
                {lessonProgress.status === "in-progress" && "In Progress"}
                {lessonProgress.status === "available" && "Ready to Start"}
                {lessonProgress.status === "locked" && `Locked (Complete Lesson ${selectedLessonNum - 1})`}
              </span>
            </div>
            <h2 className="selected-lesson-title">{selectedLesson.title}</h2>
            <p className="selected-lesson-desc">{selectedLesson.description}</p>
          </div>

          {/* Quick Target Keys & Finger Focus */}
          <div className="target-keys-card">
            <span className="target-label">Target Keys:</span>
            <div className="target-pills-row">
              {selectedLesson.targetKeys.map((k) => (
                <span key={k} className="target-key-pill">
                  {k.toUpperCase()}
                </span>
              ))}
            </div>
            <div className="finger-focus-note">
              <strong>Finger Focus:</strong> {selectedLesson.fingerFocus}
            </div>
          </div>
        </div>

        {/* Lesson Progress Summary */}
        <div className="phase-progress-summary">
          <div className="phase-progress-info">
            <span>Lesson Progress</span>
            <strong>
              {isCompleted
                ? "Completed (100%) • 10/10 Steps"
                : `${lessonProgress.completedActivities.length} / ${ACTIVITY_LABELS.length} Steps Completed (${
                    Math.round((lessonProgress.completedActivities.length / ACTIVITY_LABELS.length) * 100)
                  }%)`}
            </strong>
          </div>
          <div className="chapter-progress-track">
            <div
              className={`chapter-progress-fill ${isCompleted ? "fill-completed" : "fill-in-progress"}`}
              style={{
                width: `${
                  isCompleted
                    ? 100
                    : Math.round((lessonProgress.completedActivities.length / ACTIVITY_LABELS.length) * 100)
                }%`,
              }}
            />
          </div>
        </div>

        {/* 10-Step Activities List with Completion Indicators */}
        <div className="lesson-activities-panel">
          <h3 className="activities-heading">Lesson Activities (10 Steps)</h3>
          <div className="activities-grid">
            {ACTIVITY_LABELS.map((act, index) => {
              const isDone = lessonProgress.completedActivities.includes(act.id) || isCompleted;
              return (
                <div
                  key={act.id}
                  className={`activity-step-item ${isDone ? "step-done" : ""} ${isLocked ? "step-locked" : ""}`}
                  onClick={() => !isLocked && onStartLesson(selectedLesson, index)}
                  role="button"
                  tabIndex={0}
                >
                  <div className="step-left">
                    <span className="step-icon">{act.icon}</span>
                    <span className="step-name">{act.label}</span>
                  </div>
                  <span className="step-status-marker">
                    {isDone ? "✓ Done" : isLocked ? "🔒" : "▶ Start"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Controls for Selected Lesson */}
        <div className="lesson-card-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={handlePrev}
            disabled={selectedLessonNum <= 1}
          >
            ← Previous Lesson
          </button>

          <button
            type="button"
            className={`btn-primary-lg ${isLocked ? "btn-disabled" : ""}`}
            onClick={() => !isLocked && onStartLesson(selectedLesson)}
            disabled={isLocked}
          >
            {isCompleted ? "Repeat Lesson 🔄" : lessonProgress.status === "in-progress" ? "Continue Lesson ⚡" : "Start Lesson 1 →"}
          </button>

          <button
            type="button"
            className="btn-secondary"
            onClick={handleNext}
            disabled={selectedLessonNum >= 13}
          >
            Next Lesson →
          </button>
        </div>
      </section>

      {/* Bottom Course Progress & Metrics Bar */}
      <footer className="course-footer-metrics">
        <div className="footer-progress-box">
          <div className="fp-header">
            <span>Course Progress</span>
            <strong>{courseProgressPercent}% Complete ({completedLessonsCount} / 13 Lessons)</strong>
          </div>
          <div className="fp-bar-bg">
            <div className="fp-bar-fill" style={{ width: `${courseProgressPercent}%` }} />
          </div>
        </div>

        <div className="footer-stat-pill">
          <span className="stat-icon">⚡</span>
          <div>
            <span className="stat-label">Current WPM</span>
            <strong>{avgWpm} WPM</strong>
          </div>
        </div>

        <div className="footer-stat-pill">
          <span className="stat-icon">🎯</span>
          <div>
            <span className="stat-label">Average Accuracy</span>
            <strong>{avgAccuracy}%</strong>
          </div>
        </div>
      </footer>
    </div>
  );
}
