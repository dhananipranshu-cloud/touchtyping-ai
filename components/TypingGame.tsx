"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { sound } from "@/lib/audio";
import type { MiniGameConfig } from "@/lib/types";

type TypingGameProps = {
  config: MiniGameConfig;
  onFinish: (score: number, accuracy: number, completed: boolean) => void;
  onExit: () => void;
};

type FallingWord = {
  id: string;
  text: string;
  x: number; // percentage 10% - 80%
  y: number; // percentage 0% - 100%
  speed: number;
  typedChars: number;
};

export function TypingGame({ config, onFinish, onExit }: TypingGameProps) {
  const [gameState, setGameState] = useState<"ready" | "playing" | "gameover" | "won">("ready");
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(config.durationSeconds);
  const [words, setWords] = useState<FallingWord[]>([]);
  const [activeWordId, setActiveWordId] = useState<string | null>(null);
  const [finalAccuracy, setFinalAccuracy] = useState(100);

  // Stats
  const totalKeysPressed = useRef(0);
  const correctKeysPressed = useRef(0);

  const wordPoolRef = useRef(config.words);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const spawnWord = useCallback(() => {
    const pool = wordPoolRef.current;
    if (!pool.length) return;
    const text = pool[Math.floor(Math.random() * pool.length)];
    const newWord: FallingWord = {
      id: `${Date.now()}-${Math.random()}`,
      text,
      x: 15 + Math.random() * 65,
      y: 0,
      speed: 8 * config.speed + Math.random() * 4,
      typedChars: 0,
    };
    setWords((prev) => [...prev, newWord]);
  }, [config.speed]);

  const startGame = () => {
    setGameState("playing");
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setLives(3);
    setTimeLeft(config.durationSeconds);
    setWords([]);
    setActiveWordId(null);
    setFinalAccuracy(100);
    totalKeysPressed.current = 0;
    correctKeysPressed.current = 0;
    lastTimeRef.current = Date.now();
  };

  // Game Loop
  useEffect(() => {
    if (gameState !== "playing") return;

    // Timer countdown
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setGameState("won");
          sound.playLevelUp();
          const acc =
            totalKeysPressed.current > 0
              ? Math.round((correctKeysPressed.current / totalKeysPressed.current) * 100)
              : 100;
          setFinalAccuracy(acc);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Word Spawner
    const spawner = window.setInterval(() => {
      spawnWord();
    }, 2400 / config.speed);

    // Movement Animation Loop
    let running = true;
    const updatePositions = () => {
      if (!running) return;
      const now = Date.now();
      const dt = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      setWords((prevWords) => {
        let lostLife = false;
        const nextWords: FallingWord[] = [];

        prevWords.forEach((w) => {
          const newY = w.y + w.speed * dt;
          if (newY >= 88) {
            // Reached ground / shield breached
            lostLife = true;
            sound.playError();
          } else {
            nextWords.push({ ...w, y: newY });
          }
        });

        if (lostLife) {
          setLives((l) => {
            const nextL = l - 1;
            if (nextL <= 0) {
              setGameState("gameover");
              const acc =
                totalKeysPressed.current > 0
                  ? Math.round((correctKeysPressed.current / totalKeysPressed.current) * 100)
                  : 100;
              setFinalAccuracy(acc);
            }
            return Math.max(0, nextL);
          });
          setCombo(0);
          setActiveWordId(null);
        }

        return nextWords;
      });

      animFrameRef.current = requestAnimationFrame(updatePositions);
    };

    lastTimeRef.current = Date.now();
    animFrameRef.current = requestAnimationFrame(updatePositions);

    return () => {
      running = false;
      clearInterval(timer);
      clearInterval(spawner);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [gameState, config.speed, config.durationSeconds, spawnWord]);

  // Handle Typing
  useEffect(() => {
    if (gameState !== "playing") return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.key.length !== 1) return;
      e.preventDefault();

      const key = e.key;
      totalKeysPressed.current += 1;

      setWords((currentWords) => {
        // If we have an active targeted word
        let target = currentWords.find((w) => w.id === activeWordId);

        if (!target) {
          // Find lowest word starting with this character
          const matching = currentWords
            .filter((w) => w.text[0].toLowerCase() === key.toLowerCase())
            .sort((a, b) => b.y - a.y);
          if (matching.length > 0) {
            target = matching[0];
            setActiveWordId(target.id);
          }
        }

        if (target) {
          const expectedChar = target.text[target.typedChars];
          if (expectedChar && expectedChar.toLowerCase() === key.toLowerCase()) {
            correctKeysPressed.current += 1;
            sound.playKey(key === " ");
            const nextTyped = target.typedChars + 1;

            if (nextTyped >= target.text.length) {
              // Word completed!
              sound.playSuccess();
              const wordPoints = Math.round(target.text.length * 15 * (1 + combo * 0.15) * config.bonusMultiplier);
              setScore((s) => s + wordPoints);
              setCombo((c) => {
                const nextC = c + 1;
                setMaxCombo((m) => Math.max(m, nextC));
                return nextC;
              });
              setActiveWordId(null);
              return currentWords.filter((w) => w.id !== target!.id);
            } else {
              return currentWords.map((w) => (w.id === target!.id ? { ...w, typedChars: nextTyped } : w));
            }
          } else {
            // Mistake on target
            sound.playError();
            setCombo(0);
          }
        } else {
          // No matching word
          sound.playError();
          setCombo(0);
        }

        return currentWords;
      });
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [gameState, activeWordId, combo, config.bonusMultiplier]);

  return (
    <div className="typing-game-shell">
      {/* Top Game Bar */}
      <div className="game-topbar">
        <button type="button" className="btn-secondary-sm" onClick={onExit}>
          ← Exit Game
        </button>
        <div className="game-hud">
          <div className="hud-item">
            <span className="hud-label">Score</span>
            <span className="hud-val">{score}</span>
          </div>
          <div className="hud-item">
            <span className="hud-label">Combo</span>
            <span className="hud-val hud-combo">{combo}x</span>
          </div>
          <div className="hud-item">
            <span className="hud-label">Time</span>
            <span className="hud-val">{timeLeft}s</span>
          </div>
          <div className="hud-item">
            <span className="hud-label">Shields</span>
            <div className="lives-row">
              {[1, 2, 3].map((heart) => (
                <span key={heart} className={`heart-icon ${heart <= lives ? "heart-alive" : "heart-lost"}`}>
                  🛡️
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Game Field */}
      <div className="game-field">
        {gameState === "ready" && (
          <div className="game-overlay">
            <div className="game-modal">
              <span className="modal-icon">🎮</span>
              <h2>{config.title}</h2>
              <p className="modal-desc">{config.description}</p>
              <div className="game-instructions">
                <p>• Words will drop from the top of the screen</p>
                <p>• Type the letters in sequence to blast them</p>
                <p>• Don&apos;t let words breach your base shield!</p>
              </div>
              <button type="button" className="btn-primary-lg" onClick={startGame}>
                Launch Game 🚀
              </button>
            </div>
          </div>
        )}

        {gameState === "playing" && (
          <>
            {words.map((w) => {
              const isTargeted = w.id === activeWordId;
              const typedPart = w.text.slice(0, w.typedChars);
              const remainingPart = w.text.slice(w.typedChars);

              return (
                <div
                  key={w.id}
                  className={`falling-word ${isTargeted ? "targeted-word" : ""}`}
                  style={{ left: `${w.x}%`, top: `${w.y}%` }}
                >
                  <span className="typed-slice">{typedPart}</span>
                  <span className="remaining-slice">{remainingPart}</span>
                </div>
              );
            })}
            <div className="shield-line">
              <span className="shield-glow" />
            </div>
          </>
        )}

        {(gameState === "gameover" || gameState === "won") && (
          <div className="game-overlay">
            <div className="game-modal result-modal">
              <span className="modal-icon">{gameState === "won" ? "🏆" : "💥"}</span>
              <h2>{gameState === "won" ? "Challenge Complete!" : "Shield Breached"}</h2>
              <div className="game-stats-grid">
                <div className="stat-box">
                  <span>Final Score</span>
                  <strong>{score}</strong>
                </div>
                <div className="stat-box">
                  <span>Max Combo</span>
                  <strong>{maxCombo}x</strong>
                </div>
                <div className="stat-box">
                  <span>Accuracy</span>
                  <strong>{finalAccuracy}%</strong>
                </div>
              </div>
              <div className="modal-btn-row">
                <button type="button" className="btn-secondary" onClick={startGame}>
                  Play Again 🔄
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onFinish(score, finalAccuracy, gameState === "won")}
                >
                  Continue Lesson →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
