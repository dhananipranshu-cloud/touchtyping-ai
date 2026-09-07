/**
 * Algorithmic typing drill content generator strictly constrained to active target keys.
 * Every character in the generated strings (except spaces) is guaranteed to belong to targetKeys.
 */

export interface ChapterGeneratedContent {
  wordDrill: string[];
  sentenceDrill: string[];
  paragraphDrill: string[];
  miniGameWords: string[];
}

// Pseudo-random deterministic number generator
function createRng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Generate word patterns strictly using targetKeys.
 */
export function generateWordsFromKeys(
  keys: string[],
  count: number,
  minLen: number = 2,
  maxLen: number = 5,
  seed: number = 42
): string[] {
  if (keys.length === 0) return [];
  const rng = createRng(seed);
  const words: string[] = [];

  // Punctuation keys should not dominate the word, so separate letters and punctuation
  const letterKeys = keys.filter((k) => /^[a-zA-Z]$/.test(k));
  const pool = letterKeys.length > 0 ? letterKeys : keys;

  // Pre-seed with finger-roll permutation patterns if available
  const rolls: string[] = [];
  for (let i = 0; i < keys.length; i++) {
    for (let j = 0; j < keys.length; j++) {
      if (i !== j) {
        rolls.push(keys[i] + keys[j]);
      }
    }
  }

  // Shuffle rolls
  for (let i = rolls.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [rolls[i], rolls[j]] = [rolls[j], rolls[i]];
  }

  let rollIdx = 0;
  while (words.length < count) {
    const len = minLen + Math.floor(rng() * (maxLen - minLen + 1));
    let word = "";

    // 40% of the time, use paired finger transitions for muscle memory
    if (rolls.length > 0 && rng() < 0.4 && rollIdx < rolls.length) {
      word = rolls[rollIdx % rolls.length];
      rollIdx++;
      while (word.length < len) {
        word += pool[Math.floor(rng() * pool.length)];
      }
    } else {
      for (let c = 0; c < len; c++) {
        word += pool[Math.floor(rng() * pool.length)];
      }
    }

    if (!words.includes(word)) {
      words.push(word);
    } else {
      // Add slight variation
      words.push(word + pool[Math.floor(rng() * pool.length)]);
    }
  }

  return words.slice(0, count);
}

/**
 * Generates sentence-like phrases strictly from the given keys.
 */
export function generateSentencesFromKeys(
  keys: string[],
  sentenceCount: number,
  wordsPerSentence: number = 6,
  seed: number = 100
): string[] {
  const words = generateWordsFromKeys(keys, sentenceCount * wordsPerSentence * 2, 2, 5, seed);
  const sentences: string[] = [];
  let wIdx = 0;

  for (let i = 0; i < sentenceCount; i++) {
    const sentenceWords: string[] = [];
    const count = wordsPerSentence + (i % 3);
    for (let j = 0; j < count; j++) {
      sentenceWords.push(words[wIdx % words.length]);
      wIdx++;
    }
    sentences.push(sentenceWords.join(" "));
  }

  return sentences;
}

/**
 * Generates paragraph drills strictly from the given keys.
 */
export function generateParagraphsFromKeys(
  keys: string[],
  paragraphCount: number,
  wordsPerParagraph: number = 25,
  seed: number = 200
): string[] {
  const words = generateWordsFromKeys(keys, paragraphCount * wordsPerParagraph * 2, 2, 5, seed);
  const paragraphs: string[] = [];
  let wIdx = 0;

  for (let i = 0; i < paragraphCount; i++) {
    const paraWords: string[] = [];
    for (let j = 0; j < wordsPerParagraph; j++) {
      paraWords.push(words[wIdx % words.length]);
      wIdx++;
    }
    paragraphs.push(paraWords.join(" "));
  }

  return paragraphs;
}

/**
 * Complete content generator for a chapter strictly bounded by active targetKeys.
 */
export function generateActiveKeyChapterContent(
  targetKeys: string[],
  seedOffset: number = 1
): ChapterGeneratedContent {
  const wordDrill = generateWordsFromKeys(targetKeys, 25, 2, 5, seedOffset * 17);
  const sentenceDrill = generateSentencesFromKeys(targetKeys, 8, 6, seedOffset * 31);
  const paragraphDrill = generateParagraphsFromKeys(targetKeys, 2, 24, seedOffset * 47);
  const miniGameWords = generateWordsFromKeys(targetKeys, 20, 2, 4, seedOffset * 61);

  return {
    wordDrill,
    sentenceDrill,
    paragraphDrill,
    miniGameWords,
  };
}
