import type { FingerMapping } from "./types";

// Standard touch typing finger zones:
// Left Hand:
// Pinky: ` ~ 1 ! q Q a A z Z Tab CapsLock LeftShift
// Ring: 2 @ w W s S x X
// Middle: 3 # e E d D c C
// Index: 4 $ 5 % r R t T f F g G v V b B
// Thumb: Space
//
// Right Hand:
// Thumb: Space
// Index: 6 ^ 7 & y Y u U h H j J n N m M
// Middle: 8 * i I k K , <
// Ring: 9 ( o O l L . >
// Pinky: 0 ) - _ = + p P [ { ] } \ | ; : ' " Enter Backspace / ? RightShift

export const FINGER_COLORS = {
  leftPinky: "#f43f5e",   // Rose
  leftRing: "#f59e0b",    // Amber
  leftMiddle: "#10b981",  // Emerald
  leftIndex: "#3b82f6",   // Blue
  leftThumb: "#8b5cf6",   // Violet / Slate
  rightThumb: "#8b5cf6",
  rightIndex: "#06b6d4",  // Cyan
  rightMiddle: "#14b8a6", // Teal
  rightRing: "#f97316",   // Orange
  rightPinky: "#ec4899",  // Pink
};

const map: Record<string, FingerMapping> = {};

function register(chars: string[], hand: 'left' | 'right' | 'both', finger: 'pinky' | 'ring' | 'middle' | 'index' | 'thumb', fingerName: string, color: string) {
  chars.forEach((c) => {
    map[c] = { key: c, hand, finger, fingerName, color };
    map[c.toLowerCase()] = { key: c.toLowerCase(), hand, finger, fingerName, color };
    map[c.toUpperCase()] = { key: c.toUpperCase(), hand, finger, fingerName, color };
  });
}

// Left Hand Keys
register(["`", "~", "1", "!", "q", "a", "z"], "left", "pinky", "Left Pinky Finger", FINGER_COLORS.leftPinky);
register(["2", "@", "w", "s", "x"], "left", "ring", "Left Ring Finger", FINGER_COLORS.leftRing);
register(["3", "#", "e", "d", "c"], "left", "middle", "Left Middle Finger", FINGER_COLORS.leftMiddle);
register(["4", "$", "5", "%", "r", "t", "f", "g", "v", "b"], "left", "index", "Left Index Finger", FINGER_COLORS.leftIndex);

// Space
register([" "], "both", "thumb", "Thumb (Left or Right)", FINGER_COLORS.leftThumb);

// Right Hand Keys
register(["6", "^", "7", "&", "y", "u", "h", "j", "n", "m"], "right", "index", "Right Index Finger", FINGER_COLORS.rightIndex);
register(["8", "*", "i", "k", ",", "<"], "right", "middle", "Right Middle Finger", FINGER_COLORS.rightMiddle);
register(["9", "(", "o", "l", ".", ">"], "right", "ring", "Right Ring Finger", FINGER_COLORS.rightRing);
register(["0", ")", "-", "_", "=", "+", "p", "[", "{", "]", "}", "\\", "|", ";", ":", "'", "\"", "/", "?", "\n"], "right", "pinky", "Right Pinky Finger", FINGER_COLORS.rightPinky);

export function getFingerInfo(char: string | undefined): FingerMapping {
  if (!char) {
    return {
      key: "",
      hand: "both",
      finger: "thumb",
      fingerName: "Rest Fingers on Home Row (ASDF JKL;)",
      color: "#64748b",
    };
  }
  return map[char] || {
    key: char,
    hand: "both",
    finger: "index",
    fingerName: "Index Finger",
    color: "#3b82f6",
  };
}

export function getKeyInstruction(char: string | undefined): string {
  if (!char) return "Place your fingers lightly on the home row keys (ASDF JKL;)";
  if (char === " ") return "Press Spacebar with your thumb";
  const info = getFingerInfo(char);
  const isShiftNeeded = /[A-Z!@#$%^&*()_+{}|:"<>?~]/.test(char);
  if (isShiftNeeded) {
    const shiftHand = info.hand === "left" ? "Right" : "Left";
    return `Hold ${shiftHand} Shift with pinky, then press '${char}' with ${info.fingerName}`;
  }
  return `Press '${char}' using your ${info.fingerName}`;
}
