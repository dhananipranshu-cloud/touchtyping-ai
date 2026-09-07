"use client";

import React from "react";
import { getFingerInfo, getKeyInstruction } from "@/lib/fingerMapping";

type HandGuideProps = {
  activeKey?: string;
  showInstructions?: boolean;
};

export function HandGuide({ activeKey, showInstructions = true }: HandGuideProps) {
  const fingerInfo = getFingerInfo(activeKey);
  const instruction = getKeyInstruction(activeKey);

  const isLeftHand = fingerInfo.hand === "left" || fingerInfo.hand === "both";
  const isRightHand = fingerInfo.hand === "right" || fingerInfo.hand === "both";

  const isLeftPinky = isLeftHand && fingerInfo.finger === "pinky";
  const isLeftRing = isLeftHand && fingerInfo.finger === "ring";
  const isLeftMiddle = isLeftHand && fingerInfo.finger === "middle";
  const isLeftIndex = isLeftHand && fingerInfo.finger === "index";
  const isLeftThumb = isLeftHand && fingerInfo.finger === "thumb";

  const isRightThumb = isRightHand && fingerInfo.finger === "thumb";
  const isRightIndex = isRightHand && fingerInfo.finger === "index";
  const isRightMiddle = isRightHand && fingerInfo.finger === "middle";
  const isRightRing = isRightHand && fingerInfo.finger === "ring";
  const isRightPinky = isRightHand && fingerInfo.finger === "pinky";

  return (
    <div className="hand-guide-container" aria-label="Finger Guidance Visualizer">
      {showInstructions && (
        <div className="finger-instruction-banner">
          <div className="finger-badge" style={{ backgroundColor: fingerInfo.color }}>
            <span className="finger-badge-dot" />
            <span className="finger-badge-name">{fingerInfo.fingerName}</span>
          </div>
          <p className="instruction-text">{instruction}</p>
        </div>
      )}

      <div className="hands-wrapper">
        {/* LEFT HAND */}
        <div className={`hand-visual hand-left ${isLeftHand ? "hand-active" : ""}`}>
          <div className="hand-label">Left Hand (ASDF)</div>
          <svg className="hand-svg" viewBox="0 0 200 170" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Palm */}
            <path
              d="M 45 110 C 40 140 60 160 100 160 C 140 160 160 140 155 110 C 150 90 50 90 45 110 Z"
              className="hand-palm"
            />
            {/* Left Pinky */}
            <g className={`finger-group ${isLeftPinky ? "finger-active" : ""}`}>
              <rect x="25" y="45" width="22" height="65" rx="11" className="finger-base" />
              <circle cx="36" cy="56" r="6" className="finger-tip" />
              <text x="36" y="90" className="finger-letter">A</text>
            </g>
            {/* Left Ring */}
            <g className={`finger-group ${isLeftRing ? "finger-active" : ""}`}>
              <rect x="52" y="25" width="22" height="85" rx="11" className="finger-base" />
              <circle cx="63" cy="36" r="6" className="finger-tip" />
              <text x="63" y="70" className="finger-letter">S</text>
            </g>
            {/* Left Middle */}
            <g className={`finger-group ${isLeftMiddle ? "finger-active" : ""}`}>
              <rect x="79" y="15" width="23" height="95" rx="11.5" className="finger-base" />
              <circle cx="90.5" cy="26" r="6" className="finger-tip" />
              <text x="90.5" y="65" className="finger-letter">D</text>
            </g>
            {/* Left Index */}
            <g className={`finger-group ${isLeftIndex ? "finger-active" : ""}`}>
              <rect x="107" y="28" width="23" height="82" rx="11.5" className="finger-base" />
              <circle cx="118.5" cy="39" r="6" className="finger-tip" />
              <text x="118.5" y="72" className="finger-letter">F</text>
            </g>
            {/* Left Thumb */}
            <g className={`finger-group ${isLeftThumb ? "finger-active" : ""}`}>
              <rect
                x="142"
                y="85"
                width="24"
                height="55"
                rx="12"
                transform="rotate(32 154 112)"
                className="finger-base"
              />
              <circle cx="168" cy="98" r="6" className="finger-tip" />
              <text x="156" y="125" className="finger-letter">␣</text>
            </g>
          </svg>
        </div>

        {/* RIGHT HAND */}
        <div className={`hand-visual hand-right ${isRightHand ? "hand-active" : ""}`}>
          <div className="hand-label">Right Hand (JKL;)</div>
          <svg className="hand-svg" viewBox="0 0 200 170" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Palm */}
            <path
              d="M 45 110 C 40 140 60 160 100 160 C 140 160 160 140 155 110 C 150 90 50 90 45 110 Z"
              className="hand-palm"
            />
            {/* Right Thumb */}
            <g className={`finger-group ${isRightThumb ? "finger-active" : ""}`}>
              <rect
                x="34"
                y="85"
                width="24"
                height="55"
                rx="12"
                transform="rotate(-32 46 112)"
                className="finger-base"
              />
              <circle cx="32" cy="98" r="6" className="finger-tip" />
              <text x="44" y="125" className="finger-letter">␣</text>
            </g>
            {/* Right Index */}
            <g className={`finger-group ${isRightIndex ? "finger-active" : ""}`}>
              <rect x="70" y="28" width="23" height="82" rx="11.5" className="finger-base" />
              <circle cx="81.5" cy="39" r="6" className="finger-tip" />
              <text x="81.5" y="72" className="finger-letter">J</text>
            </g>
            {/* Right Middle */}
            <g className={`finger-group ${isRightMiddle ? "finger-active" : ""}`}>
              <rect x="98" y="15" width="23" height="95" rx="11.5" className="finger-base" />
              <circle cx="109.5" cy="26" r="6" className="finger-tip" />
              <text x="109.5" y="65" className="finger-letter">K</text>
            </g>
            {/* Right Ring */}
            <g className={`finger-group ${isRightRing ? "finger-active" : ""}`}>
              <rect x="126" y="25" width="22" height="85" rx="11" className="finger-base" />
              <circle cx="137" cy="36" r="6" className="finger-tip" />
              <text x="137" y="70" className="finger-letter">L</text>
            </g>
            {/* Right Pinky */}
            <g className={`finger-group ${isRightPinky ? "finger-active" : ""}`}>
              <rect x="153" y="45" width="22" height="65" rx="11" className="finger-base" />
              <circle cx="164" cy="56" r="6" className="finger-tip" />
              <text x="164" y="90" className="finger-letter">;</text>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
