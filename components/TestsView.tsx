"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { VirtualKeyboard } from "./VirtualKeyboard";
import { HandGuide } from "./HandGuide";
import { sound } from "@/lib/audio";
import { recordAttemptAndUpdateProfile } from "@/lib/storage";
import { useAutoScrollPrompt } from "@/lib/useAutoScrollPrompt";
import type { TypingAttemptRecord, UserProfile, UserSettings } from "@/lib/types";

type TestsViewProps = {
  profile?: UserProfile;
  settings: UserSettings;
  onUpdateProfile: (p: UserProfile) => void;
};

const TEST_DURATIONS = [
  { id: 60, label: "1 Minute Speed Test", icon: "⚡" },
  { id: 180, label: "3 Minute Endurance Test", icon: "⏳" },
  { id: 300, label: "5 Minute Pro Assessment", icon: "🏆" },
];

const TEST_TEXTS = [
  "Touch typing is the ability to type without using the sense of sight to find the keys. Specifically, a touch typist will know their location on the keyboard through muscle memory. Touch typing typically involves placing the eight fingers in a horizontal row along the middle of the keyboard, known as the home row, and having them reach for other specific keys. Both two-handed touch typing and one-handed touch typing are possible. In 1888, Frank Edward McGurrin invented touch typing on a Remington typewriter. Today, touch typing allows writers, coders, and students to transfer thoughts directly onto the screen at speeds upwards of sixty to eighty words per minute. Developing regular rhythm, light keystrokes, and proper wrist posture prevents physical strain and unlocks sustained productivity throughout your life.",
  "The art of writing clear prose relies upon the freedom to think ahead of your fingers. When every keystroke requires conscious searching, cognitive momentum is repeatedly broken. With deliberate practice, the ten fingers become an invisible bridge between the subconscious imagination and the digital canvas. Keep your shoulders relaxed, breathe calmly through challenging paragraphs, and celebrate steady progress every single day.",
];

