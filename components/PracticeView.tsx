"use client";

import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { VirtualKeyboard } from "./VirtualKeyboard";
import { HandGuide } from "./HandGuide";
import { sound } from "@/lib/audio";
import { recordAttemptAndUpdateProfile } from "@/lib/storage";
import { useAutoScrollPrompt } from "@/lib/useAutoScrollPrompt";
import type { KeyStat, TypingAttemptRecord, UserProfile, UserSettings } from "@/lib/types";

type PracticeViewProps = {
  profile: UserProfile;
  settings: UserSettings;
  onUpdateProfile: (p: UserProfile) => void;
};

const PRACTICE_PRESETS = [
  {
    id: "home-row",
    name: "Home Row Focus",
    keys: ["a", "s", "d", "f", "j", "k", "l", ";"],
    text: "dad sad lad fall ask all jill flask lass salad salsa alas adds flak dads lads falls flasks",
  },
  {
    id: "top-row",
    name: "Top Row Reaches",
    keys: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    text: "type write power quiet paper water party story great quote treat praise route tower people report update proper",
  },
  {
    id: "bottom-row",
    name: "Bottom Row Flow",
    keys: ["z", "x", "c", "v", "b", "n", "m", ",", ".", "/"],
    text: "box car cup van brave basic voice cover exact black moon mind calm time name norm modern moment manner common",
  },
  {
    id: "numbers-symbols",
    name: "Numbers & Symbols",
    keys: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")"],
    text: "Save 25% on $100 orders in 2026! Email team@magic.com (quote #WIN) for 100% satisfaction guarantee.",
  },
  {
    id: "common-words",
    name: "Top 100 Common Words",
    keys: [],
    text: "the of and a to in is you that it he was for on are as with his they at be this have from or one had by word but not what all were we when your can said there use an each which she do how their if will up other about out many then them these so some her would make like him into time has look two more write go see number no way could people my than first water been call who oil its now find long down day did get come made may part",
  },
  {
    id: "adaptive-weak",
    name: "🎯 Adaptive Weak Keys Drill",
    keys: [],
    text: "",
  },
];

