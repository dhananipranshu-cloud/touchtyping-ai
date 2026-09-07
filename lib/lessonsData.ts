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

  // LESSON 2: + E I
  {
    id: "lesson-2",
    number: 2,
    eyebrow: "Lesson 02",
    title: "Adding E & I",
    description: "Integrate E and I for vowel combinations across the keyboard.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i"],
    fingerFocus: "Left Middle (E), Right Middle (I)",
    learningTips: [
      {
        title: "Smooth upward reach",
        text: "Reach your left fingers diagonally up-left from their home keys. Never lift your whole hand off the keyboard.",
        icon: "🚀"
      },
      {
        title: "The common vowels: E and I",
        text: "'E' is the most common letter in English. Practice reaching from 'D' to 'E' smoothly. 'I' is reached from 'K'.",
        icon: "⚡"
      },
      {
        title: "Keep your right hand anchored",
        text: "While your left hand works on the top row, keep your right hand comfortably resting on J K L ;.",
        icon: "⚓"
      },
      {
        title: "Alternate hands for smooth flow",
        text: "Notice how words alternate naturally between left and right hands. Relax your shoulders and breathe evenly.",
        icon: "🌊"
      }
    ],
    newKeys: [
      { key: "e", finger: "Left Middle", hand: "left", tip: "Reach up-left from D. Very frequent key!", row: "top" },
      { key: "i", finger: "Right Middle", hand: "right", tip: "Reach directly upward from K.", row: "top" }
    ],
    warmups: [
      "de ed fr rf st ts we ew",
      "add sea she see set fed red",
      "ice ride side died lied tied",
      "idea idle isle file pile mile"
    ],
    wordDrill: [
      "add", "all", "ask", "dad", "sad", "sea", "she", "see", "set", "red",
      "bed", "hen", "men", "sell", "tell", "well", "fell", "bell", "deck", "desk",
      "rest", "best", "ice", "ride", "side", "died", "idea", "idle", "file", "pile",
      "mile", "like", "life", "live", "give", "have", "fine", "mine", "line", "kite",
      "bit", "fit", "hit", "sit", "dip", "tip", "dill", "fill", "hill", "kill",
      "skill", "still", "drill", "dies", "lies", "rise", "wise", "dice", "nice", "bike",
      "hike", "hide", "slide", "pride", "guide", "smile", "while", "quite", "write", "white",
      "deck", "desk", "rest", "best", "sell", "tell", "bell", "fell", "well", "yell"
    ],
    sentenceDrill: [
      "dad asks she sells red dresses",
      "she fell and her head felt dead",
      "the deer feeds on the green dell",
      "he seals the deal with a handshake",
      "she sells sea shells on the dell",
      "she wipes the dice beside the well",
      "the sad king fills the mill with rice",
      "dad asks if jill will still ride",
      "the life inside the house is fine",
      "she writes while he slides the bike"
    ],
    paragraphDrill: [
      "she sells sea shells on the dell as dad asks her to add the fee. the deer feeds on the green field near the well. he seals the deal and tells her well done as the bell fell.",
      "red trees seed the green field near the dell. she sees the deer and feeds it well. the man had a dead tree near the well and she sells the seeds for a fee."
    ],
    interactivePrompts: [
      "add sea she see set fed red bed den hen men",
      "ice ride side died lied tied idea idle file pile",
      "like life live give have fine mine line kite"
    ],
    miniGame: {
      id: "game-2",
      title: "Vowel Explorer",
      description: "Type words with E and I as they fall from above!",
      words: ["add", "sea", "she", "see", "set", "fed", "red", "bed", "den", "hen", "men", "sell", "tell", "well", "fell", "bell", "deck", "desk", "rest", "best"],
      speed: 1.1,
      durationSeconds: 45,
      bonusMultiplier: 1.1
    },
    skillsTest: {
      title: "E I Speed Check",
      prompt: "she sells ice slides by the side. jill rides a wide sled on the hill. dad asks if she will live idle. the bright smile hides a sad side.",
      targetWpm: 18,
      minAccuracy: 91,
      durationSeconds: 60
    }
  },

  // LESSON 3: + R O
  {
    id: "lesson-3",
    number: 3,
    eyebrow: "Lesson 03",
    title: "Adding R & O",
    description: "Combine R and O for richer word building and vocabulary.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i", "r", "o"],
    fingerFocus: "Left Index (R), Right Ring (O)",
    learningTips: [
      {
        title: "Index finger covers R",
        text: "Your left index finger on 'F' handles 'R' (directly above). Always snap back to F.",
        icon: "☝️"
      },
      {
        title: "Ring finger reaches O",
        text: "Right ring reaches from 'L' to 'O'. Practice these smooth reaches.",
        icon: "🌟"
      },
      {
        title: "Alternate hands for smooth flow",
        text: "Notice how words alternate naturally between left and right hands. Relax your shoulders and breathe evenly.",
        icon: "🌊"
      },
      {
        title: "Posture check",
        text: "Sit tall with shoulders relaxed. Feet flat on the floor. Keep elbows at a comfortable 90-degree angle.",
        icon: "🧘"
      }
    ],
    newKeys: [
      { key: "r", finger: "Left Index", hand: "left", tip: "Reach directly upward from F.", row: "top" },
      { key: "o", finger: "Right Ring", hand: "right", tip: "Reach directly upward from L.", row: "top" }
    ],
    warmups: [
      "door floor more store shore score core for rod odd",
      "dog log fog jog rode code mode node role pole hole",
      "real read deal lead head dead raid grain brain rain",
      "soil toil oil foil boil coil drip trip grip ripe"
    ],
    wordDrill: [
      "door", "floor", "more", "store", "shore", "score", "core", "for", "rod", "odd",
      "dog", "log", "fog", "jog", "rode", "code", "mode", "node", "role", "pole",
      "hole", "sole", "doe", "foe", "toe", "rose", "pose", "dose", "real", "read",
      "deal", "lead", "head", "dead", "raid", "grain", "brain", "rain", "train", "soil",
      "toil", "oil", "foil", "boil", "coil", "drip", "trip", "grip", "ripe", "price",
      "fire", "hire", "wire", "dire", "sire", "tire", "mire", "stir", "sir", "cried",
      "dried", "tried", "pride", "ride", "side", "hide", "slide", "glide", "stride", "prize"
    ],
    sentenceDrill: [
      "dad stores more rods by the door",
      "she rode her dog across the floor",
      "the frog jumped over the log",
      "jill rose and wrote a code on the door",
      "more frogs live by the shore",
      "he scored core points on the road",
      "she sold her rose for a real coin",
      "jill wrote a story on red soil",
      "he drills for oil near the shore",
      "the red rose grows beside the road"
    ],
    paragraphDrill: [
      "dad stores more rods by the door as she rode her dog across the floor. the frog jumped over the log and jill rose to write a code on the door. more frogs live by the shore.",
      "he scored core points on the road while she sold her rose for a real coin. dod stores odd logs on the floor as jill rode the horse across the road."
    ],
    interactivePrompts: [
      "door floor more store shore score core for rod odd",
      "dog log fog jog rode code mode node role pole hole",
      "real read deal lead head dead raid grain brain rain"
    ],
    miniGame: {
      id: "game-3",
      title: "R O Revolution",
      description: "Revolutionize your typing with R and O!",
      words: ["door", "floor", "more", "store", "shore", "score", "core", "for", "rod", "odd", "dog", "log", "fog", "jog", "rode", "code", "mode", "rose", "role", "pole"],
      speed: 1.2,
      durationSeconds: 45,
      bonusMultiplier: 1.15
    },
    skillsTest: {
      title: "R O Fluency Assessment",
      prompt: "she stores rice and oil by the door. jill rides a horse across the store floor. he drills for oil and finds more core. the story rises from the red soil.",
      targetWpm: 20,
      minAccuracy: 92,
      durationSeconds: 60
    }
  },

  // LESSON 4: + W U T Y
  {
    id: "lesson-4",
    number: 4,
    eyebrow: "Lesson 04",
    title: "Adding W T U Y",
    description: "Expand to the top row with W, T, U, and Y for hundreds of new words.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y"],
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
      { key: "w", finger: "Left Ring", hand: "left", tip: "Reach up-left from S.", row: "top" },
      { key: "t", finger: "Left Index", hand: "left", tip: "Reach up and right from F.", row: "top" },
      { key: "u", finger: "Right Index", hand: "right", tip: "Reach directly upward from J.", row: "top" },
      { key: "y", finger: "Right Index", hand: "right", tip: "Reach up and left from J.", row: "top" }
    ],
    warmups: [
      "wet red art tea sea war rate safe fast tree",
      "west water start trade after sweat truth youth",
      "dry try why shy sky fly cry fry wry sly",
      "wade wide ride tide yell tell well dust rust just"
    ],
    wordDrill: [
      "wet", "red", "art", "tea", "sea", "war", "rate", "safe", "fast", "tree",
      "west", "water", "start", "trade", "after", "wafer", "sweat", "tread", "truth", "youth",
      "dry", "try", "why", "shy", "sky", "fly", "by", "my", "cry", "fry",
      "wry", "dry", "try", "why", "shy", "sky", "fly", "cry", "fry", "sly",
      "wade", "wade", "wide", "ride", "died", "tide", "type", "yell", "tell", "well",
      "duty", "jury", "rust", "dust", "trust", "just", "must", "wust", "tusk", "yusk",
      "wore", "tore", "core", "more", "shore", "store", "four", "pour", "sour", "your",
      "write", "white", "quite", "quite", "out", "but", "put", "cut", "hut", "nut"
    ],
    sentenceDrill: [
      "dad writes on white water paper",
      "she tries to type fast and dry",
      "jill wore a wet shirt after rain",
      "the youth starts trading art quickly",
      "he wades through water after rain",
      "we type fast and trust our dust",
      "the dry tree fell on the wet road",
      "she wore white shoes and typed well",
      "jill wrote your story on paper",
      "we start duty after the rust storm"
    ],
    paragraphDrill: [
      "dad writes on white water paper as she tries to type fast and dry. jill wore a wet shirt after rain as the youth starts trading art quickly. he wades through water after rain.",
      "we type fast and trust our dust. the dry tree fell on the wet road. she wore white shoes and typed well. jill wrote your story on paper as we start duty after the rust storm."
    ],
    interactivePrompts: [
      "wet red art tea sea war rate safe fast tree",
      "west water start trade after sweat truth youth",
      "dry try why shy sky fly cry fry wry sly"
    ],
    miniGame: {
      id: "game-4",
      title: "Top Row Takeoff",
      description: "Take off with W, T, U, and Y keys!",
      words: ["wet", "red", "art", "tea", "sea", "war", "rate", "fast", "tree", "west", "water", "start", "trade", "dry", "try", "sky", "fly", "type", "yell", "well"],
      speed: 1.25,
      durationSeconds: 50,
      bonusMultiplier: 1.2
    },
    skillsTest: {
      title: "W T U Y Mastery Challenge",
      prompt: "she writes truth on white water paper. we trust the dusty tower after dusk. jill types quite fast while standing. the youth tries trade after wet storm.",
      targetWpm: 22,
      minAccuracy: 92,
      durationSeconds: 60
    }
  },

  // LESSON 5: + Q P
  {
    id: "lesson-5",
    number: 5,
    eyebrow: "Lesson 05",
    title: "Adding Q & P",
    description: "Complete the top row with Q and P for full upper-keyboard coverage.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p"],
    fingerFocus: "Left Pinky (Q), Right Pinky (P)",
    learningTips: [
      {
        title: "Pinky reaches to Q and P",
        text: "Left pinky reaches from 'A' up to 'Q'. Right pinky reaches from ';' up to 'P'. Keep the rest of your hand steady.",
        icon: "🖐️"
      },
      {
        title: "Alternate hands for smooth flow",
        text: "Notice how words alternate naturally between left and right hands. Relax your shoulders and breathe evenly.",
        icon: "🌊"
      },
      {
        title: "Posture check",
        text: "Sit tall with shoulders relaxed. Feet flat on the floor. Keep elbows at a comfortable 90-degree angle.",
        icon: "🧘"
      },
      {
        title: "The rhythm of returning home",
        text: "After pressing any key, immediately return your finger back to its designated home-row anchor position.",
        icon: "🎯"
      }
    ],
    newKeys: [
      { key: "q", finger: "Left Pinky", hand: "left", tip: "Reach up-left from A.", row: "top" },
      { key: "p", finger: "Right Pinky", hand: "right", tip: "Reach directly upward from semicolon.", row: "top" }
    ],
    warmups: [
      "quick quit queen quest quote quiet paper people pay play",
      "pool poor pull push part past port pick pig pipe pile",
      "pine pink pace page pair paint pale palm type typist quip",
      "quake qualm queen quest quick quiet quirk quit quite quote"
    ],
    wordDrill: [
      "quick", "quit", "queen", "quest", "quote", "quiet", "paper", "people", "pay", "play",
      "pool", "poor", "pull", "push", "part", "past", "port", "park", "pick", "pig",
      "pipe", "pile", "pine", "pink", "pace", "page", "pair", "paint", "pale", "palm",
      "type", "typist", "quip", "quake", "qualm", "queen", "quest", "quick", "quiet", "quirk",
      "quit", "quite", "quote", "quest", "peep", "peer", "peek", "peel", "peck", "pest",
      "port", "pour", "pull", "push", "pure", "purr", "purr", "purr", "purr", "purr"
    ],
    sentenceDrill: [
      "the quick queen quotes a quiet paper",
      "people pay to play in the pool",
      "jill picks pink paper for her quest",
      "we pull the pure port water quickly",
      "quick people type quite fast today",
      "the queen peeks past the port wall",
      "she picks paint for her quiet page",
      "we push pure paper through the port",
      "quick pigs play past the pool wall",
      "the queen peels paper at her desk"
    ],
    paragraphDrill: [
      "the quick queen quotes a quiet paper as people pay to play in the pool. jill picks pink paper for her quest while we pull the pure port water quickly.",
      "quick people type quite fast today. the queen peeks past the port wall. she picks paint for her quiet page as we push pure paper through the port."
    ],
    interactivePrompts: [
      "quick quit queen quest quote quiet paper people pay play",
      "pool poor pull push part past port pick pig pipe pile",
      "pine pink pace page pair paint pale palm type typist quip"
    ],
    miniGame: {
      id: "game-5",
      title: "Q P Power",
      description: "Unlock the power of Q and P!",
      words: ["quick", "quit", "queen", "quest", "quote", "quiet", "paper", "people", "pay", "play", "pool", "poor", "pull", "push", "part", "pick", "pig", "pipe", "pile", "pink"],
      speed: 1.3,
      durationSeconds: 50,
      bonusMultiplier: 1.25
    },
    skillsTest: {
      title: "Q P Mastery Challenge",
      prompt: "quick people press pure paper fast. the queen proves quality purpose today. we pull quick paper through the port. she peeks at the paper pile quickly.",
      targetWpm: 24,
      minAccuracy: 92,
      durationSeconds: 60
    }
  },

  // LESSON 6: + G H
  {
    id: "lesson-6",
    number: 6,
    eyebrow: "Lesson 06",
    title: "Adding G & H",
    description: "Fill the home row center with G and H for seamless transitions.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p"],
    fingerFocus: "Left Index (G), Right Index (H)",
    learningTips: [
      {
        title: "Index reaches G and H",
        text: "Left index reaches right from 'F' to 'G'. Right index reaches left from 'J' to 'H'. Always snap back to home.",
        icon: "☝️"
      },
      {
        title: "Alternate hands for smooth flow",
        text: "Notice how words alternate naturally between left and right hands. Relax your shoulders and breathe evenly.",
        icon: "🌊"
      },
      {
        title: "Posture check",
        text: "Sit tall with shoulders relaxed. Feet flat on the floor. Keep elbows at a comfortable 90-degree angle.",
        icon: "🧘"
      },
      {
        title: "The rhythm of returning home",
        text: "After pressing any key, immediately return your finger back to its designated home-row anchor position.",
        icon: "🎯"
      }
    ],
    newKeys: [
      { key: "g", finger: "Left Index", hand: "left", tip: "Reach inward to the right from F.", row: "home" },
      { key: "h", finger: "Right Index", hand: "right", tip: "Reach inward to the left from J.", row: "home" }
    ],
    warmups: [
      "had has have hash hag gag gap gas gash glad glass",
      "head heat hear held help her here hero hide high",
      "hill him his hit hog hope hot how huge hug gag",
      "gate gave gaze get gift give glare glee glide glow"
    ],
    wordDrill: [
      "had", "has", "have", "hash", "hag", "gag", "gap", "gas", "gash", "glad",
      "glass", "head", "heat", "hear", "held", "help", "her", "here", "hero", "hide",
      "high", "hill", "him", "his", "hit", "hog", "hope", "hot", "how", "huge",
      "hug", "gag", "gap", "gas", "gasp", "gate", "gave", "gaze", "get", "gift",
      "give", "glare", "glee", "glide", "glow", "glue", "hair", "hall", "halt", "hand",
      "hang", "hare", "harm", "harp", "hash", "hat", "heap", "heat", "heed", "heel"
    ],
    sentenceDrill: [
      "had she helped get the glad glass",
      "jill hogs the gate and laughs",
      "he hags and gags at the gate",
      "get the glass and have some hash",
      "she had a glad gasp at the gate",
      "hag and gag on the glass hill",
      "have some hash at the glad hall",
      "he held the glass and had hope",
      "gasp at the glad head of hair",
      "get help and have a glad hug"
    ],
    paragraphDrill: [
      "had she helped get the glad glass from the gate. jill hogs the gate and laughs as he hags and gags at the gate. get the glass and have some hash.",
      "she had a glad gasp at the gate. hag and gag on the glass hill. have some hash at the glad hall as he held the glass and had hope."
    ],
    interactivePrompts: [
      "had has have hash hag gag gap gas gash glad glass",
      "head heat hear held help her here hero hide high",
      "hill him his hit hog hope hot how huge hug gag"
    ],
    miniGame: {
      id: "game-6",
      title: "G H Gateway",
      description: "Open the gateway to G and H mastery!",
      words: ["had", "has", "have", "hash", "gag", "gap", "gas", "gash", "glad", "glass", "head", "heat", "hear", "held", "help", "her", "here", "hero", "hide", "high"],
      speed: 1.3,
      durationSeconds: 50,
      bonusMultiplier: 1.3
    },
    skillsTest: {
      title: "G H Speed Challenge",
      prompt: "quick people had a glad gasp at gate as she held the glass and helped get gift. glide and glee at the glass hall quickly while we help and hug at the gate hero.",
      targetWpm: 25,
      minAccuracy: 93,
      durationSeconds: 60
    }
  },

  // LESSON 7: + Z /
  {
    id: "lesson-7",
    number: 7,
    eyebrow: "Lesson 07",
    title: "Adding Z & /",
    description: "Begin the bottom row with Z and slash for expanded typing.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/"],
    fingerFocus: "Left Pinky (Z), Right Pinky (/)",
    learningTips: [
      {
        title: "Pinky curl to Z",
        text: "'Z' requires curling your left pinky down from 'A'. Take your time with this less-frequent key.",
        icon: "🐢"
      },
      {
        title: "Right pinky reaches Slash",
        text: "Curl right pinky down from semicolon (;) to Slash (/).",
        icon: "🪄"
      },
      {
        title: "Posture check",
        text: "Sit tall with shoulders relaxed. Feet flat on the floor. Keep elbows at a comfortable 90-degree angle.",
        icon: "🧘"
      },
      {
        title: "The rhythm of returning home",
        text: "After pressing any key, immediately return your finger back to its designated home-row anchor position.",
        icon: "🎯"
      }
    ],
    newKeys: [
      { key: "z", finger: "Left Pinky", hand: "left", tip: "Curl down-left from A.", row: "bottom" },
      { key: "/", finger: "Right Pinky", hand: "right", tip: "Curl down from semicolon for slash.", row: "bottom" }
    ],
    warmups: [
      "zest zany zone zero zip zoo zeal zinc zebra zapper fizz",
      "fuzz buzz jazz quiz haze daze gaze maze size prize",
      "rise wise zero zest zone zip zoo zeal zinc zebra zapper",
      "fizz fuzz buzz jazz quiz haze daze gaze maze size prize"
    ],
    wordDrill: [
      "zest", "zany", "zone", "zero", "zip", "zoo", "zeal", "zinc", "zebra", "zapper",
      "fizz", "fuzz", "buzz", "jazz", "quiz", "fizz", "fuzz", "buzz", "jazz", "quiz",
      "zip", "zap", "zoo", "zen", "zest", "zero", "zinc", "zone", "zany", "zeal",
      "haze", "daze", "gaze", "maze", "laze", "baze", "faze", "raze", "taze", "waze",
      "size", "prize", "rise", "wise", "wise", "size", "prize", "rise", "wise", "size",
      "zest", "zone", "zero", "zip", "zoo", "zeal", "zinc", "zebra", "zapper", "zest"
    ],
    sentenceDrill: [
      "the zebra zips past the zone",
      "jazz fizzles at the zoo gate",
      "quiz the zany zapper at zero",
      "haze and daze at the maze gate",
      "size the prize at the zone pool",
      "buzz and fizz at the jazz hall",
      "zip past the zoo with zeal",
      "the zebra had zero zeal at zoo",
      "quiz the zapper at the gate",
      "fizz and buzz at the jazz gate"
    ],
    paragraphDrill: [
      "the zebra zips past the zone gate as jazz fizzles at the zoo. quiz the zany zapper at zero as haze and daze fill the maze gate.",
      "size the prize at the zone pool. buzz and fizz at the jazz hall. zip past the zoo with zeal as the zebra had zero zeal at the zoo."
    ],
    interactivePrompts: [
      "zest zany zone zero zip zoo zeal zinc zebra zapper fizz",
      "fuzz buzz jazz quiz haze daze gaze maze size prize",
      "rise wise zero zest zone zip zoo zeal zinc zebra zapper"
    ],
    miniGame: {
      id: "game-7",
      title: "Z Slash Zone",
      description: "Enter the zone with Z and / keys!",
      words: ["zest", "zany", "zone", "zero", "zip", "zoo", "zeal", "zinc", "zebra", "fizz", "fuzz", "buzz", "jazz", "quiz", "haze", "daze", "gaze", "maze", "size", "prize"],
      speed: 1.35,
      durationSeconds: 50,
      bonusMultiplier: 1.35
    },
    skillsTest: {
      title: "Z Slash Speed",
      prompt: "quick zebra zips past maze gate fast as quiz and fizz fill jazz hall zone. size the prize at zero zone quickly while jazz fizzles as zebra zips past zoo.",
      targetWpm: 28,
      minAccuracy: 93,
      durationSeconds: 60
    }
  },

  // LESSON 8: + X .
  {
    id: "lesson-8",
    number: 8,
    eyebrow: "Lesson 08",
    title: "Adding X & .",
    description: "Add X and period for more bottom-row words and punctuation.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", "."],
    fingerFocus: "Left Ring (X), Right Ring (.)",
    learningTips: [
      {
        title: "Middle finger to X",
        text: "From 'S', curl ring finger to 'X'. Keep movements small and crisp.",
        icon: "🎯"
      },
      {
        title: "Ring finger to Period",
        text: "Curl right ring from 'L' to Period (.). These are essential for proper sentences.",
        icon: "✍️"
      },
      {
        title: "Posture check",
        text: "Sit tall with shoulders relaxed. Feet flat on the floor. Keep elbows at a comfortable 90-degree angle.",
        icon: "🧘"
      },
      {
        title: "The rhythm of returning home",
        text: "After pressing any key, immediately return your finger back to its designated home-row anchor position.",
        icon: "🎯"
      }
    ],
    newKeys: [
      { key: "x", finger: "Left Ring", hand: "left", tip: "Curl down-left from S.", row: "bottom" },
      { key: ".", finger: "Right Ring", hand: "right", tip: "Curl down from L for period.", row: "bottom" }
    ],
    warmups: [
      "box fox mix six tax wax max fix pix nix",
      "next text exam axle oxide pixel box fox mix six",
      "tax wax max fix pix nix next text exam axle",
      "oxide pixel box fox mix six tax wax max fix"
    ],
    wordDrill: [
      "box", "fox", "mix", "six", "tax", "wax", "max", "fix", "pix", "nix",
      "next", "text", "exam", "axle", "oxide", "pixel", "fox", "box", "mix", "six",
      "tax", "wax", "max", "fix", "pix", "nix", "next", "text", "exam", "axle",
      "oxide", "pixel", "box", "fox", "mix", "six", "tax", "wax", "max", "fix",
      "next", "text", "exam", "axle", "oxide", "pixel", "box", "fox", "mix", "six",
      "tax", "wax", "max", "fix", "next", "text", "exam", "axle", "oxide", "pixel"
    ],
    sentenceDrill: [
      "the fox mixes next to the box",
      "six people fix the max tax",
      "we examine the oxide pixel box",
      "next the fox mixes wax and oil",
      "fix the box and mix the six",
      "we max the text and next the fix",
      "examine the pixel box on the desk",
      "next we fix the oxide and wax",
      "six foxes mix next to the box",
      "the tax exam has six max parts"
    ],
    paragraphDrill: [
      "the fox mixes next to the box as six people fix the max tax. we examine the oxide pixel box while next the fox mixes wax and oil.",
      "fix the box and mix the six. we max the text and next the fix. examine the pixel box on the desk as next we fix the oxide and wax."
    ],
    interactivePrompts: [
      "box fox mix six tax wax max fix pix nix",
      "next text exam axle oxide pixel box fox mix six",
      "tax wax max fix pix nix next text exam axle"
    ],
    miniGame: {
      id: "game-8",
      title: "X Period Explorer",
      description: "Explore X and period keys in action!",
      words: ["box", "fox", "mix", "six", "tax", "wax", "max", "fix", "next", "text", "exam", "axle", "oxide", "pixel", "box", "fox", "mix", "six", "tax", "wax"],
      speed: 1.4,
      durationSeconds: 50,
      bonusMultiplier: 1.4
    },
    skillsTest: {
      title: "X Period Speed",
      prompt: "quick fox mixes wax next to box fast as six people fix oxide pixel text. we examine the text on desk box fast while next fox mixes wax and oil quickly.",
      targetWpm: 30,
      minAccuracy: 94,
      durationSeconds: 60
    }
  },

  // LESSON 9: + C ,
  {
    id: "lesson-9",
    number: 9,
    eyebrow: "Lesson 09",
    title: "Adding C & ,",
    description: "Complete the left bottom row with C and comma.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", ".", "c", ","],
    fingerFocus: "Left Middle (C), Right Middle (,)",
    learningTips: [
      {
        title: "Middle finger to C",
        text: "From 'D', curl middle finger to 'C'. Keep movements small and crisp.",
        icon: "🎯"
      },
      {
        title: "Middle finger to Comma",
        text: "Curl right middle from 'K' to Comma (,). These are essential for proper sentences.",
        icon: "✍️"
      },
      {
        title: "Posture check",
        text: "Sit tall with shoulders relaxed. Feet flat on the floor. Keep elbows at a comfortable 90-degree angle.",
        icon: "🧘"
      },
      {
        title: "The rhythm of returning home",
        text: "After pressing any key, immediately return your finger back to its designated home-row anchor position.",
        icon: "🎯"
      }
    ],
    newKeys: [
      { key: "c", finger: "Left Middle", hand: "left", tip: "Curl down-left from D.", row: "bottom" },
      { key: ",", finger: "Right Middle", hand: "right", tip: "Curl down from K for comma.", row: "bottom" }
    ],
    warmups: [
      "cat car cab cap cot cut cup cur cub can",
      "ace ice once pace rice slice price nice mice dice",
      "cat car cab cap cot cut cup cur cub can",
      "ace ice once pace rice slice price nice mice dice"
    ],
    wordDrill: [
      "cat", "car", "cab", "cap", "cot", "cut", "cup", "cur", "cub", "can",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice",
      "cat", "car", "cab", "cap", "cot", "cut", "cup", "cur", "cub", "can"
    ],
    sentenceDrill: [
      "the cat can catch mice on the ice",
      "slice the rice and cut the car",
      "ace the price and pay once",
      "nice mice cut rice on ice",
      "can the cat cut rice once",
      "cut the cap and cup on ice",
      "slice the price and pay the cat",
      "nice mice chase the car once",
      "ace the price and cut the cap",
      "the cat and mice cut rice"
    ],
    paragraphDrill: [
      "the cat can catch mice on the ice as slice the rice and cut the car. ace the price and pay once while nice mice cut rice on ice.",
      "can the cat cut rice once. cut the cap and cup on ice. slice the price and pay the cat as nice mice chase the car once."
    ],
    interactivePrompts: [
      "cat car cab cap cot cut cup cur cub can",
      "ace ice once pace rice slice price nice mice dice",
      "cat car cab cap cot cut cup cur cub can"
    ],
    miniGame: {
      id: "game-9",
      title: "C Comma Catch",
      description: "Catch C and comma in every word!",
      words: ["cat", "car", "cab", "cap", "cot", "cut", "cup", "cur", "cub", "can", "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice"],
      speed: 1.4,
      durationSeconds: 50,
      bonusMultiplier: 1.45
    },
    skillsTest: {
      title: "C Comma Speed",
      prompt: "quick cat catches mice on ice fast as slice rice and cut car once. ace price and pay once nice fast while nice mice chase cat on ice fast.",
      targetWpm: 32,
      minAccuracy: 94,
      durationSeconds: 60
    }
  },

  // LESSON 10: + V M
  {
    id: "lesson-10",
    number: 10,
    eyebrow: "Lesson 10",
    title: "Adding V & M",
    description: "Near-complete coverage with V and M for maximum vocabulary.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", ".", "c", ",", "v", "m"],
    fingerFocus: "Left Index (V), Right Index (M)",
    learningTips: [
      {
        title: "Index reaches V and M",
        text: "Left index reaches down from 'F' to 'V'. Right index reaches down from 'J' to 'M'. Always snap back to home.",
        icon: "☝️"
      },
      {
        title: "Alternate hands for smooth flow",
        text: "Notice how words alternate naturally between left and right hands. Relax your shoulders and breathe evenly.",
        icon: "🌊"
      },
      {
        title: "Posture check",
        text: "Sit tall with shoulders relaxed. Feet flat on the floor. Keep elbows at a comfortable 90-degree angle.",
        icon: "🧘"
      },
      {
        title: "The rhythm of returning home",
        text: "After pressing any key, immediately return your finger back to its designated home-row anchor position.",
        icon: "🎯"
      }
    ],
    newKeys: [
      { key: "v", finger: "Left Index", hand: "left", tip: "Curl directly down from F.", row: "bottom" },
      { key: "m", finger: "Right Index", hand: "right", tip: "Curl directly down from J.", row: "bottom" }
    ],
    warmups: [
      "van vat vim vow view vine vote very vast vex map man mat mix miss mice",
      "van vat vim vow view vine vote very vast vex map man mat mix miss mice",
      "van vat vim vow view vine vote very vast vex map man mat mix miss mice",
      "van vat vim vow view vine vote very vast vex map man mat mix miss mice"
    ],
    wordDrill: [
      "van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex",
      "map", "man", "mat", "mix", "miss", "mice", "move", "make", "more", "much",
      "van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex",
      "map", "man", "mat", "mix", "miss", "mice", "move", "make", "more", "much",
      "van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex",
      "map", "man", "mat", "mix", "miss", "mice", "move", "make", "more", "much"
    ],
    sentenceDrill: [
      "the van moves very fast past map",
      "vim and vow make the man move",
      "view the vine and vote for van",
      "mice mix with the van on the map",
      "very vast map moves past the van",
      "the man views the vine and votes",
      "vim makes the map very vast",
      "van and man move very fast",
      "mice mix with the vine on map",
      "vote for the van and view map"
    ],
    paragraphDrill: [
      "the van moves very fast past map as vim and vow make the man move. view the vine and vote for van while mice mix with the van on the map.",
      "very vast map moves past the van. the man views the vine and votes. vim makes the map very vast as van and man move very fast."
    ],
    interactivePrompts: [
      "van vat vim vow view vine vote very vast vex",
      "map man mat mix miss mice move make more much",
      "van vat vim vow view vine vote very vast vex"
    ],
    miniGame: {
      id: "game-10",
      title: "VM Velocity",
      description: "Build velocity with V and M keys!",
      words: ["van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex", "map", "man", "mat", "mix", "miss", "mice", "move", "make", "more", "much"],
      speed: 1.45,
      durationSeconds: 50,
      bonusMultiplier: 1.5
    },
    skillsTest: {
      title: "VM Speed Master",
      prompt: "quick van moves very much past map as vim and vow make man move fast. view the vine and vote for van while mice mix with van on the map.",
      targetWpm: 32,
      minAccuracy: 94,
      durationSeconds: 60
    }
  },

  // LESSON 11: + B N
  {
    id: "lesson-11",
    number: 11,
    eyebrow: "Lesson 11",
    title: "Adding B & N",
    description: "The final two keys! Complete the full alphabet with B and N.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", ".", "c", ",", "v", "m", "b", "n"],
    fingerFocus: "Left Index (B), Right Index (N)",
    learningTips: [
      {
        title: "Index reaches B and N",
        text: "Left index reaches down and right from 'F' to 'B'. Right index reaches down and left from 'J' to 'N'. Always snap back to home.",
        icon: "☝️"
      },
      {
        title: "Alternate hands for smooth flow",
        text: "Notice how words alternate naturally between left and right hands. Relax your shoulders and breathe evenly.",
        icon: "🌊"
      },
      {
        title: "Posture check",
        text: "Sit tall with shoulders relaxed. Feet flat on the floor. Keep elbows at a comfortable 90-degree angle.",
        icon: "🧘"
      },
      {
        title: "The rhythm of returning home",
        text: "After pressing any key, immediately return your finger back to its designated home-row anchor position.",
        icon: "🎯"
      }
    ],
    newKeys: [
      { key: "b", finger: "Left Index", hand: "left", tip: "Reach down and right from F.", row: "bottom" },
      { key: "n", finger: "Right Index", hand: "right", tip: "Reach down and left from J.", row: "bottom" }
    ],
    warmups: [
      "ban bat bin bit bus but buy bed bet big nap net nip nod nor now nun nut nag nab",
      "ban bat bin bit bus but buy bed bet big nap net nip nod nor now nun nut nag nab",
      "ban bat bin bit bus but buy bed bet big nap net nip nod nor now nun nut nag nab",
      "ban bat bin bit bus but buy bed bet big nap net nip nod nor now nun nut nag nab"
    ],
    wordDrill: [
      "ban", "bat", "bin", "bit", "bus", "but", "buy", "bed", "bet", "big",
      "nap", "net", "nip", "nod", "nor", "now", "nun", "nut", "nag", "nab",
      "ban", "bat", "bin", "bit", "bus", "but", "buy", "bed", "bet", "big",
      "nap", "net", "nip", "nod", "nor", "now", "nun", "nut", "nag", "nab",
      "ban", "bat", "bin", "bit", "bus", "but", "buy", "bed", "bet", "big",
      "nap", "net", "nip", "nod", "nor", "now", "nun", "nut", "nag", "nab"
    ],
    sentenceDrill: [
      "the man can ban the big bat",
      "nap on the bed and bet on bin",
      "big nab nabbed the bus nut",
      "ban the nut and buy the bus",
      "nod and nap on the big bed",
      "the nab nabbed a big bus net",
      "bet on the bin and buy now",
      "big nab nabbed the bus nut",
      "ban the big bat and nap now",
      "the man nabbed the nut on bed"
    ],
    paragraphDrill: [
      "the man can ban the big bat as nap on the bed and bet on bin. big nab nabbed the bus nut while ban the nut and buy the bus.",
      "nod and nap on the big bed. the nab nabbed a big bus net. bet on the bin and buy now as big nab nabbed the bus nut."
    ],
    interactivePrompts: [
      "ban bat bin bit bus but buy bed bet big",
      "nap net nip nod nor now nun nut nag nab",
      "ban bat bin bit bus but buy bed bet big"
    ],
    miniGame: {
      id: "game-11",
      title: "B N Bonanza",
      description: "Celebrate the final keys B and N!",
      words: ["ban", "bat", "bin", "bit", "bus", "but", "buy", "bed", "bet", "big", "nap", "net", "nip", "nod", "nor", "now", "nun", "nut", "nag", "nab"],
      speed: 1.5,
      durationSeconds: 60,
      bonusMultiplier: 1.55
    },
    skillsTest: {
      title: "Final Speed Challenge",
      prompt: "the quick brown fox ban bat fast as nap on bed and bet on bin fast. big nab nabbed bus nut very fast while ban nut and buy bus very fast.",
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
