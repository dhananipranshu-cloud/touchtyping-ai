"use client";

import React from "react";
import { lessonsData } from "@/lib/lessonsData";
import type { KeyStat, LessonProgress, TypingAttemptRecord, UserProfile } from "@/lib/types";

type StatisticsViewProps = {
  profile: UserProfile;
};

export function StatisticsView({ profile }: StatisticsViewProps) {
  const attempts: TypingAttemptRecord[] = profile.recentAttempts;
  const totalAttempts = attempts.length;

  const currentWpm = attempts[0]?.wpm || 0;
  const bestWpm = attempts.length > 0 ? Math.max(...attempts.map((a: TypingAttemptRecord) => a.wpm)) : 0;
  const avgWpm =
    attempts.length > 0
      ? Math.round(attempts.reduce((sum: number, a: TypingAttemptRecord) => sum + a.wpm, 0) / attempts.length)
      : 0;

  const avgAccuracy =
    attempts.length > 0
      ? Math.round(attempts.reduce((sum: number, a: TypingAttemptRecord) => sum + a.accuracy, 0) / attempts.length)
      : 100;

  const totalErrors = attempts.reduce((sum: number, a: TypingAttemptRecord) => sum + a.errors, 0);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const hours = Math.floor(mins / 60);
    if (hours > 0) return `${hours}h ${mins % 60}m`;
    return `${mins}m ${secs % 60}s`;
  };

  // Keyboard Heatmap Keys
  const keyboardRows = [
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";"],
    ["z", "x", "c", "v", "b", "n", "m", ",", "."],
  ];

  return (
    <div className="statistics-view-container">
      <header className="view-header">
        <div className="view-badge">📈 Performance Analytics</div>
        <h1 className="view-title">Typing Statistics & Progress</h1>
        <p className="view-subtitle">
          Real-time metrics, accuracy heatmaps, and lesson completion history.
        </p>
      </header>

      {/* Top Level Metric Cards Grid */}
      <div className="stats-hero-grid">
        <div className="stat-hero-card">
          <span className="stat-hero-icon">⚡</span>
          <div className="stat-hero-body">
            <span className="stat-hero-label">Current WPM</span>
            <strong className="stat-hero-val">{currentWpm}</strong>
            <span className="stat-hero-sub">Latest attempt</span>
          </div>
        </div>

        <div className="stat-hero-card">
          <span className="stat-hero-icon">🚀</span>
          <div className="stat-hero-body">
            <span className="stat-hero-label">Best WPM</span>
            <strong className="stat-hero-val text-primary">{bestWpm}</strong>
            <span className="stat-hero-sub">All-time record</span>
          </div>
        </div>

        <div className="stat-hero-card">
          <span className="stat-hero-icon">📊</span>
          <div className="stat-hero-body">
            <span className="stat-hero-label">Average WPM</span>
            <strong className="stat-hero-val">{avgWpm}</strong>
            <span className="stat-hero-sub">Across {totalAttempts} attempts</span>
          </div>
        </div>

        <div className="stat-hero-card">
          <span className="stat-hero-icon">🎯</span>
          <div className="stat-hero-body">
            <span className="stat-hero-label">Accuracy</span>
            <strong className={`stat-hero-val ${avgAccuracy >= 90 ? "text-emerald" : "text-amber"}`}>
              {avgAccuracy}%
            </strong>
            <span className="stat-hero-sub">{totalErrors} total errors</span>
          </div>
        </div>
      </div>

      {/* Secondary Metrics Row */}
      <div className="stats-secondary-grid">
        <div className="stat-mini-card card-box">
          <span className="mini-icon">⏱️</span>
          <div>
            <span className="mini-label">Total Practice Time</span>
            <strong>{formatTime(profile.totalSecondsTrained)}</strong>
          </div>
        </div>

        <div className="stat-mini-card card-box">
          <span className="mini-icon">📝</span>
          <div>
            <span className="mini-label">Total Words Typed</span>
            <strong>{profile.totalWordsTyped.toLocaleString()}</strong>
          </div>
        </div>

        <div className="stat-mini-card card-box">
          <span className="mini-icon">⌨️</span>
          <div>
            <span className="mini-label">Total Characters</span>
            <strong>{profile.totalCharactersTyped.toLocaleString()}</strong>
          </div>
        </div>

        <div className="stat-mini-card card-box">
          <span className="mini-icon">🔥</span>
          <div>
            <span className="mini-label">Daily Streak</span>
            <strong className="text-amber">{profile.streak} Days</strong>
          </div>
        </div>
      </div>

      {/* Key-by-Key Accuracy Heatmap */}
      <div className="heatmap-section card-box">
        <div className="heatmap-header">
          <div>
            <h2>Keyboard Accuracy Heatmap</h2>
            <p>Visual breakdown of keystroke precision by individual key.</p>
          </div>
          <div className="heatmap-legend">
            <span className="legend-item"><i className="legend-box heat-great" /> 95%+ Precision</span>
            <span className="legend-item"><i className="legend-box heat-good" /> 85-94%</span>
            <span className="legend-item"><i className="legend-box heat-needs-work" /> &lt;85%</span>
            <span className="legend-item"><i className="legend-box heat-untested" /> Untested</span>
          </div>
        </div>

        <div className="heatmap-keyboard">
          {keyboardRows.map((row, rIdx) => (
            <div key={rIdx} className="heatmap-row">
              {row.map((key) => {
                const stat: KeyStat | undefined = profile.keyStats[key];
                let heatClass = "heat-untested";
                let acc = 100;
                if (stat && stat.total > 0) {
                  acc = Math.round((stat.correct / stat.total) * 100);
                  if (acc >= 95) heatClass = "heat-great";
                  else if (acc >= 85) heatClass = "heat-good";
                  else heatClass = "heat-needs-work";
                }

                return (
                  <div key={key} className={`heatmap-key ${heatClass}`} title={`Key '${key.toUpperCase()}': ${stat ? `${acc}% (${stat.correct}/${stat.total})` : "No data"}`}>
                    <span className="hm-letter">{key.toUpperCase()}</span>
                    <span className="hm-pct">{stat && stat.total > 0 ? `${acc}%` : "—"}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Course Lesson Progression Table */}
      <div className="lessons-progress-table-card card-box">
        <h2>Course 1: Lesson Progression Matrix</h2>
        <div className="lessons-table-wrap">
          <table className="lessons-table">
            <thead>
              <tr>
                <th>Lesson #</th>
                <th>Title</th>
                <th>Status</th>
                <th>Best Speed</th>
                <th>Best Accuracy</th>
                <th>Stars</th>
                <th>Attempts</th>
              </tr>
            </thead>
            <tbody>
              {lessonsData.map((les) => {
                const prog: LessonProgress | undefined = profile.lessons[les.number];
                const status = prog?.status || (les.number === 1 ? "available" : "locked");
                return (
                  <tr key={les.number} className={`tr-status-${status}`}>
                    <td><strong>Lesson {les.number}</strong></td>
                    <td>{les.title}</td>
                    <td>
                      <span className={`status-pill pill-${status}`}>
                        {status === "completed" ? "✓ Completed" : status === "in-progress" ? "⚡ In Progress" : status === "available" ? "🟢 Available" : "🔒 Locked"}
                      </span>
                    </td>
                    <td><strong>{prog?.bestWpm || 0} WPM</strong></td>
                    <td>{prog?.bestAccuracy || 0}%</td>
                    <td>{"★".repeat(prog?.stars || 0)}{"☆".repeat(Math.max(0, 3 - (prog?.stars || 0)))}</td>
                    <td>{prog?.attempts || 0}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
