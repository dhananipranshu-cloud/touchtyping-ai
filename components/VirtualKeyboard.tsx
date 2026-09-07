"use client";

import React from "react";
import { getFingerInfo } from "@/lib/fingerMapping";

type VirtualKeyboardProps = {
  activeKey?: string;
  targetKeys?: string[];
  pressedKey?: string | null;
  onKeyPress?: (key: string) => void;
  showFingerColors?: boolean;
  theme?: "light" | "dark" | "blue";
};

type KeyDef = {
  key: string;
  shiftKey?: string;
  label?: string;
  width?: string;
  finger?: string;
  isSpecial?: boolean;
  isBump?: boolean;
};

const KEYBOARD_ROWS: KeyDef[][] = [
  // Number Row
  [
    { key: "`", shiftKey: "~", finger: "leftPinky" },
    { key: "1", shiftKey: "!", finger: "leftPinky" },
    { key: "2", shiftKey: "@", finger: "leftRing" },
    { key: "3", shiftKey: "#", finger: "leftMiddle" },
    { key: "4", shiftKey: "$", finger: "leftIndex" },
    { key: "5", shiftKey: "%", finger: "leftIndex" },
    { key: "6", shiftKey: "^", finger: "rightIndex" },
    { key: "7", shiftKey: "&", finger: "rightIndex" },
    { key: "8", shiftKey: "*", finger: "rightMiddle" },
    { key: "9", shiftKey: "(", finger: "rightRing" },
    { key: "0", shiftKey: ")", finger: "rightPinky" },
    { key: "-", shiftKey: "_", finger: "rightPinky" },
    { key: "=", shiftKey: "+", finger: "rightPinky" },
    { key: "Backspace", label: "⌫", width: "w-backspace", isSpecial: true, finger: "rightPinky" },
  ],
  // Top Row
  [
    { key: "Tab", label: "Tab", width: "w-tab", isSpecial: true, finger: "leftPinky" },
    { key: "q", shiftKey: "Q", finger: "leftPinky" },
    { key: "w", shiftKey: "W", finger: "leftRing" },
    { key: "e", shiftKey: "E", finger: "leftMiddle" },
    { key: "r", shiftKey: "R", finger: "leftIndex" },
    { key: "t", shiftKey: "T", finger: "leftIndex" },
    { key: "y", shiftKey: "Y", finger: "rightIndex" },
    { key: "u", shiftKey: "U", finger: "rightIndex" },
    { key: "i", shiftKey: "I", finger: "rightMiddle" },
    { key: "o", shiftKey: "O", finger: "rightRing" },
    { key: "p", shiftKey: "P", finger: "rightPinky" },
    { key: "[", shiftKey: "{", finger: "rightPinky" },
    { key: "]", shiftKey: "}", finger: "rightPinky" },
    { key: "\\", shiftKey: "|", finger: "rightPinky" },
  ],
  // Home Row
  [
    { key: "CapsLock", label: "Caps", width: "w-caps", isSpecial: true, finger: "leftPinky" },
    { key: "a", shiftKey: "A", finger: "leftPinky" },
    { key: "s", shiftKey: "S", finger: "leftRing" },
    { key: "d", shiftKey: "D", finger: "leftMiddle" },
    { key: "f", shiftKey: "F", finger: "leftIndex", isBump: true },
    { key: "g", shiftKey: "G", finger: "leftIndex" },
    { key: "h", shiftKey: "H", finger: "rightIndex" },
    { key: "j", shiftKey: "J", finger: "rightIndex", isBump: true },
    { key: "k", shiftKey: "K", finger: "rightMiddle" },
    { key: "l", shiftKey: "L", finger: "rightRing" },
    { key: ";", shiftKey: ":", finger: "rightPinky" },
    { key: "'", shiftKey: "\"", finger: "rightPinky" },
    { key: "Enter", label: "↵ Enter", width: "w-enter", isSpecial: true, finger: "rightPinky" },
  ],
  // Bottom Row
  [
    { key: "ShiftLeft", label: "⇧ Shift", width: "w-lshift", isSpecial: true, finger: "leftPinky" },
    { key: "z", shiftKey: "Z", finger: "leftPinky" },
    { key: "x", shiftKey: "X", finger: "leftRing" },
    { key: "c", shiftKey: "C", finger: "leftMiddle" },
    { key: "v", shiftKey: "V", finger: "leftIndex" },
    { key: "b", shiftKey: "B", finger: "leftIndex" },
    { key: "n", shiftKey: "N", finger: "rightIndex" },
    { key: "m", shiftKey: "M", finger: "rightIndex" },
    { key: ",", shiftKey: "<", finger: "rightMiddle" },
    { key: ".", shiftKey: ">", finger: "rightRing" },
    { key: "/", shiftKey: "?", finger: "rightPinky" },
    { key: "ShiftRight", label: "⇧ Shift", width: "w-rshift", isSpecial: true, finger: "rightPinky" },
  ],
  // Space Row
  [
    { key: "ControlLeft", label: "Ctrl", width: "w-mod", isSpecial: true, finger: "leftPinky" },
    { key: "AltLeft", label: "Alt", width: "w-mod", isSpecial: true, finger: "leftThumb" },
    { key: " ", label: "Space", width: "w-space", isSpecial: true, finger: "thumb" },
    { key: "AltRight", label: "Alt", width: "w-mod", isSpecial: true, finger: "rightThumb" },
    { key: "ControlRight", label: "Ctrl", width: "w-mod", isSpecial: true, finger: "rightPinky" },
  ],
];

