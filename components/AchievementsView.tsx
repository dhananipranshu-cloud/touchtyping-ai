"use client";

import React from "react";
import { ALL_ACHIEVEMENTS, computeLevel } from "@/lib/storage";
import type { UserProfile } from "@/lib/types";

type AchievementsViewProps = {
  profile: UserProfile;
};

export function AchievementsView({ profile }: AchievementsViewProps) {
  const { level, currentLevelXp, nextLevelXp, title: rankTitle } = computeLevel(profile.xp);
  const unlockedSet = new Set(profile.achievements);
  const unlockedCount = unlockedSet.size;
  const totalCount = ALL_ACHIEVEMENTS.length;
  const progressPercent = Math.round((unlockedCount / totalCount) * 100);

  return (
    <div className="achievements-view-container">
      <header className="view-header">
        <div className="view-badge">🏆 Rewards & Gamification</div>
        <h1 className="view-title">Achievements & Milestones</h1>
        <p className="view-subtitle">
          Earn XP, unlock rare typing badges, and advance your rank to Grand Master.
        </p>
      </header>

      {/* Level Banner */}
      <div className="level-hero-banner card-box">
        <div className="level-hero-left">
          <div className="level-badge-large">
            <span className="lvl-num">{level}</span>
            <span className="lvl-txt">LEVEL</span>
          </div>
          <div>
            <h2 className="rank-title">{rankTitle}</h2>
            <p className="rank-sub">Total Experience: {profile.xp.toLocaleString()} XP</p>
          </div>
        </div>
        <div className="level-hero-right">
          <div className="xp-progress-bar-group">
            <div className="xp-text-row">
              <span>Next Rank Progress</span>
              <strong>{currentLevelXp} / {nextLevelXp} XP</strong>
            </div>
            <div className="xp-bar-bg-lg">
              <div className="xp-bar-fill-lg" style={{ width: `${Math.min(100, Math.round((currentLevelXp / nextLevelXp) * 100))}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Achievements Completion Status */}
      <div className="ach-status-row card-box">
        <div className="ach-stat-item">
          <span>Badges Unlocked:</span>
          <strong>{unlockedCount} / {totalCount} ({progressPercent}%)</strong>
        </div>
        <div className="ach-bar-wrap">
          <div className="ach-bar-fill" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      {/* Badges Grid */}
      <div className="achievements-grid">
        {ALL_ACHIEVEMENTS.map((ach) => {
          const isUnlocked = unlockedSet.has(ach.id);
          return (
            <div
              key={ach.id}
              className={`achievement-card card-box ${isUnlocked ? "ach-unlocked" : "ach-locked"}`}
            >
              <div className="ach-icon-box">
                <span>{ach.icon}</span>
              </div>
              <div className="ach-content">
                <div className="ach-header-row">
                  <h3 className="ach-title">{ach.title}</h3>
                  <span className="ach-xp-tag">+{ach.xpValue} XP</span>
                </div>
                <p className="ach-desc">{ach.description}</p>
                <span className="ach-badge-status">
                  {isUnlocked ? "✓ Unlocked" : "🔒 In Progress"}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