export function PracticeView({ profile, settings, onUpdateProfile }: PracticeViewProps) {
  const [selectedPresetId, setSelectedPresetId] = useState("home-row");
  const [sessionKey, setSessionKey] = useState(0);

  const weakKeys = useMemo(() => {
    return Object.entries(profile.keyStats)
      .filter(([, s]: [string, KeyStat]) => s.total >= 3)
      .sort(([, a]: [string, KeyStat], [, b]: [string, KeyStat]) => a.correct / a.total - b.correct / b.total)
      .slice(0, 5)
      .map(([k]) => k);
  }, [profile.keyStats]);

  const targetText = useMemo(() => {
    if (selectedPresetId === "adaptive-weak") {
      const pool = weakKeys.length >= 2 ? weakKeys : ["a", "s", "d", "f", "j", "k", "l"];
      return `Focus keys: ${pool.join(" ")} ${pool.join(" ")} ${pool.join("")} ${pool.slice().reverse().join("")} steady rhythm builds permanent accuracy.`;
    }
    const preset = PRACTICE_PRESETS.find((p) => p.id === selectedPresetId);
    return preset?.text || PRACTICE_PRESETS[0].text;
  }, [selectedPresetId, weakKeys]);

  const [input, setInput] = useState("");
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const [keyMistakes, setKeyMistakes] = useState<Record<number, boolean>>({});
  const keyStatsMap = useRef<Record<string, { correct: number; errors: number }>>({});
  const [isDone, setIsDone] = useState(false);
  const promptRef = useAutoScrollPrompt(input.length);

  const resetSession = () => {
    setInput("");
    setStartedAt(null);
    setElapsed(0);
    setKeyMistakes({});
    setIsDone(false);
    keyStatsMap.current = {};
    setSessionKey((k) => k + 1);
  };

  const handleSelectPreset = (id: string) => {
    setSelectedPresetId(id);
    setInput("");
    setStartedAt(null);
    setElapsed(0);
    setKeyMistakes({});
    setIsDone(false);
    keyStatsMap.current = {};
    setSessionKey((k) => k + 1);
  };

  useEffect(() => {
    if (!startedAt || isDone) return;
    const timer = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startedAt) / 1000));
    }, 250);
    return () => clearInterval(timer);
  }, [startedAt, isDone]);

  // Live Metrics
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

      const nextInput = input + key;
      setInput(nextInput);

      if (nextInput.length >= targetText.length) {
        setIsDone(true);
        sound.playSuccess();

        const record: TypingAttemptRecord = {
          id: `${Date.now()}`,
          lessonNumber: 0,
          activityType: "interactive",
          wpm,
          accuracy,
          errors: errorCount,
          correctChars,
          totalChars,
          durationSeconds: effectiveSeconds,
          timestamp: new Date().toISOString(),
        };
        const { updatedProfile } = recordAttemptAndUpdateProfile(record, keyStatsMap.current);
        onUpdateProfile(updatedProfile);
      }
    },
    [
      isDone,
      startedAt,
      targetText,
      input,
      settings.backspaceEnabled,
      wpm,
      accuracy,
      errorCount,
      correctChars,
      totalChars,
      effectiveSeconds,
      onUpdateProfile,
    ]
  );

  useEffect(() => {
    const listener = (e: KeyboardEvent) => {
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
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [handleKeyPress]);

  const currentPreset = PRACTICE_PRESETS.find((p) => p.id === selectedPresetId);

  return (
    <div className="practice-view-container" key={sessionKey}>
      {/* Header */}
      <header className="view-header">
        <div className="view-badge">⌨️ Free Practice Room</div>
        <h1 className="view-title">Custom Typing Practice</h1>
        <p className="view-subtitle">
          Select a practice focus area or let the adaptive engine target your weak keys.
        </p>
      </header>

      {/* Mode Selector Chips */}
      <div className="practice-presets-bar">
        {PRACTICE_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`preset-btn ${selectedPresetId === p.id ? "preset-btn-active" : ""}`}
            onClick={() => handleSelectPreset(p.id)}
          >
            {p.name}
          </button>
        ))}
      </div>

      {/* Practice Work Arena */}
      <div className="practice-arena card-box">
        {/* Live Metrics Row */}
        <div className="arena-top-metrics">
          <div className="arena-metric">
            <span>Speed</span>
            <strong>{wpm} <small>WPM</small></strong>
          </div>
          <div className="arena-metric">
            <span>Accuracy</span>
            <strong className={accuracy >= 90 ? "text-emerald" : "text-amber"}>{accuracy}%</strong>
          </div>
          <div className="arena-metric">
            <span>Errors</span>
            <strong className="text-rose">{errorCount}</strong>
          </div>
          <div className="arena-metric">
            <span>Time</span>
            <strong>{elapsed}s</strong>
          </div>
          <button type="button" className="btn-secondary-sm" onClick={resetSession}>
            Reset 🔄
          </button>
        </div>

        {/* Text Prompt Stream */}
        <div className="prompt-display-box practice-box" ref={promptRef}>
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

        {/* Hand Guide */}
        {settings.showHands && <HandGuide activeKey={activeChar} />}

        {/* Keyboard */}
        <VirtualKeyboard
          activeKey={activeChar}
          targetKeys={currentPreset?.keys || []}
          pressedKey={pressedKey}
          onKeyPress={handleKeyPress}
          theme={settings.keyboardTheme}
        />

        {isDone && (
          <div className="practice-done-card">
            <h3>🎉 Session Completed!</h3>
            <p>
              You achieved <strong>{wpm} WPM</strong> at <strong>{accuracy}% accuracy</strong> in {elapsed}s.
            </p>
            <button type="button" className="btn-primary" onClick={resetSession}>
              Practice Again 🔄
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