export function VirtualKeyboard({
  activeKey,
  targetKeys = [],
  pressedKey,
  onKeyPress,
  showFingerColors = true,
  theme = "blue",
}: VirtualKeyboardProps) {
  const normalizedActive = activeKey ?? "";
  const activeFingerInfo = getFingerInfo(normalizedActive);

  // Check if active key requires Shift
  const requiresShift = /[A-Z!@#$%^&*()_+{}|:"<>?~]/.test(normalizedActive);
  const shiftHand = activeFingerInfo.hand === "left" ? "right" : "left";

  const targetSet = new Set(targetKeys.map((k) => k.toLowerCase()));

  return (
    <div className={`virtual-keyboard theme-${theme}`} aria-label="Interactive Virtual QWERTY Keyboard">
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="vk-row">
          {row.map((kDef) => {
            const isCharActive =
              normalizedActive === kDef.key ||
              normalizedActive.toLowerCase() === kDef.key.toLowerCase() ||
              (kDef.shiftKey && normalizedActive === kDef.shiftKey);

            const isShiftActive =
              requiresShift &&
              ((shiftHand === "left" && kDef.key === "ShiftLeft") ||
                (shiftHand === "right" && kDef.key === "ShiftRight"));

            const isActive = isCharActive || isShiftActive;

            const isPressed =
              pressedKey &&
              (pressedKey === kDef.key ||
                pressedKey.toLowerCase() === kDef.key.toLowerCase() ||
                (kDef.shiftKey && pressedKey === kDef.shiftKey) ||
                (kDef.key.startsWith("Shift") && pressedKey === "Shift"));

            const isTarget = targetSet.has(kDef.key.toLowerCase());

            const fingerInfo = getFingerInfo(kDef.key);

            return (
              <button
                key={kDef.key}
                type="button"
                className={`vk-key ${kDef.width || ""} ${kDef.isSpecial ? "special-key" : ""} ${
                  isActive ? "key-active" : ""
                } ${isPressed ? "key-pressed" : ""} ${isTarget ? "key-target" : ""}`}
                style={
                  showFingerColors && !isActive
                    ? ({ "--finger-color": fingerInfo.color } as React.CSSProperties)
                    : undefined
                }
                onClick={() => {
                  const keyToSend = requiresShift && kDef.shiftKey ? kDef.shiftKey : kDef.key;
                  onKeyPress?.(keyToSend);
                }}
                aria-label={`Key ${kDef.label || kDef.key}`}
              >
                {/* Dual label for shifted keys */}
                {kDef.shiftKey ? (
                  <span className="key-dual-label">
                    <span className="shift-label">{kDef.shiftKey}</span>
                    <span className="main-label">{kDef.key.toUpperCase()}</span>
                  </span>
                ) : (
                  <span className="single-label">{kDef.label || kDef.key.toUpperCase()}</span>
                )}

                {/* Tactile bump marker for F and J */}
                {kDef.isBump && <span className="tactile-bump" title="Home-row anchor ridge" />}

                {/* Active indicator dot */}
                {isActive && <span className="active-glow-dot" />}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
