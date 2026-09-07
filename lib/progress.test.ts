import { describe, expect, it } from "vitest";
import { computeLevel, defaultProfile } from "./storage";
import { lessonsData } from "./lessonsData";

describe("Course & Storage System", () => {
  it("initializes 13 lessons with lesson 1 unlocked", () => {
    const profile = defaultProfile();
    expect(Object.keys(profile.lessons).length).toBe(13);
    expect(profile.lessons[1].status).toBe("available");
    expect(profile.lessons[2].status).toBe("locked");
  });

  it("computes level progression correctly", () => {
    const lvl1 = computeLevel(100);
    expect(lvl1.level).toBe(1);
    expect(lvl1.title).toBe("Novice Typist");

    const lvl3 = computeLevel(1200);
    expect(lvl3.level).toBe(3);
  });

  it("contains all 13 lessons with structured activities", () => {
    expect(lessonsData.length).toBe(13);
    lessonsData.forEach((l) => {
      expect(l.learningTips.length).toBeGreaterThan(0);
      expect(l.newKeys.length).toBeGreaterThan(0);
      expect(l.warmups.length).toBeGreaterThan(0);
      expect(l.wordDrill.length).toBeGreaterThan(0);
      expect(l.sentenceDrill.length).toBeGreaterThan(0);
      expect(l.paragraphDrill.length).toBeGreaterThan(0);
      expect(l.skillsTest.prompt.length).toBeGreaterThan(0);
    });
  });
});
