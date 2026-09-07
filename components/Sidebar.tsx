"use client";

import React from "react";
import { computeLevel } from "@/lib/storage";
import type { UserProfile } from "@/lib/types";

export type NavView =
  | "lesson"
  | "course"
  | "practice"
  | "tests"
  | "games"
  | "stats"
  | "achievements"
  | "settings";

type SidebarProps = {
  currentView: NavView;
  onSelectView: (view: NavView) => void;
  profile: UserProfile;
};

const NAV_ITEMS: { id: NavView; label: string; icon: string }[] = [
  { id: "lesson", label: "Lesson", icon: "📖" },
  { id: "course", label: "Course", icon: "📚" },
  { id: "practice", label: "Typing Practice", icon: "⌨️" },
  { id: "tests", label: "Typing Tests", icon: "📊" },
  { id: "games", label: "Games", icon: "🎮" },
  { id: "stats", label: "Statistics", icon: "📈" },
  { id: "achievements", label: "Achievements", icon: "🏆" },
  { id: "settings", label: "Settings", icon: "⚙️" },
];

export function Sidebar({ currentView, onSelectView, profile }: SidebarProps) {
  const { level, currentLevelXp, nextLevelXp, title: rankTitle } = computeLevel(profile.xp);
  const xpPercent = Math.min(100, Math.round((currentLevelXp / nextLevelXp) * 100));

  return (
    <aside className="app-sidebar" aria-label="Main Navigation Sidebar">
      {/* Brand Identity */}
      <div className="sidebar-brand" onClick={() => onSelectView("lesson")} role="button" tabIndex={0}>
        <div className="brand-icon-box">
          <span className="brand-glyph">⚡</span>
        </div>
        <div className="brand-text">
          <span className="brand-name">TypingMagic</span>
          <span className="brand-tagline">Touch Typing SaaS</span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`nav-item-btn ${isActive ? "nav-item-active" : ""}`}
              onClick={() => onSelectView(item.id)}
            >
              <span className="nav-item-icon">{item.icon}</span>
              <span className="nav-item-label">{item.label}</span>
              {isActive && <span className="active-pill-marker" />}
            </button>
          );
        })}
      </nav>

      {/* User Gamification Card */}
      <div className="sidebar-profile-card">
        <div className="profile-top-row">
          <div className="profile-avatar">
            <span>🧙‍♂️</span>
          </div>
          <div className="profile-info">
            <span className="profile-rank">{rankTitle}</span>
            <span className="profile-lvl">Level {level}</span>
          </div>
          <div className="streak-badge" title="Daily Practice Streak">
            <span>🔥</span>
            <strong>{profile.streak}d</strong>
          </div>
        </div>

        {/* XP Progress Bar */}
        <div className="xp-progress-wrap">
          <div className="xp-label-row">
            <span>XP Progress</span>
            <strong>{currentLevelXp} / {nextLevelXp}</strong>
          </div>
          <div className="xp-bar-bg">
            <div className="xp-bar-fill" style={{ width: `${xpPercent}%` }} />
          </div>
        </div>
      </div>
    </aside>
  );
}
