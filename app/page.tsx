"use client";

import React, { useState, useEffect } from "react";
import { Sidebar, type NavView } from "@/components/Sidebar";
import { CourseDashboard } from "@/components/CourseDashboard";
import { LessonRunner } from "@/components/LessonRunner";
import { CoursePhaseView } from "@/components/CoursePhaseView";
import { CourseChapterRunner } from "@/components/CourseChapterRunner";
import { PracticeView } from "@/components/PracticeView";
import { TestsView } from "@/components/TestsView";
import { GamesView } from "@/components/GamesView";
import { StatisticsView } from "@/components/StatisticsView";
import { AchievementsView } from "@/components/AchievementsView";
import { SettingsView } from "@/components/SettingsView";
import { loadProfile, saveProfile, defaultProfile } from "@/lib/storage";
import { sound } from "@/lib/audio";
import { lessonsData } from "@/lib/lessonsData";
import { coursePhases } from "@/lib/courseData";
import type { CourseChapter, Lesson, UserProfile, UserSettings } from "@/lib/types";

export default function App() {
  const [profile, setProfile] = useState<UserProfile>(() => loadProfile());
  const [currentView, setCurrentView] = useState<NavView>("lesson");
  const [activeLesson, setActiveLesson] = useState<{ lesson: Lesson; activityIndex?: number } | null>(null);
  const [activeCourseChapter, setActiveCourseChapter] = useState<{ chapter: CourseChapter; phaseNumber: number } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    sound.setConfig(
      profile.settings.soundEnabled,
      profile.settings.soundVolume,
      profile.settings.soundType
    );
  }, [profile.settings]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // ── Lesson handlers (original 13-lesson course) ──
  const handleStartLesson = (lesson: Lesson, activityIndex: number = 0) => {
    setActiveLesson({ lesson, activityIndex });
  };

  const handleExitLesson = () => {
    setActiveLesson(null);
    setProfile(loadProfile());
  };

  const handleNextLesson = () => {
    if (!activeLesson) return;
    const nextNum = activeLesson.lesson.number + 1;
    const nextLesson = lessonsData.find((l) => l.number === nextNum);
    if (nextLesson) {
      setActiveLesson({ lesson: nextLesson, activityIndex: 0 });
    } else {
      setActiveLesson(null);
    }
    setProfile(loadProfile());
  };

  const handleLessonCompleted = (updatedProfile: UserProfile) => {
    setProfile(updatedProfile);
    showToast(`🎉 Lesson ${activeLesson?.lesson.number} Completed! Next lesson unlocked.`);
  };

  // ── Course chapter handlers (11-phase course) ──
  const handleStartChapter = (chapter: CourseChapter, phaseNumber: number) => {
    setActiveCourseChapter({ chapter, phaseNumber });
  };

  const handleExitChapter = () => {
    setActiveCourseChapter(null);
    setProfile(loadProfile());
  };

  const handleNextChapter = () => {
    if (!activeCourseChapter) return;
    const { chapter, phaseNumber } = activeCourseChapter;
    // Find next chapter
    const phase = coursePhases.find((p) => p.number === phaseNumber);
    if (phase) {
      const idx = phase.chapters.findIndex((c) => c.id === chapter.id);
      if (idx < phase.chapters.length - 1) {
        setActiveCourseChapter({ chapter: phase.chapters[idx + 1], phaseNumber });
        return;
      }
    }
    // Try next phase
    const nextPhase = coursePhases.find((p) => p.number === phaseNumber + 1);
    if (nextPhase && nextPhase.chapters.length > 0) {
      setActiveCourseChapter({ chapter: nextPhase.chapters[0], phaseNumber: nextPhase.number });
    } else {
      setActiveCourseChapter(null);
      showToast("🎓 Congratulations! You have completed the entire Typing Mastery Course!");
    }
    setProfile(loadProfile());
  };

  const handleChapterCompleted = (updatedProfile: UserProfile) => {
    setProfile(updatedProfile);
    showToast(`⭐ Chapter Completed! Keep up the great work!`);
  };

  // ── Common handlers ──
  const handleUpdateProfile = (updated: UserProfile) => {
    setProfile(updated);
  };

  const handleUpdateSettings = (settings: UserSettings) => {
    const updated = { ...profile, settings };
    setProfile(updated);
    saveProfile(updated);
  };

  const handleResetProgress = () => {
    const fresh = defaultProfile();
    setProfile(fresh);
    setActiveLesson(null);
    setActiveCourseChapter(null);
    setCurrentView("lesson");
    showToast("✨ All progress has been reset.");
  };

  // ── If in an active lesson session ──
  if (activeLesson) {
    return (
      <div className="app-layout">
        <LessonRunner
          lesson={activeLesson.lesson}
          initialActivityIndex={activeLesson.activityIndex || 0}
          settings={profile.settings}
          onExit={handleExitLesson}
          onLessonCompleted={handleLessonCompleted}
          onNextLesson={handleNextLesson}
        />
      </div>
    );
  }

  // ── If in an active course chapter session ──
  if (activeCourseChapter) {
    return (
      <div className="app-layout">
        <CourseChapterRunner
          chapter={activeCourseChapter.chapter}
          phaseNumber={activeCourseChapter.phaseNumber}
          settings={profile.settings}
          onExit={handleExitChapter}
          onChapterCompleted={handleChapterCompleted}
          onNextChapter={handleNextChapter}
        />
      </div>
    );
  }

  return (
    <div className="app-layout">
      {/* Sidebar Navigation */}
      <Sidebar
        currentView={currentView}
        onSelectView={(v) => {
          setCurrentView(v);
        }}
        profile={profile}
      />

      {/* Main Content Area */}
      <main className="main-content-scroll">
        {toastMessage && (
          <div className="global-toast" role="alert">
            <span>{toastMessage}</span>
          </div>
        )}

        {currentView === "lesson" && (
          <CourseDashboard
            profile={profile}
            onStartLesson={handleStartLesson}
          />
        )}

        {currentView === "course" && (
          <CoursePhaseView
            profile={profile}
            onStartChapter={handleStartChapter}
          />
        )}

        {currentView === "practice" && (
          <PracticeView
            profile={profile}
            settings={profile.settings}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {currentView === "tests" && (
          <TestsView
            settings={profile.settings}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {currentView === "games" && <GamesView />}

        {currentView === "stats" && <StatisticsView profile={profile} />}

        {currentView === "achievements" && <AchievementsView profile={profile} />}

        {currentView === "settings" && (
          <SettingsView
            profile={profile}
            onUpdateSettings={handleUpdateSettings}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>
    </div>
  );
}