export function TestsView({ settings, onUpdateProfile }: TestsViewProps) {
  const [selectedDuration, setSelectedDuration] = useState(60);
  const [testState, setTestState] = useState<"idle" | "running" | "finished">("idle");
  const [input, setInput] = useState("");
  const [timeRemaining, setTimeRemaining] = useState(60);
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const [keyMistakes, setKeyMistakes] = useState<Record<number, boolean>>({});
  const keyStatsMap = useRef<Record<string, { correct: number; errors: number }>>({});
  const testText = TEST_TEXTS[0];
  const promptRef = useAutoScrollPrompt(input.length);

  const [testResult, setTestResult] = useState<TypingAttemptRecord | null>(null);

  const startTest = () => {
    setInput("");
    setKeyMistakes({});
    setTimeRemaining(selectedDuration);
    setTestState("running");
    keyStatsMap.current = {};
  };

  const endTest = useCallback(() => {
    setTestState("finished");
    sound.playLevelUp();

    const totalChars = input.length;
    const errors = Object.keys(keyMistakes).length;
    const correctChars = Math.max(0, totalChars - errors);
    const accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;
    const timeSpent = selectedDuration - timeRemaining;
    const effectiveSec = Math.max(1, timeSpent);
    const wpm = Math.round((correctChars / 5 / effectiveSec) * 60);

    const record: TypingAttemptRecord = {
      id: `${Date.now()}`,
      lessonNumber: 0,
      activityType: "test",
      wpm,
      accuracy,
      errors,
      correctChars,
      totalChars,
      durationSeconds: effectiveSec,
      timestamp: new Date().toISOString(),
    };

    setTestResult(record);
    const { updatedProfile } = recordAttemptAndUpdateProfile(record, keyStatsMap.current);
    onUpdateProfile(updatedProfile);
  }, [input.length, keyMistakes, selectedDuration, timeRemaining, onUpdateProfile]);

  // Countdown timer
  useEffect(() => {
    if (testState !== "running") return;
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          endTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [testState, endTest]);

  // Real-time calculations
  const totalChars = input.length;
  const errors = Object.keys(keyMistakes).length;
  const correctChars = Math.max(0, totalChars - errors);
  const accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;
  const timeSpent = selectedDuration - timeRemaining;
  const effectiveSec = Math.max(1, timeSpent);
  const liveWpm = Math.round((correctChars / 5 / effectiveSec) * 60);

  const activeChar = testText[input.length];

  const handleKeyPress = useCallback(
    (key: string) => {
      if (testState !== "running") return;

      setPressedKey(key);
      setTimeout(() => setPressedKey(null), 120);

      if (key === "Backspace") {
        if (settings.backspaceEnabled && input.length > 0) {
          setInput((prev) => prev.slice(0, -1));
        }
        return;
      }

      if (key.length !== 1) return;

      const expected = testText[input.length];
      if (!expected) {
        endTest();
        return;
      }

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

      if (nextInput.length >= testText.length) {
        endTest();
      }
    },
    [testState, input, testText, settings.backspaceEnabled, endTest]
  );

  useEffect(() => {
    if (testState !== "running") return;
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
  }, [testState, handleKeyPress]);

  return (
    <div className="tests-view-container">
      <header className="view-header">
        <div className="view-badge">📊 Official Typing Tests</div>
        <h1 className="view-title">Certified Speed & Accuracy Tests</h1>
        <p className="view-subtitle">
          Test your WPM, accuracy, and typing stamina under official timed exam conditions.
        </p>
      </header>

      {/* Duration Selector */}
      {testState === "idle" && (
        <div className="test-config-card card-box">
          <h2>Select Test Duration:</h2>
          <div className="duration-grid">
            {TEST_DURATIONS.map((d) => (
              <button
                key={d.id}
                type="button"
                className={`duration-card ${selectedDuration === d.id ? "duration-active" : ""}`}
                onClick={() => {
                  setSelectedDuration(d.id);
                  setTimeRemaining(d.id);
                }}
              >
                <span className="d-icon">{d.icon}</span>
                <span className="d-label">{d.label}</span>
                <span className="d-time">{d.id} Seconds</span>
              </button>
            ))}
          </div>
          <button type="button" className="btn-primary-lg" onClick={startTest}>
            Begin Official Test ⏱️
          </button>
        </div>
      )}

      {/* Running Test Arena */}
      {testState === "running" && (
        <div className="test-arena card-box">
          <div className="arena-top-metrics">
            <div className="arena-metric timer-alert">
              <span>Time Left</span>
              <strong>{timeRemaining}s</strong>
            </div>
            <div className="arena-metric">
              <span>Live Speed</span>
              <strong>{liveWpm} <small>WPM</small></strong>
            </div>
            <div className="arena-metric">
              <span>Accuracy</span>
              <strong className={accuracy >= 90 ? "text-emerald" : "text-amber"}>{accuracy}%</strong>
            </div>
            <div className="arena-metric">
              <span>Mistakes</span>
              <strong className="text-rose">{errors}</strong>
            </div>
          </div>

          <div className="prompt-display-box test-stream-box" ref={promptRef}>
            <div className="char-stream">
              {testText.split("").map((c, i) => {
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
            pressedKey={pressedKey}
            onKeyPress={handleKeyPress}
            theme={settings.keyboardTheme}
          />
        </div>
      )}

      {/* Finished Certificate Card */}
      {testState === "finished" && testResult && (
        <div className="certificate-card card-box">
          <div className="cert-header">
            <span className="cert-seal">🏅</span>
            <h2>Typing Skills Certificate</h2>
            <p>Official Speed & Accuracy Test Result</p>
          </div>

          <div className="cert-metrics-grid">
            <div className="cert-stat">
              <span>Typing Speed</span>
              <strong>{testResult.wpm} <small>WPM</small></strong>
            </div>
            <div className="cert-stat">
              <span>Accuracy</span>
              <strong className="text-emerald">{testResult.accuracy}%</strong>
            </div>
            <div className="cert-stat">
              <span>Total Characters</span>
              <strong>{testResult.totalChars}</strong>
            </div>
            <div className="cert-stat">
              <span>Rank Grade</span>
              <strong className="text-primary">
                {testResult.wpm >= 60 ? "Master Typist (S)" : testResult.wpm >= 40 ? "Advanced Typist (A)" : testResult.wpm >= 25 ? "Fluent Typist (B)" : "Developing Typist (C)"}
              </strong>
            </div>
          </div>

          <div className="cert-actions">
            <button type="button" className="btn-primary" onClick={startTest}>
              Take Test Again 🔄
            </button>
            <button type="button" className="btn-secondary" onClick={() => setTestState("idle")}>
              Change Duration
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
