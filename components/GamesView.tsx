"use client";

import React, { useState } from "react";
import { TypingGame } from "./TypingGame";
import type { MiniGameConfig } from "@/lib/types";

const ARCADE_GAMES: MiniGameConfig[] = [
  {
    id: "falling-words",
    title: "Meteor Typist",
    description: "Blast falling meteor words before they strike your planetary defense shield!",
    words: [
      "space", "galaxy", "rocket", "meteor", "planet", "orbit", "gravity", "comet",
      "nebula", "plasma", "shield", "laser", "stellar", "fusion", "shuttle", "cosmos"
    ],
    speed: 1.2,
    durationSeconds: 60,
    bonusMultiplier: 1.2,
  },
  {
    id: "speed-blitz",
    title: "Speed Rush 3000",
    description: "High-speed reflex challenge: type short rapid words to boost your race car!",
    words: [
      "fast", "drift", "nitro", "turbo", "boost", "rapid", "flash", "quick",
      "racer", "track", "speed", "hyper", "clutch", "shift", "engine", "piston"
    ],
    speed: 1.5,
    durationSeconds: 60,
    bonusMultiplier: 1.5,
  },
  {
    id: "vocab-storm",
    title: "Word Storm Arcade",
    description: "Multi-syllable vocabulary words falling in dense storms!",
    words: [
      "confidence", "discipline", "excellence", "achievement", "momentum",
      "deliberate", "frequency", "knowledge", "structure", "progressive"
    ],
    speed: 1.3,
    durationSeconds: 75,
    bonusMultiplier: 1.6,
  },
];

export function GamesView() {
  const [activeGame, setActiveGame] = useState<MiniGameConfig | null>(null);

  if (activeGame) {
    return (
      <div className="arcade-active-container">
        <TypingGame
          config={activeGame}
          onFinish={() => setActiveGame(null)}
          onExit={() => setActiveGame(null)}
        />
      </div>
    );
  }

  return (
    <div className="games-view-container">
      <header className="view-header">
        <div className="view-badge">🎮 Typing Arcade Hub</div>
        <h1 className="view-title">Fun Typing Games</h1>
        <p className="view-subtitle">
          Sharpen your typing speed, reaction time, and keyboard agility in gamified arcade modes.
        </p>
      </header>

      <div className="arcade-grid">
        {ARCADE_GAMES.map((game) => (
          <div key={game.id} className="arcade-card card-box">
            <div className="arcade-card-icon">🚀</div>
            <h2 className="arcade-card-title">{game.title}</h2>
            <p className="arcade-card-desc">{game.description}</p>
            <div className="arcade-meta">
              <span>⏱️ {game.durationSeconds}s</span>
              <span>⚡ {game.speed}x Speed</span>
              <span>✨ {game.bonusMultiplier}x Bonus</span>
            </div>
            <button
              type="button"
              className="btn-primary"
              onClick={() => setActiveGame(game)}
            >
              Play Game Now ▶
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
