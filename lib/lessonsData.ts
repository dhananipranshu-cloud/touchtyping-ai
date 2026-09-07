import type { Lesson } from "./types";

export const COURSE_TITLE = "Beginner Typing Course";
export const COURSE_DESCRIPTION = "Master touch typing from home-row fundamentals to speed mastery in 13 structured, interactive lessons.";

export const lessonsData: Lesson[] = [
  // LESSON 1: The Home Row
  {
    id: "lesson-1",
    number: 1,
    eyebrow: "Lesson 01",
    title: "The Home Row",
    description: "Learn the foundational anchor keys (A S D F J K L ;) where your fingers rest and return after every keystroke.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";"],
    fingerFocus: "Left Pinky (A), Ring (S), Middle (D), Index (F) | Right Index (J), Middle (K), Ring (L), Pinky (;)",
    learningTips: [
      {
        title: "Locate the tactile bumps on F and J",
        text: "Your left index finger rests on 'F' and your right index finger rests on 'J'. Both keys have small raised bumps so you can position your hands without looking.",
        icon: "👆"
      },
      {
        title: "Proper hand posture and wrist elevation",
        text: "Keep your wrists straight and slightly hovering above the desk, not resting heavily on the table or wrist pad. Curve your fingers gently like holding a tennis ball.",
        icon: "✋"
      },
      {
        title: "Eyes on the screen, not the keys",
        text: "Resist the urge to look down. Trust the tactile bumps and your finger muscle memory. Accuracy at a calm pace creates rapid, lasting speed.",
        icon: "👀"
      },
      {
        title: "The rhythm of returning home",
        text: "After pressing any key, immediately return your finger back to its designated home-row anchor position.",
        icon: "🎯"
      }
    ],
    newKeys: [
      { key: "a", finger: "Left Pinky", hand: "left", tip: "Rests naturally on the far left of the home row.", row: "home" },
      { key: "s", finger: "Left Ring", hand: "left", tip: "Next to A, rests on S.", row: "home" },
      { key: "d", finger: "Left Middle", hand: "left", tip: "Rests on D, next to F.", row: "home" },
      { key: "f", finger: "Left Index", hand: "left", tip: "Anchor key with tactile raised ridge.", row: "home" },
      { key: "j", finger: "Right Index", hand: "right", tip: "Right anchor key with tactile raised bump.", row: "home" },
      { key: "k", finger: "Right Middle", hand: "right", tip: "Rests on K, next to J.", row: "home" },
      { key: "l", finger: "Right Ring", hand: "right", tip: "Rests on L, next to K.", row: "home" },
      { key: ";", finger: "Right Pinky", hand: "right", tip: "Rests on semicolon, next to L.", row: "home" }
    ],
    warmups: [
      "asdf jkl; asdf jkl; asdf jkl;",
      "aa ss dd ff jj kk ll ;; asdf jkl;",
      "fdsa ;lkj fdsa ;lkj asdf jkl;",
      "a s d f j k l ; as df jk l;"
    ],
    wordDrill: [
      "dad", "sad", "lad", "fall", "ask", "all", "jill", "flask", "lass", "salad",
      "salsa", "alas", "adds", "flak", "dads", "lads", "falls", "flasks", "asks"
    ],
    sentenceDrill: [
      "dad asks",
      "all fall",
      "a sad lad",
      "a lad asks dad",
      "dad adds a salad",
      "a flask falls",
      "ask a sad lass",
      "jill asks a lad"
    ],
    paragraphDrill: [
      "dad asks a lad. a sad lad falls. jill asks dad for a flask. dad adds a salad as all lads ask.",
      "a flask falls as jill asks dad. all lads fall as a sad lass asks. dad adds salad to a flask."
    ],
    interactivePrompts: [
      "asdf jkl; a sad dad asks all lads",
      "fall ask all jill salad salsa flask",
      "a lad falls as dad asks for salad"
    ],
    miniGame: {
      id: "game-1",
      title: "Home Row Defender",
      description: "Type the falling home-row words before they reach the ground!",
      words: ["dad", "sad", "lad", "all", "ask", "fall", "jill", "alas", "flask", "salad", "salsa", "lads"],
      speed: 1.0,
      durationSeconds: 45,
      bonusMultiplier: 1.0
    },
    skillsTest: {
      title: "Home Row Mastery Assessment",
      prompt: "dad asks a sad lad. all fall as jill asks dad. a flask falls and dad adds a fresh salad. ask all lads as a sad lass asks.",
      targetWpm: 15,
      minAccuracy: 90,
      durationSeconds: 60
    }
  },

  // LESSON 2: Left-Hand Basics (Q W E R T)
  {
    id: "lesson-2",
    number: 2,
    eyebrow: "Lesson 02",
    title: "Left-Hand Basics",
    description: "Expand your left hand reaching upward to Q, W, E, R, and T while keeping your home anchor intact.",
    targetKeys: ["q", "w", "e", "r", "t"],
    fingerFocus: "Left Pinky (Q), Left Ring (W), Left Middle (E), Left Index (R, T)",
    learningTips: [
      {
        title: "Smooth upward reach",
        text: "Reach your left fingers diagonally up-left from their home keys. Never lift your whole hand off the keyboard.",
        icon: "🚀"
      },
      {
        title: "Index finger covers R and T",
        text: "Your left index finger on 'F' handles both 'R' (directly above) and 'T' (up and slightly to the right). Always snap back to F.",
        icon: "☝️"
      },
      {
        title: "Middle finger reaches E",
        text: "'E' is the most common letter in English. Practice reaching from 'D' to 'E' smoothly until it feels effortless.",
        icon: "⚡"
      },
      {
        title: "Keep your right hand anchored",
        text: "While your left hand works on the top row, keep your right hand comfortably resting on J K L ;.",
        icon: "⚓"
      }
    ],
    newKeys: [
      { key: "q", finger: "Left Pinky", hand: "left", tip: "Reach up-left from A.", row: "top" },
      { key: "w", finger: "Left Ring", hand: "left", tip: "Reach up-left from S.", row: "top" },
      { key: "e", finger: "Left Middle", hand: "left", tip: "Reach up-left from D. Very frequent key!", row: "top" },
      { key: "r", finger: "Left Index", hand: "left", tip: "Reach directly upward from F.", row: "top" },
      { key: "t", finger: "Left Index", hand: "left", tip: "Reach up and right from F.", row: "top" }
    ],
    warmups: [
      "qwert qwert asdfg qwert",
      "frft frft swse aqsw qwert",
      "de ed fr rf st ts we ew",
      "tree fast wear water quiet"
    ],
    wordDrill: [
      "wet", "red", "raw", "art", "tea", "sea", "war", "rate", "safe", "fast",
      "tree", "west", "water", "start", "trade", "after", "wafer", "sweat", "tread"
    ],
    sentenceDrill: [
      "we see a red tree",
      "the water was fast",
      "we start a safe trade",
      "a red sea was wet",
      "dad saw a fast water rat",
      "tell the lad to start"
    ],
    paragraphDrill: [
      "we start a safe trade as the red water falls. tell the lad that the tree was wet. a fast rat saw a sweet wafer.",
      "after the trade we see a red tree. wear a safe dress as we walk west toward the fast water."
    ],
    interactivePrompts: [
      "qwert red wet tree water fast safe start trade",
      "we see a fast red tree as the water falls west",
      "tell dad that we start a safe trade after tea"
    ],
    miniGame: {
      id: "game-2",
      title: "Left-Hand Velocity",
      description: "Type fast left-hand words as they fall from above!",
      words: ["wet", "red", "art", "tea", "sea", "war", "rate", "fast", "tree", "west", "water", "trade", "sweat"],
      speed: 1.1,
      durationSeconds: 45,
      bonusMultiplier: 1.1
    },
    skillsTest: {
      title: "Left-Hand Speed Check",
      prompt: "we start a safe trade after tea. the fast red water was wet as we saw a tall tree west of the sea. tell dad to start the water.",
      targetWpm: 18,
      minAccuracy: 91,
      durationSeconds: 60
    }
  },

  // LESSON 3: Right-Hand Basics (Y U I O P)
  {
    id: "lesson-3",
    number: 3,
    eyebrow: "Lesson 03",
    title: "Right-Hand Basics",
    description: "Master the right-hand top row keys (Y, U, I, O, P) to complete vowel and consonant combinations.",
    targetKeys: ["y", "u", "i", "o", "p"],
    fingerFocus: "Right Index (Y, U), Right Middle (I), Right Ring (O), Right Pinky (P)",
    learningTips: [
      {
        title: "Index finger covers Y and U",
        text: "Your right index finger reaches upward from 'J' to 'U', and up-left to reach 'Y'. Always snap back to J.",
        icon: "👆"
      },
      {
        title: "The common vowels: I and O",
        text: "Right middle reaches from 'K' to 'I'. Right ring reaches from 'L' to 'O'. Practice these smooth reaches.",
        icon: "🌟"
      },
      {
        title: "Pinky reach to P",
        text: "Right pinky reaches from semicolon ';' upward to 'P'. Keep the rest of your hand steady without twisting.",
        icon: "🖐️"
      },
      {
        title: "Alternate hands for smooth flow",
        text: "Notice how words alternate naturally between left and right hands. Relax your shoulders and breathe evenly.",
        icon: "🌊"
      }
    ],
    newKeys: [
      { key: "y", finger: "Right Index", hand: "right", tip: "Reach up and left from J.", row: "top" },
      { key: "u", finger: "Right Index", hand: "right", tip: "Reach directly upward from J.", row: "top" },
      { key: "i", finger: "Right Middle", hand: "right", tip: "Reach directly upward from K.", row: "top" },
      { key: "o", finger: "Right Ring", hand: "right", tip: "Reach directly upward from L.", row: "top" },
      { key: "p", finger: "Right Pinky", hand: "right", tip: "Reach directly upward from semicolon.", row: "top" }
    ],
    warmups: [
      "yuiop yuiop hjkl; yuiop",
      "jy ju ki lo ;p yuiop",
      "you up joy pop pool loop",
      "play pull your open soup"
    ],
    wordDrill: [
      "you", "joy", "oil", "lip", "pop", "put", "pay", "play", "poor", "pool",
      "look", "loop", "soup", "pure", "keep", "peak", "your", "open", "pull"
    ],
    sentenceDrill: [
      "you play in a pool",
      "look at your soup",
      "keep your oil pure",
      "you put a pop in a cup",
      "open your pool for joy",
      "pull a rope up high"
    ],
    paragraphDrill: [
      "you look at your soup as you play in a pool. open your heart to joy and keep your hope pure.",
      "pull up your loop and look at your play. keep a pure joy as you pour oil in a cup."
    ],
    interactivePrompts: [
      "yuiop you joy oil play pool pure look open",
      "you keep your pure soup in a pool of joy",
      "look at your play as you pull up a rope"
    ],
    miniGame: {
      id: "game-3",
      title: "Right-Hand Orbit",
      description: "Type right-hand top-row words to boost your rocket into orbit!",
      words: ["you", "joy", "oil", "lip", "pop", "put", "pay", "play", "pool", "look", "soup", "pure", "open"],
      speed: 1.2,
      durationSeconds: 45,
      bonusMultiplier: 1.15
    },
    skillsTest: {
      title: "Right-Hand Fluency Assessment",
      prompt: "you play with joy in your pool. look at your soup and keep your oil pure. open your loop as you pull up a rope.",
      targetWpm: 20,
      minAccuracy: 92,
      durationSeconds: 60
    }
  },

  // LESSON 4: Complete Top Row (Q W E R T Y U I O P)
  {
    id: "lesson-4",
    number: 4,
    eyebrow: "Lesson 04",
    title: "Complete Top Row",
    description: "Combine all 10 top row keys with the home row to type hundreds of rich English words effortlessly.",
    targetKeys: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    fingerFocus: "Full coordination between left and right hand top-row reaches",
    learningTips: [
      {
        title: "Two-handed harmony",
        text: "When one hand reaches up to the top row, keep the opposite hand poised at home. This creates a balanced seesaw motion.",
        icon: "⚖️"
      },
      {
        title: "The center keys: T and Y",
        text: "T is left index; Y is right index. They sit side by side in the center. Make clean, precise touches.",
        icon: "🎯"
      },
      {
        title: "Type complete words in rhythmic bursts",
        text: "Hear the rhythm of each word. Tap keys with even duration rather than rushing single letters.",
        icon: "🎵"
      },
      {
        title: "Posture check",
        text: "Sit tall with shoulders relaxed. Feet flat on the floor. Keep elbows at a comfortable 90-degree angle.",
        icon: "🧘"
      }
    ],
    newKeys: [
      { key: "q", finger: "Left Pinky", hand: "left", tip: "Top row far left", row: "top" },
      { key: "w", finger: "Left Ring", hand: "left", tip: "Top row left ring", row: "top" },
      { key: "e", finger: "Left Middle", hand: "left", tip: "Top row left middle", row: "top" },
      { key: "r", finger: "Left Index", hand: "left", tip: "Top row left index", row: "top" },
      { key: "t", finger: "Left Index", hand: "left", tip: "Top row center left", row: "top" },
      { key: "y", finger: "Right Index", hand: "right", tip: "Top row center right", row: "top" },
      { key: "u", finger: "Right Index", hand: "right", tip: "Top row right index", row: "top" },
      { key: "i", finger: "Right Middle", hand: "right", tip: "Top row right middle", row: "top" },
      { key: "o", finger: "Right Ring", hand: "right", tip: "Top row right ring", row: "top" },
      { key: "p", finger: "Right Pinky", hand: "right", tip: "Top row far right", row: "top" }
    ],
    warmups: [
      "qwert yuiop qwert yuiop",
      "ty yt ty yt er re ui iu op po",
      "type write power quiet paper",
      "the quick power write water"
    ],
    wordDrill: [
      "type", "write", "power", "quiet", "paper", "water", "party", "story", "great", "quote",
      "treat", "praise", "route", "tower", "people", "report", "update", "proper", "letter"
    ],
    sentenceDrill: [
      "we write a great story",
      "people type on proper paper",
      "you write a quiet report",
      "the party was great today",
      "keep your power and write well",
      "they update the great report"
    ],
    paragraphDrill: [
      "we write a great story on white paper. people type every quiet report with proper power and pride. keep your posture steady.",
      "they write a great letter to update the team. type with power and quiet pride as you write each proper word."
    ],
    interactivePrompts: [
      "qwert yuiop type write power story report people",
      "we write a great report with proper power and pride",
      "people type quiet words as they write a great story"
    ],
    miniGame: {
      id: "game-4",
      title: "Top Row Blitz",
      description: "Type top-row words to clear incoming word meteors!",
      words: ["type", "write", "power", "quiet", "paper", "party", "story", "great", "quote", "treat", "tower", "people"],
      speed: 1.25,
      durationSeconds: 50,
      bonusMultiplier: 1.2
    },
    skillsTest: {
      title: "Top Row Mastery Challenge",
      prompt: "we write a great story with proper power. people type quiet words on clean paper to update the team report. write with steady speed.",
      targetWpm: 22,
      minAccuracy: 92,
      durationSeconds: 60
    }
  },

  // LESSON 5: Bottom Row — Left (Z X C V B)
  {
    id: "lesson-5",
    number: 5,
    eyebrow: "Lesson 05",
    title: "Bottom Row — Left",
    description: "Learn the downward left-hand reaches: Z, X, C, V, and B for maximum vocabulary expansion.",
    targetKeys: ["z", "x", "c", "v", "b"],
    fingerFocus: "Left Pinky (Z), Left Ring (X), Left Middle (C), Left Index (V, B)",
    learningTips: [
      {
        title: "Downward diagonal curling",
        text: "Reach down to the bottom row by curling your finger inward rather than dropping your palm.",
        icon: "👇"
      },
      {
        title: "Index reaches both V and B",
        text: "Your left index finger reaches down from 'F' to 'V' (directly down) and 'B' (down and right). Snap back to F!",
        icon: "✌️"
      },
      {
        title: "Middle finger to C, Ring to X",
        text: "From 'D', curl middle finger to 'C'. From 'S', curl ring finger to 'X'. Keep movements small and crisp.",
        icon: "🎯"
      },
      {
        title: "Pinky curl to Z",
        text: "'Z' requires curling your left pinky down from 'A'. Take your time with this less-frequent key.",
        icon: "🐢"
      }
    ],
    newKeys: [
      { key: "z", finger: "Left Pinky", hand: "left", tip: "Curl down-left from A.", row: "bottom" },
      { key: "x", finger: "Left Ring", hand: "left", tip: "Curl down-left from S.", row: "bottom" },
      { key: "c", finger: "Left Middle", hand: "left", tip: "Curl down-left from D.", row: "bottom" },
      { key: "v", finger: "Left Index", hand: "left", tip: "Curl directly down from F.", row: "bottom" },
      { key: "b", finger: "Left Index", hand: "left", tip: "Reach down and right from F.", row: "bottom" }
    ],
    warmups: [
      "zxcvb zxcvb asdfg zxcvb",
      "az sx dc fv fb zxcvb",
      "box cup car voice brave",
      "exact visit cover basic"
    ],
    wordDrill: [
      "box", "car", "cup", "cab", "cat", "vex", "van", "zip", "brave", "basic",
      "voice", "cover", "exact", "extra", "black", "beach", "vivid", "zebra", "cabin"
    ],
    sentenceDrill: [
      "the brave cat sat in a cab",
      "we visit the vivid beach",
      "pack the exact box in a van",
      "a black cat has a calm voice",
      "cover the box with extra care",
      "the zebra ran past the cabin"
    ],
    paragraphDrill: [
      "the brave cat sat in a black box. we visit the vivid beach and pack extra bread in a van. cover every box with basic care.",
      "a brave boy can drive a cab past the beach. we see a vivid zebra near the cabin as the cat rests."
    ],
    interactivePrompts: [
      "zxcvb box car cup van brave basic voice exact",
      "the brave cat sat in a black box near the beach",
      "pack the exact box and visit the vivid cabin"
    ],
    miniGame: {
      id: "game-5",
      title: "Left Bottom Dash",
      description: "Type lower-left words to help the runner jump obstacles!",
      words: ["box", "car", "cup", "cab", "cat", "van", "zip", "brave", "basic", "voice", "cover", "exact", "black"],
      speed: 1.3,
      durationSeconds: 50,
      bonusMultiplier: 1.25
    },
    skillsTest: {
      title: "Left Bottom Accuracy Test",
      prompt: "the brave boy packed an exact black box in the van. we visit the vivid beach near the quiet cabin with extra care.",
      targetWpm: 24,
      minAccuracy: 92,
      durationSeconds: 60
    }
  },

  // LESSON 6: Bottom Row — Right (N M , . /)
  {
    id: "lesson-6",
    number: 6,
    eyebrow: "Lesson 06",
    title: "Bottom Row — Right",
    description: "Complete the lower keyboard with N, M, Comma (,), Period (.), and Slash (/) for natural punctuation.",
    targetKeys: ["n", "m", ",", ".", "/"],
    fingerFocus: "Right Index (N, M), Right Middle (,), Right Ring (.), Right Pinky (/)",
    learningTips: [
      {
        title: "Right index covers N and M",
        text: "Reach down-left from 'J' to 'N', and directly down from 'J' to 'M'. Always return to J.",
        icon: "👇"
      },
      {
        title: "Punctuation basics: Comma and Period",
        text: "Curl right middle from 'K' to Comma (,). Curl right ring from 'L' to Period (.). These are essential for proper sentences.",
        icon: "✍️"
      },
      {
        title: "Right pinky reaches Slash",
        text: "Curl right pinky down from semicolon (;) to Slash (/).",
        icon: "🪄"
      },
      {
        title: "Space after punctuation",
        text: "Always tap the Spacebar with your thumb immediately after a comma or period.",
        icon: "⌨️"
      }
    ],
    newKeys: [
      { key: "n", finger: "Right Index", hand: "right", tip: "Reach down and left from J.", row: "bottom" },
      { key: "m", finger: "Right Index", hand: "right", tip: "Curl directly down from J.", row: "bottom" },
      { key: ",", finger: "Right Middle", hand: "right", tip: "Curl down from K for comma.", row: "bottom" },
      { key: ".", finger: "Right Ring", hand: "right", tip: "Curl down from L for period.", row: "bottom" },
      { key: "/", finger: "Right Pinky", hand: "right", tip: "Curl down from semicolon for slash.", row: "bottom" }
    ],
    warmups: [
      "nm,. / nm,. / jkl; nm,.",
      "jn jm k, l. ;/ nm,.",
      "man, moon, mind. name, norm.",
      "calm, kind, warm. time, more."
    ],
    wordDrill: [
      "man", "men", "name", "moon", "mind", "norm", "calm", "time", "warm", "rain",
      "main", "money", "melon", "minor", "modern", "moment", "manner", "common"
    ],
    sentenceDrill: [
      "a calm mind is a warm companion.",
      "the moon is bright, calm, and clear.",
      "take time, make money, and be kind.",
      "name the main minor point now.",
      "we can win, learn, and grow.",
      "rain fell on the warm melon."
    ],
    paragraphDrill: [
      "a calm mind brings warm thoughts. take time to learn, practice every day, and make steady progress. modern typing is smooth.",
      "the moon shines bright on the calm river. we walk, talk, and listen to the quiet rain on the warm roof."
    ],
    interactivePrompts: [
      "nm,. / man moon mind calm time name norm modern",
      "a calm mind is bright, clear, and steady every day.",
      "take time, make progress, and learn modern typing."
    ],
    miniGame: {
      id: "game-6",
      title: "Punctuation Pilot",
      description: "Type words and punctuation accurately to navigate through mountain arches!",
      words: ["man,", "moon.", "mind,", "calm.", "time,", "warm.", "main,", "money.", "modern,"],
      speed: 1.3,
      durationSeconds: 50,
      bonusMultiplier: 1.3
    },
    skillsTest: {
      title: "Bottom Row & Punctuation Test",
      prompt: "a calm mind brings warm thoughts. take time, make progress, and learn to type with precision. the modern world needs clear writing.",
      targetWpm: 25,
      minAccuracy: 93,
      durationSeconds: 60
    }
  },

  // LESSON 7: Full Alphabet (All letter keys)
  {
    id: "lesson-7",
    number: 7,
    eyebrow: "Lesson 07",
    title: "Full Alphabet",
    description: "Synthesize all 26 letters of the English alphabet across top, home, and bottom rows with seamless transitions.",
    targetKeys: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"],
    fingerFocus: "Complete 10-finger muscle memory across all 3 letter rows",
    learningTips: [
      {
        title: "All 26 letters unlocked!",
        text: "You now know the physical position of every single letter on the keyboard. Celebrate this huge milestone!",
        icon: "🎉"
      },
      {
        title: "Look ahead at the next word",
        text: "While typing one word, let your eyes scan the upcoming word. This eliminates hesitations between words.",
        icon: "👁️"
      },
      {
        title: "Eliminate excess finger movement",
        text: "Keep non-typing fingers hovering close to the home row. Smaller movements equal faster, less tiring typing.",
        icon: "✨"
      },
      {
        title: "Pangram mastery",
        text: "A pangram contains every letter of the alphabet. Practicing pangrams sharpens every single finger reflex.",
        icon: "🏆"
      }
    ],
    newKeys: [
      { key: "g", finger: "Left Index", hand: "left", tip: "Reach inward to the right from F.", row: "home" },
      { key: "h", finger: "Right Index", hand: "right", tip: "Reach inward to the left from J.", row: "home" },
      { key: "a-z", finger: "All Fingers", hand: "both", tip: "Every letter key is now in play.", row: "home" }
    ],
    warmups: [
      "abcdefghijklmnopqrstuvwxyz",
      "the quick brown fox jumps over the lazy dog",
      "pack my box with five dozen liquor jugs",
      "sphinx of black quartz judge my vow"
    ],
    wordDrill: [
      "quick", "brown", "jumps", "lazy", "quartz", "vow", "judge", "flock", "sphinx",
      "bright", "flight", "rhythm", "oxygen", "journey", "galaxy", "keyboard", "master"
    ],
    sentenceDrill: [
      "the quick brown fox jumps over the lazy dog.",
      "pack my box with five dozen liquor jugs.",
      "a quick movement of the enemy will jeopardize six gunboats.",
      "jack quietly moved up front and seized the big prize.",
      "bright wizards jump quickly for a joyful fox."
    ],
    paragraphDrill: [
      "the quick brown fox jumps over the lazy dog. pack my box with five dozen liquor jugs. sphinx of black quartz, judge my vow with joyful accuracy and speed.",
      "touch typing unlocks effortless digital writing. as every finger learns its natural home, words flow directly from your mind onto the screen with calm clarity."
    ],
    interactivePrompts: [
      "the quick brown fox jumps over the lazy dog every day.",
      "pack my box with five dozen glass jars and golden jugs.",
      "bright wizards jump quickly and judge every joyful prize."
    ],
    miniGame: {
      id: "game-7",
      title: "Alphabet Galaxy",
      description: "Type complete pangram words before alien craft land on your base!",
      words: ["quick", "brown", "jumps", "lazy", "quartz", "judge", "sphinx", "bright", "rhythm", "galaxy", "journey"],
      speed: 1.35,
      durationSeconds: 50,
      bonusMultiplier: 1.35
    },
    skillsTest: {
      title: "Full Alphabet Speed & Accuracy Test",
      prompt: "the quick brown fox jumps over the lazy dog. jack quietly moved up front and seized the big prize. typing every letter smoothly builds true mastery.",
      targetWpm: 28,
      minAccuracy: 93,
      durationSeconds: 60
    }
  },

  // LESSON 8: Capital Letters (Shift + letters)
  {
    id: "lesson-8",
    number: 8,
    eyebrow: "Lesson 08",
    title: "Capital Letters",
    description: "Master the Shift keys using the opposite-hand rule for crisp, professional capitalization.",
    targetKeys: ["Shift", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"],
    fingerFocus: "Opposite Pinky on Shift while opposite hand types the letter",
    learningTips: [
      {
        title: "The Golden Opposite-Hand Shift Rule",
        text: "When capitalizing a LEFT-hand letter (like 'A' or 'T'), hold RIGHT Shift with your right pinky. When capitalizing a RIGHT-hand letter (like 'J' or 'O'), hold LEFT Shift with your left pinky.",
        icon: "🌟"
      },
      {
        title: "Never use Caps Lock for single capitals",
        text: "Caps Lock requires two taps (on and off) and breaks your flow. Train yourself to use Shift fluidly.",
        icon: "🚫"
      },
      {
        title: "Hold Shift first, then tap the letter",
        text: "Press and hold the Shift key slightly before tapping the letter, then release Shift promptly.",
        icon: "⏱️"
      },
      {
        title: "Keep anchor fingers grounded",
        text: "While your pinky reaches for Shift, keep the rest of that hand steady near home row.",
        icon: "⚓"
      }
    ],
    newKeys: [
      { key: "LeftShift", finger: "Left Pinky", hand: "left", tip: "Hold when typing right-hand capital letters.", row: "bottom" },
      { key: "RightShift", finger: "Right Pinky", hand: "right", tip: "Hold when typing left-hand capital letters.", row: "bottom" }
    ],
    warmups: [
      "Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj",
      "Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt",
      "Uu Vv Ww Xx Yy Zz",
      "London Paris Tokyo New York Sydney"
    ],
    wordDrill: [
      "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
      "January", "March", "April", "June", "August", "October", "December",
      "America", "Europe", "Asia", "London", "Tokyo", "Python", "JavaScript"
    ],
    sentenceDrill: [
      "Alice and Bob visited Paris on Monday.",
      "The United States and Canada share a long border.",
      "Tokyo is the bustling capital of Japan.",
      "In March, Oliver traveled across Europe.",
      "Dr. Watson and Sherlock Holmes solved the mystery.",
      "Queen Victoria reigned for many decades."
    ],
    paragraphDrill: [
      "On Monday morning, Emma and Liam arrived in New York City. They visited Central Park, the Empire State Building, and the Metropolitan Museum of Art before catching a train to Boston.",
      "Throughout history, leaders like Abraham Lincoln and Winston Churchill inspired nations with powerful speeches. Clear writing requires proper capitalization of names, places, and titles."
    ],
    interactivePrompts: [
      "Alice and Bob visited London, Paris, and Tokyo in April.",
      "Monday, Wednesday, and Friday are great days to practice typing.",
      "The Pacific Ocean is larger than the Atlantic Ocean."
    ],
    miniGame: {
      id: "game-8",
      title: "Capital Climber",
      description: "Type capitalized proper nouns to scale the skyscraper!",
      words: ["Monday", "Friday", "London", "Tokyo", "Paris", "America", "Europe", "January", "Python", "JavaScript", "Empire"],
      speed: 1.4,
      durationSeconds: 50,
      bonusMultiplier: 1.4
    },
    skillsTest: {
      title: "Capitalization Fluency Exam",
      prompt: "On Friday, Dr. Sarah Jenkins presented her research in London. Scholars from Harvard, Oxford, and Tokyo praised the clear findings. Practice creates effortless mastery.",
      targetWpm: 30,
      minAccuracy: 94,
      durationSeconds: 60
    }
  },

  // LESSON 9: Numbers (1 2 3 4 5 6 7 8 9 0)
  {
    id: "lesson-9",
    number: 9,
    eyebrow: "Lesson 09",
    title: "Numbers",
    description: "Reach upward to the number row (1-0) using designated fingers without losing your home-row bearings.",
    targetKeys: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
    fingerFocus: "Left: 1 (Pinky), 2 (Ring), 3 (Middle), 4/5 (Index) | Right: 6/7 (Index), 8 (Middle), 9 (Ring), 0 (Pinky)",
    learningTips: [
      {
        title: "The number row finger lanes",
        text: "Each number key directly above a top-row key is typed by the same finger: 1 (Q finger), 2 (W finger), 3 (E finger), 4 & 5 (R & T finger).",
        icon: "🔢"
      },
      {
        title: "Right hand numbers",
        text: "6 & 7 (Index), 8 (Middle), 9 (Ring), 0 (Pinky). Always snap back to J K L ; after pressing a number.",
        icon: "🖐️"
      },
      {
        title: "Don't look at the top row",
        text: "Number reaches are slightly longer. Feel the distance with your fingertips rather than glancing down.",
        icon: "📏"
      },
      {
        title: "Rhythmic pacing with digits",
        text: "When numbers appear in text, slow down slightly to preserve your 95%+ accuracy standard.",
        icon: "⏳"
      }
    ],
    newKeys: [
      { key: "1", finger: "Left Pinky", hand: "left", tip: "Reach up past Q to 1.", row: "number" },
      { key: "2", finger: "Left Ring", hand: "left", tip: "Reach up past W to 2.", row: "number" },
      { key: "3", finger: "Left Middle", hand: "left", tip: "Reach up past E to 3.", row: "number" },
      { key: "4", finger: "Left Index", hand: "left", tip: "Reach up past R to 4.", row: "number" },
      { key: "5", finger: "Left Index", hand: "left", tip: "Reach up past T to 5.", row: "number" },
      { key: "6", finger: "Right Index", hand: "right", tip: "Reach up past Y to 6.", row: "number" },
      { key: "7", finger: "Right Index", hand: "right", tip: "Reach up past U to 7.", row: "number" },
      { key: "8", finger: "Right Middle", hand: "right", tip: "Reach up past I to 8.", row: "number" },
      { key: "9", finger: "Right Ring", hand: "right", tip: "Reach up past O to 9.", row: "number" },
      { key: "0", finger: "Right Pinky", hand: "right", tip: "Reach up past P to 0.", row: "number" }
    ],
    warmups: [
      "12345 67890 12345 67890",
      "1a 2s 3d 4f 5f 6j 7j 8k 9l 0;",
      "1984 2024 100 250 500 1000",
      "12 34 56 78 90 2026 365 24 7"
    ],
    wordDrill: [
      "1st", "2nd", "3rd", "4th", "5th", "10th", "100m", "50km", "365days",
      "24hours", "60mins", "1999", "2020", "2026", "room101", "flight404"
    ],
    sentenceDrill: [
      "The year 2026 has 365 days and 52 weeks.",
      "Flight 747 departs at gate 18 at 09:30 in the morning.",
      "We ordered 12 apples, 4 oranges, and 25 sweet berries.",
      "The top speed was 120 km/h on highway 80.",
      "In 1969, Apollo 11 landed on the moon with 3 astronauts.",
      "Her phone number ends with 4092 and 8175."
    ],
    paragraphDrill: [
      "In 2026, over 500 students completed the 13 lessons of the typing course. On average, their speed improved from 15 WPM to 45 WPM within 30 days of 20-minute daily practice.",
      "The marathon of 42 kilometers attracted 1250 runners from 48 countries. The winner finished in 2 hours, 8 minutes, and 35 seconds, setting a new record for 2026."
    ],
    interactivePrompts: [
      "12345 67890 In 2026 we have 365 days and 24 hours in 1 day.",
      "Flight 404 landed at 10:45 with 180 passengers on runway 27.",
      "There are 50 states, 7 continents, and 195 nations in the world."
    ],
    miniGame: {
      id: "game-9",
      title: "Number Matrix",
      description: "Type number combinations quickly to defuse the security locks!",
      words: ["2026", "1984", "100m", "365", "24/7", "747", "1250", "4092", "8175", "10th", "50km"],
      speed: 1.4,
      durationSeconds: 50,
      bonusMultiplier: 1.45
    },
    skillsTest: {
      title: "Number Row Certification",
      prompt: "In 2026, about 85% of professionals type over 40 words per minute. A team of 12 engineers built 35 new features in 100 days across 4 major releases.",
      targetWpm: 32,
      minAccuracy: 94,
      durationSeconds: 60
    }
  },

  // LESSON 10: Symbols (! @ # $ % ^ & * ( ))
  {
    id: "lesson-10",
    number: 10,
    eyebrow: "Lesson 10",
    title: "Symbols",
    description: "Combine Shift with the number row for standard symbols (! @ # $ % ^ & * ( )) used in coding, math, and messaging.",
    targetKeys: ["!", "@", "#", "$", "%", "^", "&", "*", "(", ")"],
    fingerFocus: "Opposite Shift + corresponding number row finger",
    learningTips: [
      {
        title: "Symbol coordinate mapping",
        text: "Symbols reside on the number keys: ! (Shift+1), @ (Shift+2), # (Shift+3), $ (Shift+4), % (Shift+5), ^ (Shift+6), & (Shift+7), * (Shift+8), ( (Shift+9), ) (Shift+0).",
        icon: "🔣"
      },
      {
        title: "Always use the opposite pinky for Shift",
        text: "For symbols 1-5 (Left Hand), hold RIGHT Shift with your right pinky. For symbols 6-0 (Right Hand), hold LEFT Shift with your left pinky.",
        icon: "💡"
      },
      {
        title: "Parentheses pair naturally",
        text: "( is Shift+9 (right ring); ) is Shift+0 (right pinky). Hold left Shift while typing both smoothly.",
        icon: "🧩"
      },
      {
        title: "Patience with complex symbols",
        text: "Symbols take slightly longer to internalize. Focus on clean, deliberate hand posture.",
        icon: "🧘"
      }
    ],
    newKeys: [
      { key: "!", finger: "Left Pinky", hand: "left", tip: "Right Shift + 1", row: "number" },
      { key: "@", finger: "Left Ring", hand: "left", tip: "Right Shift + 2 (email symbol)", row: "number" },
      { key: "#", finger: "Left Middle", hand: "left", tip: "Right Shift + 3 (hashtag/number)", row: "number" },
      { key: "$", finger: "Left Index", hand: "left", tip: "Right Shift + 4 (dollar)", row: "number" },
      { key: "%", finger: "Left Index", hand: "left", tip: "Right Shift + 5 (percent)", row: "number" },
      { key: "^", finger: "Right Index", hand: "right", tip: "Left Shift + 6 (caret)", row: "number" },
      { key: "&", finger: "Right Index", hand: "right", tip: "Left Shift + 7 (ampersand)", row: "number" },
      { key: "*", finger: "Right Middle", hand: "right", tip: "Left Shift + 8 (asterisk)", row: "number" },
      { key: "(", finger: "Right Ring", hand: "right", tip: "Left Shift + 9 (open parenthesis)", row: "number" },
      { key: ")", finger: "Right Pinky", hand: "right", tip: "Left Shift + 0 (close parenthesis)", row: "number" }
    ],
    warmups: [
      "! @ # $ % ^ & * ( )",
      "1! 2@ 3# 4$ 5% 6^ 7& 8* 9( 0)",
      "(100%) ($50) (user@mail.com) #1",
      "save 25% on $100 items & win!"
    ],
    wordDrill: [
      "$100", "50%", "#1", "user@email.com", "(yes)", "(no)", "R&D", "Tom&Jerry",
      "100%!", "Win!", "$25.00", "5*5=25", "tag#dev", "id#99"
    ],
    sentenceDrill: [
      "Save 20% on all orders over $50 today!",
      "Contact support at help@typingmagic.com for details.",
      "The final score was 100% (an incredible result!).",
      "Items #1 & #2 cost $45 and $90 respectively.",
      "Use (Shift + 8) to type the asterisk (*) symbol.",
      "Great job! You earned 100% on the #1 test."
    ],
    paragraphDrill: [
      "Special discounts apply: save 25% on any purchase above $100! Send your confirmation receipt to billing@company.org. Thank you for choosing our service (rated #1 in 2026).",
      "In modern programming, symbols like (&), (*), ($), and (%) appear in nearly every file. Mastering them without glancing at your keyboard is what distinguishes expert typists."
    ],
    interactivePrompts: [
      "! @ # $ % ^ & * ( ) Save 25% on $100 orders & win #1 prize!",
      "Send email to alex@domain.com (subject: Project #42) today!",
      "The result was 100% ($250 total) & earned a 5-star review."
    ],
    miniGame: {
      id: "game-10",
      title: "Symbol Storm",
      description: "Pop falling symbol bubbles before they burst on the shield!",
      words: ["$100", "50%", "#1", "user@mail.com", "(great)", "R&D", "100%!", "$25", "(bonus)", "#win"],
      speed: 1.45,
      durationSeconds: 50,
      bonusMultiplier: 1.5
    },
    skillsTest: {
      title: "Symbols Mastery Test",
      prompt: "Special announcement: Save 30% on all $150 packages today! Email us at team@magic.com (quote code #WIN2026) to claim your 100% satisfaction guarantee.",
      targetWpm: 32,
      minAccuracy: 94,
      durationSeconds: 60
    }
  },

  // LESSON 11: Words & Sentences (Mixed keyboard practice)
  {
    id: "lesson-11",
    number: 11,
    eyebrow: "Lesson 11",
    title: "Words & Sentences",
    description: "Integrate letters, capitals, numbers, and punctuation in realistic real-world paragraphs and dialogues.",
    targetKeys: ["all"],
    fingerFocus: "Seamless full-keyboard rhythm and dynamic word-chunking",
    learningTips: [
      {
        title: "Word-chunking technique",
        text: "Train your brain to see whole words rather than individual letters. Type common words like 'the', 'and', 'with', 'that' in continuous single fluid motions.",
        icon: "🧠"
      },
      {
        title: "Maintain steady baseline tempo",
        text: "Avoid racing on easy words and stalling on hard words. Maintain a steady, calm metronome-like typing tempo.",
        icon: "⏱️"
      },
      {
        title: "Breath control and relaxation",
        text: "Take slow, calm breaths. Ensure your jaw, neck, and shoulders remain relaxed throughout long typing sessions.",
        icon: "🌬️"
      },
      {
        title: "Zero-error mindset",
        text: "When you type with 98%+ accuracy, high speed occurs naturally as a byproduct of zero backspacing.",
        icon: "🎯"
      }
    ],
    newKeys: [
      { key: "mixed", finger: "All Fingers", hand: "both", tip: "Integrate all keyboard rows together.", row: "home" }
    ],
    warmups: [
      "The quick brown fox jumps over the lazy dog 10 times.",
      "Practice makes permanent; correct practice makes perfect.",
      "Consistency, accuracy, rhythm, and speed (in that order).",
      "Today is a fantastic day to type with confidence & joy."
    ],
    wordDrill: [
      "confidence", "discipline", "excellence", "achievement", "momentum",
      "deliberate", "frequency", "knowledge", "structure", "progressive",
      "automatic", "navigation", "experience", "foundation", "mastery"
    ],
    sentenceDrill: [
      "Deliberate practice transforms awkward keystrokes into automatic reflexes.",
      "In 2026, touch typing remains the most valuable human-computer interface skill.",
      "Write with clarity, edit with precision, and communicate with empathy.",
      "A steady typist typing at 50 WPM with 99% accuracy outperforms a frantic 70 WPM typist.",
      "Consistency across 15 minutes each day builds lasting neurological pathways."
    ],
    paragraphDrill: [
      "Touch typing is not merely about typing quickly; it is about removing the friction between thought and expression. When your hands move effortlessly across the keys, your conscious mind is completely free to focus on creativity, logic, and problem solving.",
      "By completing 11 lessons of structured training, you have established solid neuromuscular memory. Every key from the home row to numbers and symbols now has a dedicated finger pathway."
    ],
    interactivePrompts: [
      "Deliberate practice transforms conscious effort into automatic muscle memory.",
      "When typing feels effortless, your mind is free to focus on deep creative thinking.",
      "Consistency, precision, and calm rhythm are the true secrets of master typists."
    ],
    miniGame: {
      id: "game-11",
      title: "Sentence Sprint",
      description: "Race against virtual pace ghosts by typing full sentences with steady rhythm!",
      words: ["confidence", "discipline", "excellence", "achievement", "momentum", "deliberate", "frequency", "knowledge", "structure"],
      speed: 1.5,
      durationSeconds: 60,
      bonusMultiplier: 1.55
    },
    skillsTest: {
      title: "Mixed Keyboard Integration Assessment",
      prompt: "Touch typing removes the barrier between your thoughts and the digital screen. When you type with 98% accuracy, ideas flow seamlessly. Keep your posture tall and your fingers relaxed.",
      targetWpm: 35,
      minAccuracy: 95,
      durationSeconds: 60
    }
  },

  // LESSON 12: Speed Training (Speed + accuracy exercises)
  {
    id: "lesson-12",
    number: 12,
    eyebrow: "Lesson 12",
    title: "Speed Training",
    description: "Push your words-per-minute threshold with sprint bursts, rhythm drills, and high-frequency n-grams.",
    targetKeys: ["all"],
    fingerFocus: "High-frequency bi-grams, tri-grams, and finger agility optimization",
    learningTips: [
      {
        title: "The common n-grams",
        text: "Practice top English bigrams: 'th', 'he', 'in', 'er', 'an', 're', 'on', 'at', 'en', 'nd'. Typing these in single reflex bursts dramatically increases WPM.",
        icon: "⚡"
      },
      {
        title: "Sprint and recovery intervals",
        text: "Type 30-second sprint bursts at your maximum speed, followed by 30 seconds of slow, ultra-accurate recovery typing.",
        icon: "🏃"
      },
      {
        title: "Light tactile touch",
        text: "Do not bottom out keys with heavy force. Use a light, featherweight tap that bounces off the actuation point.",
        icon: "🪶"
      },
      {
        title: "Peripheral buffer scanning",
        text: "Keep your gaze 2 to 3 words ahead of what your fingers are currently typing. This maintains a continuous cognitive buffer.",
        icon: "🔭"
      }
    ],
    newKeys: [
      { key: "speed", finger: "All Fingers", hand: "both", tip: "Optimize keystroke travel and transition speed.", row: "home" }
    ],
    warmups: [
      "th he in er an re on at en nd st ed to it ou ea hi is or ti",
      "the and that have with this from they would there their",
      "fast faster fastest speed velocity rapid quick agile nimble",
      "smooth is fast and fast is smooth. rhythm creates speed."
    ],
    wordDrill: [
      "accelerate", "efficient", "fluidity", "cadence", "instant", "dynamic",
      "velocity", "streamline", "performance", "precision", "reflexes",
      "threshold", "breakthrough", "rhythmic", "unlocked"
    ],
    sentenceDrill: [
      "Smooth is fast, and fast is smooth when your hands are relaxed.",
      "Speed is the natural consequence of flawless accuracy and relaxed rhythm.",
      "Your fingers glide across the keyboard with effortless precision.",
      "Notice how high-frequency words flow in single continuous reflex motions.",
      "Push past your previous record by keeping your focus on the upcoming word."
    ],
    paragraphDrill: [
      "True typing speed is born from deep familiarity. When you no longer have to think about which finger reaches for which key, your fingers dance across the keyboard at speeds exceeding 50 to 80 words per minute. Maintain a calm heart and light touch.",
      "Speed training exercises your neurological response time. By pushing your comfort zone in short bursts while holding a strict 95% accuracy boundary, your baseline typing speed permanently shifts upward."
    ],
    interactivePrompts: [
      "Smooth is fast and fast is smooth when your hands are light and relaxed.",
      "Speed is the natural result of flawless precision, rhythm, and confidence.",
      "Gliding across the keyboard with light touches unlocks true typing speed."
    ],
    miniGame: {
      id: "game-12",
      title: "Hyper Speed Rush",
      description: "High-speed arcade challenge: type fast-moving targets to rack up mega combos!",
      words: ["accelerate", "efficient", "fluidity", "instant", "dynamic", "velocity", "precision", "reflexes", "breakthrough", "rhythmic"],
      speed: 1.65,
      durationSeconds: 60,
      bonusMultiplier: 1.6
    },
    skillsTest: {
      title: "Advanced Speed Sprint Test",
      prompt: "True typing speed is born from familiarity and effortless rhythm. When fingers glide with light touches, words appear instantly on screen. Maintain your composure and type with confidence.",
      targetWpm: 40,
      minAccuracy: 95,
      durationSeconds: 60
    }
  },

  // LESSON 13: Final Skills Test (Full keyboard assessment)
  {
    id: "lesson-13",
    number: 13,
    eyebrow: "Lesson 13",
    title: "Final Skills Test",
    description: "The comprehensive graduation assessment evaluating your speed, accuracy, endurance, and full-keyboard mastery.",
    targetKeys: ["all"],
    fingerFocus: "Complete autonomous touch typing mastery across all 10 fingers",
    learningTips: [
      {
        title: "You are ready for graduation!",
        text: "You have trained all 10 fingers across the home row, top row, bottom row, numbers, capitals, and symbols. Trust your preparation.",
        icon: "🎓"
      },
      {
        title: "Take a deep breath and settle in",
        text: "Check your posture: straight back, relaxed shoulders, floating wrists, fingers lightly resting on the F and J tactile bumps.",
        icon: "🧘"
      },
      {
        title: "Consistency over rushing",
        text: "Start at a comfortable, steady pace. Avoid sprinting on the first sentence. A steady rhythm produces your highest final WPM score.",
        icon: "🏆"
      },
      {
        title: "Lifelong superpower unlocked",
        text: "Touch typing is a skill you will use every single day for the rest of your life. Congratulations on reaching the final test!",
        icon: "🚀"
      }
    ],
    newKeys: [
      { key: "mastery", finger: "All 10 Fingers", hand: "both", tip: "Full keyboard graduation.", row: "home" }
    ],
    warmups: [
      "The quick brown fox jumps over the lazy dog in 2026!",
      "Mastery is not an accident; it is the result of dedicated practice.",
      "All 10 fingers are active, accurate, agile, and aligned.",
      "Ready, set, type! Celebrate your wonderful achievement."
    ],
    wordDrill: [
      "graduation", "achievement", "mastery", "excellence", "triumph",
      "distinction", "perseverance", "celebration", "accomplished", "flawless",
      "superpower", "empowered", "unstoppable", "certified", "champion"
    ],
    sentenceDrill: [
      "Congratulations on completing the entire Beginner Touch Typing Course!",
      "You now possess the foundational superpower of touch typing at high speed.",
      "All 26 letters, 10 numbers, and essential symbols are in your fingers' muscle memory.",
      "Clear communication and effortless typing will benefit every project you pursue.",
      "Continue practicing regularly to maintain your rhythm, speed, and precision."
    ],
    paragraphDrill: [
      "Welcome to the final graduation skills assessment. Over the course of 13 lessons, you have transformed your relationship with the keyboard. What once required searching and pecking with two fingers is now an instinctive, fluid extension of your mind. Sit tall, breathe deeply, and demonstrate your mastery with pride.",
      "Touch typing saves hundreds of hours every year, reduces physical fatigue, and empowers you to express complex ideas at the speed of thought. Celebrate this wonderful milestone as you complete your final test!"
    ],
    interactivePrompts: [
      "Congratulations on reaching the final graduation test of TypingMagic!",
      "You have mastered all 10 fingers across letters, numbers, and symbols.",
      "Type with pride, calm confidence, and steady rhythm to graduate today!"
    ],
    miniGame: {
      id: "game-13",
      title: "Grand Master Finale",
      description: "The ultimate typing arcade showdown featuring all keys, words, numbers, and symbols!",
      words: ["graduation", "achievement", "mastery", "excellence", "triumph", "distinction", "perseverance", "superpower", "certified", "champion"],
      speed: 1.7,
      durationSeconds: 60,
      bonusMultiplier: 2.0
    },
    skillsTest: {
      title: "Official Beginner Course Graduation Exam",
      prompt: "Touch typing is one of the most empowering skills in the modern world. By training all ten fingers across every keyboard row, you have unlocked effortless speed and precision. Ideas now flow directly from your mind to the screen without hesitation. Congratulations on reaching this graduation milestone, and keep typing with confidence every day!",
      targetWpm: 40,
      minAccuracy: 95,
      durationSeconds: 90
    }
  }
];

export const getLessonByNumber = (num: number): Lesson | undefined => {
  return lessonsData.find((l) => l.number === num);
};
