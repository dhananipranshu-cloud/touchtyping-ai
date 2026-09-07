"use client";

import React from "react";
import { sound } from "@/lib/audio";
import { defaultProfile, saveProfile } from "@/lib/storage";
import type { UserProfile, UserSettings } from "@/lib/types";

type SettingsViewProps = {
  profile: UserProfile;
  onUpdateSettings: (settings: UserSettings) => void;
  onResetProgress: () => void;
};

export function SettingsView({ profile, onUpdateSettings, onResetProgress }: SettingsViewProps) {
  const { settings } = profile;

  const update = (partial: Partial<UserSettings>) => {
    const updated = { ...settings, ...partial };
    sound.setConfig(updated.soundEnabled, updated.soundVolume, updated.soundType);
    onUpdateSettings(updated);
  };

  const handleSoundTest = () => {
    sound.playKey(false);
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset all your typing progress, XP, and lesson unlocks? This cannot be undone.")) {
      const fresh = defaultProfile();
      saveProfile(fresh);
      onResetProgress();
    }
  };

  return (
    <div className="settings-view-container">
      <header className="view-header">
        <div className="view-badge">⚙️ Preferences</div>
        <h1 className="view-title">Application Settings</h1>
        <p className="view-subtitle">
          Customize your keyboard audio feedback, visual hand guides, and interface styling.
        </p>
      </header>

      <div className="settings-cards-list">
        {/* Audio Feedback Card */}
        <div className="setting-card card-box">
          <div className="setting-header">
            <h3>🔊 Keystroke Sound Effects</h3>
            <p>Real-time auditory feedback synthesized via Web Audio API.</p>
          </div>

          <div className="setting-row">
            <label htmlFor="sound-toggle">Enable Keystroke Audio</label>
            <input
              id="sound-toggle"
              type="checkbox"
              className="toggle-checkbox"
              checked={settings.soundEnabled}
              onChange={(e) => update({ soundEnabled: e.target.checked })}
            />
          </div>

          {settings.soundEnabled && (
            <>
              <div className="setting-row">
                <label>Sound Style</label>
                <div className="sound-options-group">
                  {(["mechanical", "soft", "typewriter"] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      className={`btn-choice ${settings.soundType === type ? "choice-active" : ""}`}
                      onClick={() => {
                        update({ soundType: type });
                        setTimeout(() => sound.playKey(false), 50);
                      }}
                    >
                      {type === "mechanical" && "Mechanical Click"}
                      {type === "soft" && "Soft Tap"}
                      {type === "typewriter" && "Typewriter Snap"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="setting-row">
                <label htmlFor="sound-volume">Volume ({Math.round(settings.soundVolume * 100)}%)</label>
                <div className="volume-slider-wrap">
                  <input
                    id="sound-volume"
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={settings.soundVolume}
                    onChange={(e) => update({ soundVolume: parseFloat(e.target.value) })}
                  />
                  <button type="button" className="btn-secondary-sm" onClick={handleSoundTest}>
                    Test Sound 🎵
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Hand Guide Card */}
        <div className="setting-card card-box">
          <div className="setting-header">
            <h3>✋ Dual-Hand Visualizer</h3>
            <p>Show anatomical hands with color-coded fingers and instructions beneath the keyboard.</p>
          </div>

          <div className="setting-row">
            <label htmlFor="hands-toggle">Show Finger Guidance</label>
            <input
              id="hands-toggle"
              type="checkbox"
              className="toggle-checkbox"
              checked={settings.showHands}
              onChange={(e) => update({ showHands: e.target.checked })}
            />
          </div>
        </div>

        {/* Keyboard Theme Card */}
        <div className="setting-card card-box">
          <div className="setting-header">
            <h3>🎨 Virtual Keyboard Appearance</h3>
            <p>Choose the aesthetic style for virtual key illumination.</p>
          </div>

          <div className="setting-row">
            <label>Keyboard Theme</label>
            <div className="theme-options-group">
              {(["blue", "light", "dark"] as const).map((theme) => (
                <button
                  key={theme}
                  type="button"
                  className={`btn-choice ${settings.keyboardTheme === theme ? "choice-active" : ""}`}
                  onClick={() => update({ keyboardTheme: theme })}
                >
                  {theme === "blue" && "Modern Royal Blue"}
                  {theme === "light" && "Minimalist Light"}
                  {theme === "dark" && "Sleek Dark"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Danger Zone: Reset Progress */}
        <div className="setting-card card-box danger-card">
          <div className="setting-header">
            <h3 className="text-rose">⚠️ Reset Progress</h3>
            <p>Clear all lesson history, speed records, and badges to start Course 1 from scratch.</p>
          </div>

          <div className="setting-row">
            <span>Reset Course 1 to initial state</span>
            <button type="button" className="btn-danger" onClick={handleReset}>
              Reset All Progress
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
