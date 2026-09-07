"use client";

import React, { useState } from "react";
import { coursePhases, COURSE_TITLE, COURSE_DESCRIPTION, TOTAL_PHASES, CHAPTERS_PER_PHASE } from "@/lib/courseData";
import type { CourseChapter, CourseChapterProgress, UserProfile } from "@/lib/types";

type CoursePhaseViewProps = {
  profile: UserProfile;
  onStartChapter: (chapter: CourseChapter, phaseNumber: number) => void;
};

export function CoursePhaseView({ profile, onStartChapter }: CoursePhaseViewProps) {
  const [selectedPhaseNum, setSelectedPhaseNum] = useState<number>(1);
  const selectedPhase = coursePhases.find((p) => p.number === selectedPhaseNum) || coursePhases[0];

  // Course aggregate metrics
  const totalChapters = TOTAL_PHASES * CHAPTERS_PER_PHASE;
  const completedChaptersCount = Object.values(profile.courseChapters).filter(
    (ch: CourseChapterProgress) => ch.status === "completed"
  ).length;
  const courseProgressPercent = Math.round((completedChaptersCount / totalChapters) * 100);

  const completedWithStats = Object.values(profile.courseChapters).filter(
    (ch: CourseChapterProgress) => ch.attempts > 0
  );
  const avgWpm =
    completedWithStats.length > 0
      ? Math.round(
          completedWithStats.reduce((sum: number, ch: CourseChapterProgress) => sum + ch.bestWpm, 0) /
            completedWithStats.length
        )
      : 0;
  const avgAccuracy =
    completedWithStats.length > 0
      ? Math.round(
          completedWithStats.reduce((sum: number, ch: CourseChapterProgress) => sum + ch.bestAccuracy, 0) /
            completedWithStats.length
        )
      : 100;

  return (
    <div className="course-dashboard">
      {/* Course Banner Header */}
      <header className="course-header">
        <div className="course-header-badge">
          <span>🎓 Course — 11 Phases</span>
          <span className="badge-pill">Cumulative Key Mastery</span>
        </div>
        <h1 className="course-title">{COURSE_TITLE}</h1>
        <p className="course-description">{COURSE_DESCRIPTION}</p>
      </header>

      {/* Phase Navigation Strip */}
      <section className="lesson-nav-bar" aria-label="Course Phases Navigation">
        <span className="lesson-nav-label">Select Phase:</span>
        <div className="lesson-chips-container">
          {coursePhases.map((phase) => {
            const isCurrent = phase.number === selectedPhaseNum;
            // Check if any chapter in this phase is available
            const hasAvailable = phase.chapters.some((ch) => {
              const p = profile.courseChapters[ch.id];
              return p?.status === "available" || p?.status === "in-progress";
            });
            const allCompleted = phase.chapters.every((ch) => {
              const p = profile.courseChapters[ch.id];
              return p?.status === "completed";
            });

            let icon = "🔒";
            if (allCompleted) icon = "⭐";
            else if (hasAvailable) icon = "🟢";

            return (
              <button
                key={phase.number}
                type="button"
                className={`lesson-chip ${isCurrent ? "chip-active" : ""} ${allCompleted ? "status-completed" : hasAvailable ? "status-available" : "status-locked"}`}
                onClick={() => setSelectedPhaseNum(phase.number)}
                title={`Phase ${phase.number}: ${phase.title}`}
              >
                <span className="chip-num">{phase.number}</span>
                <span className="chip-icon">{icon}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Selected Phase Detail */}
      <section className="lesson-detail-card">
        <div className="detail-top">
          <div className="detail-title-group">
            <div className="detail-eyebrow-row">
              <span className="lesson-tag">Phase {selectedPhase.number} of {TOTAL_PHASES}</span>
              <span className="status-pill pill-available">
                New Keys: {selectedPhase.newKeys.map((k) => k.toUpperCase()).join(" + ")}
              </span>
            </div>
            <h2 className="selected-lesson-title">{selectedPhase.title}</h2>
            <p className="selected-lesson-desc">{selectedPhase.description}</p>
          </div>

          <div className="target-keys-card">
            <span className="target-label">All Active Keys:</span>
            <div className="target-pills-row">
              {selectedPhase.allKeys.map((k) => (
                <span key={k} className={`target-key-pill ${selectedPhase.newKeys.includes(k) ? "target-key-new" : ""}`}>
                  {k.toUpperCase()}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Phase Progress Summary */}
        {(() => {
          const phaseCompletedChapters = selectedPhase.chapters.filter(
            (c) => profile.courseChapters[c.id]?.status === "completed"
          ).length;
          const phasePercent = Math.round((phaseCompletedChapters / selectedPhase.chapters.length) * 100);
          return (
            <div className="phase-progress-summary">
              <div className="phase-progress-info">
                <span>Phase Progress</span>
                <strong>{phaseCompletedChapters} / {selectedPhase.chapters.length} Chapters Completed ({phasePercent}%)</strong>
              </div>
              <div className="chapter-progress-track">
                <div className="chapter-progress-fill fill-completed" style={{ width: `${phasePercent}%` }} />
              </div>
            </div>
          );
        })()}

        {/* Chapters Grid */}
        <div className="lesson-activities-panel">
          <h3 className="activities-heading">Chapters ({CHAPTERS_PER_PHASE} per Phase)</h3>
          <div className="activities-grid">
            {selectedPhase.chapters.map((chapter) => {
              const chProgress = profile.courseChapters[chapter.id] || {
                status: "locked" as const,
                completedActivities: [],
                bestWpm: 0,
                bestAccuracy: 0,
                stars: 0,
                attempts: 0,
              };
              const isLocked = chProgress.status === "locked";
              const isCompleted = chProgress.status === "completed";
              const isInProgress = chProgress.status === "in-progress";

              let statusIcon = "🔒";
              if (isCompleted) statusIcon = "⭐";
              else if (isInProgress) statusIcon = "⚡";
              else if (!isLocked) statusIcon = "🟢";

              let statusLabel = "Locked";
              if (isCompleted) statusLabel = "Completed";
              else if (isInProgress) statusLabel = "In Progress";
              else if (!isLocked) statusLabel = "Ready";

              const completedActivitiesCount = chProgress.completedActivities.length;
              const chapterPercent = isCompleted ? 100 : Math.round((completedActivitiesCount / 4) * 100);

              return (
                <div
                  key={chapter.id}
                  className={`activity-step-item ${isCompleted ? "step-done" : ""} ${isLocked ? "step-locked" : ""}`}
                  onClick={() => !isLocked && onStartChapter(chapter, selectedPhase.number)}
                  role="button"
                  tabIndex={0}
                >
                  <div className="step-left">
                    <span className="step-icon">{statusIcon}</span>
                    <div style={{ width: "100%" }}>
                      <span className="step-name">Ch {chapter.chapterNumber}: {chapter.title}</span>
                      <span className="step-description">{chapter.description}</span>
                      <div className="chapter-progress-bar-wrap">
                        <div className="chapter-progress-track">
                          <div
                            className={`chapter-progress-fill ${
                              isCompleted ? "fill-completed" : isInProgress ? "fill-in-progress" : ""
                            }`}
                            style={{ width: `${chapterPercent}%` }}
                          />
                        </div>
                        <span className="chapter-progress-label">
                          {isCompleted
                            ? "Completed (100%) • 4/4 activities"
                            : isInProgress
                            ? `In Progress (${chapterPercent}%) • ${completedActivitiesCount}/4 activities`
                            : isLocked
                            ? "Locked"
                            : "Ready • 0/4 activities"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="step-right">
                    <span className="step-status-marker" title={statusLabel} aria-label={statusLabel}>
                      {isLocked ? "🔒" : isCompleted ? "✓ Done" : "▶ Start"}
                    </span>
                    {chProgress.bestWpm > 0 && (
                      <span className="step-stats">{chProgress.bestWpm} WPM / {chProgress.bestAccuracy}%</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Phase Navigation */}
        <div className="lesson-card-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setSelectedPhaseNum((prev) => Math.max(1, prev - 1))}
            disabled={selectedPhaseNum <= 1}
          >
            ← Previous Phase
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setSelectedPhaseNum((prev) => Math.min(TOTAL_PHASES, prev + 1))}
            disabled={selectedPhaseNum >= TOTAL_PHASES}
          >
            Next Phase →
          </button>
        </div>
      </section>

      {/* Bottom Course Progress & Metrics Bar */}
      <footer className="course-footer-metrics">
        <div className="footer-progress-box">
          <div className="fp-header">
            <span>Course Progress</span>
            <strong>{courseProgressPercent}% Complete ({completedChaptersCount} / {totalChapters} Chapters)</strong>
          </div>
          <div className="fp-bar-bg">
            <div className="fp-bar-fill" style={{ width: `${courseProgressPercent}%` }} />
          </div>
        </div>

        <div className="footer-stat-pill">
          <span className="stat-icon">⚡</span>
          <div>
            <span className="stat-label">Average WPM</span>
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
