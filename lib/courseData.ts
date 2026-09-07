import type { CoursePhase, CourseChapter } from "./types";

export const COURSE_TITLE = "Typing Mastery Course";
export const COURSE_DESCRIPTION = "Progress through 11 phases of cumulative key training. Each phase introduces new keys and integrates all previously learned keys in fresh combinations.";

// ── PHASE 1: Home Row (A S D F J K L ;) ─────────────────────────────────────
const phase1Chapters = [
  {
    id: "p1-ch1",
    phaseNumber: 1,
    chapterNumber: 1,
    title: "Left Home Row",
    description: "Master the left hand anchor keys: A, S, D, F.",
    targetKeys: ["a", "s", "d", "f"],
    wordDrill: [
      "add", "ads", "all", "as", "ask", "fad", "sad", "dad", "lad", "had",
      "far", "fad", "fall", "dash", "flash", "half", "land", "last", "fast", "sand",
      "salt", "flag", "flask", "glad", "gland", "grand", "lass", "lasso", "lass", "dash",
      "adds", "dads", "lads", "fads", "hads", "alls", "asks", "falls", "dashes", "flashes",
      "shall", "shall", "lash", "flash", "clash", "slam", "slap", "flap", "clam", "glad",
      "glad", "dash", "flash", "lash", "slash", "clash", "crash", "trash", "stash", "lash",
      "sad", "dad", "fad", "had", "lad", "add", "all", "ask", "fall", "dash",
      "flag", "flat", "flask", "flash", "glad", "grand", "half", "land", "last", "fast",
      "sand", "salt", "lass", "lash", "clash", "slam", "slap", "clam", "shall", "flash"
    ],
    sentenceDrill: [
      "dad asks all lads to add salt",
      "a sad lad falls on the sand",
      "flash the flag as the lass falls",
      "all lads add dashes to the flask",
      "dad shall ask the glad lass",
      "the glad lass had a flask of salt",
      "flash and dash as the lass falls",
      "add all the sad dad flags",
      "a lad had a glad dash on sand",
      "the flask falls as dad asks all"
    ],
    paragraphDrill: [
      "dad asks all lads to add salt to the flask. a sad lad falls on the sand as flash and dash fill the hall. the glad lass had a flask and all the lads shall ask dad for more salt to add to the grand flask.",
      "all the sad lads had a glad flash on the sand. dad shall add salt and flash the flag as the lass falls. flash dash clash and slash as the grand lads add all the salt to the flask."
    ],
    miniGameWords: ["add", "sad", "dad", "fad", "had", "lad", "all", "ask", "fall", "dash", "flash", "flag", "flat", "flask", "glad", "half", "land", "last", "fast", "sand"],
    miniGameTitle: "Home Row Dash",
    miniGameDescription: "Type the falling left-home-row words before they hit the ground!"
  },
  {
    id: "p1-ch2",
    phaseNumber: 1,
    chapterNumber: 2,
    title: "Right Home Row",
    description: "Master the right hand anchor keys: J, K, L, ;.",
    targetKeys: ["j", "k", "l", ";"],
    wordDrill: [
      "ask", "all", "ill", "ski", "skill", "kill", "like", "laid", "jail", "jazz",
      "jars", "jars", "jalk", "jill", "lill", "kiss", "kiss", "jkl;", "kl;:", "ljsk",
      "jask", "kals", "lask", "jall", "kall", "lall", "jill", "kilk", "lill", "jskl",
      "ask", "ill", "ski", "jail", "jazz", "kill", "skill", "like", "laid", "jars",
      "all", "ask", "jill", "jalk", "kalk", "lalk", "jask", "kask", "lask", "jill",
      "jkl;", "klj;", "ljk;", "kjl;", "jlk;", "lkj;", "jkl;", "klj;", "ljk;", "kjl;",
      "jill", "kill", "skill", "fill", "till", "will", "bill", "pill", "sill", "hill",
      "jars", "kars", "lars", "jask", "kask", "lask", "jill", "kill", "skill", "fill"
    ],
    sentenceDrill: [
      "jill asks all lads to kill time",
      "a skillful lad jails the jazz cat",
      "jill and klls fill the jars with salt",
      "all jills ask lads to ski well",
      "the lad skills a jazz jar on the sill",
      "jill kills time as lads fill jars",
      "a skilled lad asks jill to ski",
      "kill all the jazz jars on the sill",
      "jill and the lad fill all jars",
      "the jazz skill fills all the jars"
    ],
    paragraphDrill: [
      "jill asks all lads to kill time on the ski hill. a skillful lad jails the jazz cat and fills all the jars with salt. jill shall ask the lad to skill a jazz jar on the sill.",
      "all the lads fill jars as jill asks them to ski. the jazz skill kills time as the lad fills jars on the sill. jill and the lad shall skill all the jazz jars."
    ],
    miniGameWords: ["ask", "all", "ill", "ski", "skill", "kill", "jail", "jazz", "fill", "till", "will", "bill", "pill", "sill", "hill", "jars", "jill", "like", "laid", "lill"],
    miniGameTitle: "Right Row Rally",
    miniGameDescription: "Type right-home-row words to keep the rally going!"
  },
  {
    id: "p1-ch3",
    phaseNumber: 1,
    chapterNumber: 3,
    title: "Full Home Row",
    description: "Combine both hands on the home row for fluid typing.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";"],
    wordDrill: [
      "dad", "sad", "lad", "fall", "ask", "all", "jill", "flask", "lass", "salad",
      "salsa", "alas", "adds", "flak", "dads", "lads", "falls", "flasks", "asks", "half",
      "flash", "dash", "clash", "slash", "crash", "trash", "stash", "slam", "slap", "clam",
      "glad", "grand", "gland", "sand", "salt", "land", "last", "fast", "flat", "flag",
      "jail", "jazz", "jars", "jill", "kill", "skill", "fill", "till", "will", "bill",
      "pill", "sill", "hill", "ski", "jask", "kask", "lask", "jall", "kall", "lall",
      "jill", "kill", "skill", "fill", "add", "sad", "dad", "fad", "had", "lad",
      "all", "ask", "fall", "dash", "flash", "flag", "flat", "flask", "glad", "half",
      "land", "last", "fast", "sand", "salt", "lass", "lash", "clash", "slam", "slap"
    ],
    sentenceDrill: [
      "dad asks jill to add salt to the flask",
      "all lads shall flash the glad flag",
      "a sad lad falls as jill asks dad",
      "jill and dad fill all the jars with salsa",
      "flash dash and clash on the sand",
      "the glad lass had a flask of salt",
      "all lads add dashes to the grand flask",
      "jill skills the jazz jar on the sill",
      "dad and jill fill jars with salad",
      "the flask falls as all lads ask dad"
    ],
    paragraphDrill: [
      "dad asks jill to add salt to the flask on the sand. all lads shall flash the glad flag as a sad lad falls. jill and dad fill all the jars with salsa and salad from the grand gland.",
      "flash dash clash and slash as the lass fills jars. jill skills the jazz jar on the sill as dad asks all lads to add salt. the glad flask falls and all shall ask for more."
    ],
    miniGameWords: ["dad", "sad", "lad", "jill", "kill", "skill", "fill", "fall", "ask", "all", "dash", "flash", "flag", "flask", "glad", "half", "land", "sand", "salt", "lass"],
    miniGameTitle: "Home Row Fusion",
    miniGameDescription: "Combine both hands on the home row in this fast-paced challenge!"
  },
  {
    id: "p1-ch4",
    phaseNumber: 1,
    chapterNumber: 4,
    title: "Home Row Speed",
    description: "Build speed and accuracy across the full home row.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";"],
    wordDrill: [
      "dad", "sad", "lad", "all", "ask", "fall", "jill", "kill", "skill", "fill",
      "dash", "flash", "flag", "flat", "flask", "glad", "grand", "half", "land", "last",
      "fast", "sand", "salt", "lass", "lash", "clash", "slam", "slap", "clam", "jail",
      "jazz", "jars", "till", "will", "bill", "pill", "sill", "hill", "ski", "alas",
      "adds", "dads", "lads", "fads", "hads", "falls", "flasks", "dashes", "flashes", "shall",
      "add", "sad", "dad", "fad", "had", "lad", "all", "ask", "fall", "dash",
      "flash", "flag", "flat", "flask", "glad", "half", "land", "last", "fast", "sand",
      "salt", "lass", "lash", "clash", "slam", "slap", "clam", "jail", "jazz", "jars",
      "jill", "kill", "skill", "fill", "till", "will", "bill", "pill", "sill", "hill"
    ],
    sentenceDrill: [
      "flash dash clash as all lads fill jars",
      "dad asks jill and lass to add salt",
      "the glad grand flask falls on sand",
      "jill skills jazz jars on the sill",
      "all lads shall add dashes to flask",
      "a sad lad had a glad flash",
      "kill all the jazz jars on the sill",
      "dad and jill fill all jars with salsa",
      "flash the glad flag on the sand hill",
      "jill asks dad to add salt to flask"
    ],
    paragraphDrill: [
      "flash dash clash and slash as all lads fill jars with salsa. dad asks jill and the glad lass to add salt to the grand flask on the sand. jill skills jazz jars on the sill as the lass falls.",
      "all lads shall add dashes to the flask and flash the glad flag. a sad lad had a glad flash on the sand hill. jill and dad fill all jars as the grand flask falls."
    ],
    miniGameWords: ["dad", "sad", "lad", "all", "ask", "fall", "jill", "kill", "skill", "fill", "dash", "flash", "flag", "flask", "glad", "half", "land", "sand", "salt", "jazz"],
    miniGameTitle: "Home Row Sprint",
    miniGameDescription: "Type home row words at maximum speed!"
  }
];

// ── PHASE 2: + E I ──────────────────────────────────────────────────────────
const phase2Chapters = [
  {
    id: "p2-ch1",
    phaseNumber: 2,
    chapterNumber: 1,
    title: "Left Side + E",
    description: "Integrate E with left home row keys.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e"],
    wordDrill: [
      "add", "ad", "as", "ask", "dad", "fad", "had", "sad", "lad", "sea",
      "she", "see", "set", "fed", "red", "led", "bed", "den", "hen", "men",
      "ten", "then", "when", "sell", "tell", "well", "fell", "bell", "dell", "hell",
      "deck", "desk", "rest", "best", "test", "west", "nest", "jest", "fest", "dressed",
      "deer", "beer", "deer", "seer", "free", "tree", "see", "bee", "fee", "glee",
      "feed", "need", "seed", "weed", "deed", "peed", "reed", "speed", "breed", "creed",
      "deaf", "leaf", "heal", "meal", "real", "seal", "deal", "feel", "keel", "peel",
      "dead", "head", "lead", "read", "said", "dread", "spread", "thread", "bread", "tread",
      "dell", "fell", "hell", "jell", "sell", "tell", "well", "yell", "bell", "cell"
    ],
    sentenceDrill: [
      "dad asks she sells red dresses",
      "she fell and her head felt dead",
      "the deer feeds on the green dell",
      "he seals the deal with a handshake",
      "she sells sea shells on the dell",
      "fed and dead are spelled the same",
      "the bell fell as he told her well",
      "red trees seed the green field",
      "she sees the deer at the well",
      "tell the man to add the fee"
    ],
    paragraphDrill: [
      "she sells sea shells on the dell as dad asks her to add the fee. the deer feeds on the green field near the well. he seals the deal and tells her well done as the bell fell.",
      "red trees seed the green field near the dell. she sees the deer and feeds it well. the man had a dead tree near the well and she sells the seeds for a fee."
    ],
    miniGameWords: ["add", "sea", "she", "see", "set", "fed", "red", "bed", "den", "hen", "men", "sell", "tell", "well", "fell", "bell", "deck", "desk", "rest", "best"],
    miniGameTitle: "E-Key Explorer",
    miniGameDescription: "Discover new words by adding E to your home row skills!"
  },
  {
    id: "p2-ch2",
    phaseNumber: 2,
    chapterNumber: 2,
    title: "Left + Right + E I",
    description: "Combine E and I with both hands for richer vocabulary.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i"],
    wordDrill: [
      "add", "all", "ask", "dad", "sad", "lad", "sea", "she", "see", "set",
      "red", "bed", "hen", "men", "sell", "tell", "well", "fell", "bell", "deck",
      "desk", "rest", "best", "ice", "ice", "ride", "side", "died", "lied", "tied",
      "idea", "idle", "isle", "file", "pile", "mile", "tile", "while", "smile", "style",
      "like", "life", "live", "give", "have", "save", "wave", "dive", "five", "hive",
      "hide", "side", "ride", "wide", "glide", "slide", "stride", "pride", "bride", "guide",
      "fine", "mine", "line", "wine", "dine", "vine", "shine", "spine", "twine", "twine",
      "kite", "site", "bite", "mite", "mite", "quite", "white", "write", "slight", "height",
      "skill", "still", "fill", "hill", "will", "bill", "pill", "sill", "jill", "kill"
    ],
    sentenceDrill: [
      "she sells ice slides by the side",
      "died and tied are spelled the same",
      "jill rides a wide sled on the hill",
      "dad asks if she will live idle",
      "the bright smile hides a sad side",
      "she gave five files to the man",
      "he ties his life to the desk",
      "jill fills the tile well with wine",
      "the kite slides while she writes",
      "all ids are idle in the file"
    ],
    paragraphDrill: [
      "she sells ice slides by the side of the hill. jill rides a wide sled while dad asks if she will live idle. the bright smile hides a sad side as she gave five files to the man.",
      "he ties his life to the desk and writes well. jill fills the tile with wine as the kite slides while she writes. all ids are idle in the file as the smile hides a dark side."
    ],
    miniGameWords: ["ice", "ride", "side", "died", "lied", "tied", "idea", "idle", "file", "pile", "mile", "like", "life", "live", "give", "have", "fine", "mine", "line", "kite"],
    miniGameTitle: "Dual Key Challenge",
    miniGameDescription: "Master the combination of E and I with home row keys!"
  },
  {
    id: "p2-ch3",
    phaseNumber: 2,
    chapterNumber: 3,
    title: "E I Integration",
    description: "Deep integration of E and I in real words and sentences.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i"],
    wordDrill: [
      "dad", "sad", "lad", "sea", "she", "see", "set", "red", "bed", "ice",
      "ride", "side", "died", "idea", "idle", "file", "pile", "mile", "like", "life",
      "live", "give", "have", "fine", "mine", "line", "kite", "site", "bit", "fit",
      "hit", "kit", "lit", "pit", "sit", "wit", "dip", "hip", "lip", "nip",
      "rip", "sip", "tip", "zip", "dill", "fill", "gill", "hill", "ill", "kill",
      "mill", "pill", "sill", "till", "will", "bill", "jill", "skill", "still", "drill",
      "dies", "lies", "pies", "ties", "vies", "size", "rise", "wise", "wise", "prize",
      "dice", "lice", "mice", "nice", "rice", "vice", "wipe", "dike", "like", "hike",
      "bike", "kike", "mike", "pike", "rike", "sike", "tike", "dike", "like", "hike"
    ],
    sentenceDrill: [
      "dad rides a bike beside the sea",
      "she sells ice beside the mill",
      "jill dies if she spills the wine",
      "the lad fills the file with ideas",
      "he rides his bike while she hides",
      "a nice smile hides real fear",
      "she wipes the dice beside the well",
      "the sad king fills the mill with rice",
      "dad asks if jill will still ride",
      "the life inside the house is fine"
    ],
    paragraphDrill: [
      "dad rides a bike beside the sea while she sells ice beside the mill. jill dies if she spills the wine and the lad fills the file with ideas. a nice smile hides real fear.",
      "he rides his bike while she hides inside. she wipes the dice beside the well as the sad king fills the mill with rice. dad asks if jill will still ride her bike."
    ],
    miniGameWords: ["ride", "side", "die", "tie", "lie", "pie", "dice", "rice", "nice", "mice", "bike", "hike", "kite", "like", "file", "mile", "pile", "smile", "hide", "slide"],
    miniGameTitle: "Word Fusion",
    miniGameDescription: "Fuse E and I into hundreds of real word combinations!"
  },
  {
    id: "p2-ch4",
    phaseNumber: 2,
    chapterNumber: 4,
    title: "Speed Building with E I",
    description: "Build speed with E and I integrated across all drills.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i"],
    wordDrill: [
      "add", "all", "ask", "dad", "sad", "sea", "she", "set", "red", "ice",
      "ride", "side", "idea", "idle", "file", "like", "life", "fine", "mine", "kite",
      "bit", "fit", "hit", "sit", "dip", "tip", "dill", "fill", "hill", "kill",
      "skill", "still", "drill", "dies", "lies", "rise", "wise", "dice", "nice", "bike",
      "hike", "hide", "slide", "pride", "guide", "smile", "while", "quite", "write", "white",
      "deck", "desk", "rest", "best", "sell", "tell", "bell", "fell", "well", "yell",
      "bed", "hen", "men", "ten", "den", "fed", "led", "red", "said", "dead",
      "head", "lead", "read", "seal", "deal", "feel", "heal", "meal", "real", "peel",
      "seed", "need", "weed", "deed", "speed", "breed", "free", "tree", "bee", "glee"
    ],
    sentenceDrill: [
      "she sells nice ideas beside the sea",
      "dad rides his bike while she files",
      "the bright smile hides a real prize",
      "jill fills the deck with red seeds",
      "he tells well and deals in rice",
      "the skill hides inside the deal",
      "she dies if the well spills ice",
      "dad gives five files to the mill",
      "the sad man rides beside the hill",
      "she writes while he slides the bike"
    ],
    paragraphDrill: [
      "she sells nice ideas beside the sea while dad rides his bike. the bright smile hides a real prize as jill fills the deck with red seeds. he tells well and deals in rice.",
      "the skill hides inside the deal as she dies if the well spills ice. dad gives five files to the mill while the sad man rides beside the hill."
    ],
    miniGameWords: ["add", "all", "ask", "sea", "she", "ice", "ride", "side", "idea", "file", "like", "life", "fine", "kite", "skill", "still", "dice", "nice", "bike", "hide"],
    miniGameTitle: "E I Speed Trial",
    miniGameDescription: "Push your speed with E and I in every word!"
  }
];

// ── PHASE 3: + R O ──────────────────────────────────────────────────────────
const phase3Chapters = [
  {
    id: "p3-ch1",
    phaseNumber: 3,
    chapterNumber: 1,
    title: "Adding R and O",
    description: "Introduce R and O with previous keys for new combinations.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i", "r", "o"],
    wordDrill: [
      "add", "all", "ask", "dad", "sad", "sea", "she", "ice", "ride", "side",
      "door", "floor", "more", "store", "shore", "score", "core", "for", "nor", "or",
      "rod", "odd", "dog", "log", "fog", "jog", "bog", "cog", "hog", "frog",
      "rode", "code", "mode", "node", "ode", "tode", "wrote", "dose", "rose", "pose",
      "role", "pole", "hole", "sole", "doe", "foe", "hoe", "Joe", "roe", "toe",
      "dore", "fore", "gore", "lore", "more", "core", "bore", "sore", "tor", "tore",
      "rode", "bode", "code", "dose", "hose", "jose", "nose", "pose", "rose", "lose",
      "real", "read", "deal", "lead", "head", "dead", "said", "raid", "grain", "brain",
      "rain", "train", "drain", "grain", "brain", "plain", "strain", "chain", "main", "vain"
    ],
    sentenceDrill: [
      "dad stores more rods by the door",
      "she rode her dog across the floor",
      "the frog jumped over the log",
      "jill rose and wrote a code on the door",
      "more frogs live by the shore",
      "he scored core points on the road",
      "she sold her rose for a real coin",
      "dod stores odd logs on the floor",
      "jill rode the horse across the road",
      "more frogs rode past the store"
    ],
    paragraphDrill: [
      "dad stores more rods by the door as she rode her dog across the floor. the frog jumped over the log and jill rose to write a code on the door. more frogs live by the shore.",
      "he scored core points on the road while she sold her rose for a real coin. dod stores odd logs on the floor as jill rode the horse across the road."
    ],
    miniGameWords: ["door", "floor", "more", "store", "shore", "score", "core", "for", "rod", "odd", "dog", "log", "fog", "jog", "rode", "code", "mode", "rose", "role", "pole"],
    miniGameTitle: "R O Revolution",
    miniGameDescription: "Revolutionize your typing with R and O!"
  },
  {
    id: "p3-ch2",
    phaseNumber: 3,
    chapterNumber: 2,
    title: "R O Word Building",
    description: "Build complex words using R and O with all prior keys.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i", "r", "o"],
    wordDrill: [
      "door", "floor", "more", "store", "shore", "score", "core", "for", "nor", "or",
      "rod", "odd", "dog", "log", "fog", "jog", "rode", "code", "mode", "node",
      "role", "pole", "hole", "sole", "doe", "foe", "toe", "rose", "pose", "dose",
      "real", "read", "deal", "lead", "head", "dead", "said", "raid", "grain", "brain",
      "rain", "train", "drain", "plain", "strain", "chain", "main", "vain", "soil", "toil",
      "foil", "roil", "boil", "coil", "foil", "oil", "roil", "soil", "toil", "spoil",
      "drip", "trip", "strip", "grip", "ripe", "dripe", "price", "dice", "rice", "nice",
      "fire", "hire", "wire", "dire", "sire", "tire", "mire", "pire", "lire", "quire",
      "store", "shore", "snore", "more", "core", "bore", "sore", "lore", "fore", "gore"
    ],
    sentenceDrill: [
      "she stores oil by the door on the floor",
      "the horse trod and rode across the road",
      "jill drips oil on the red rice",
      "he stores grain inside the core store",
      "more frogs croak by the shore at night",
      "she rides a horse while he drives",
      "the core role stores more oil",
      "jill wrote a story on red soil",
      "he drills for oil near the shore",
      "the red rose grows beside the road"
    ],
    paragraphDrill: [
      "she stores oil by the door on the floor as the horse trod and rode across the road. jill drips oil on the red rice while he stores grain inside the core store.",
      "more frogs croak by the shore at night. she rides a horse while he drives. the core role stores more oil as jill wrote a story on red soil near the shore."
    ],
    miniGameWords: ["store", "shore", "more", "door", "floor", "core", "score", "oil", "soil", "toil", "foil", "boil", "coil", "rice", "nice", "price", "fire", "hire", "wire", "horse"],
    miniGameTitle: "Word Forge",
    miniGameDescription: "Forge new words by combining R and O with everything you know!"
  },
  {
    id: "p3-ch3",
    phaseNumber: 3,
    chapterNumber: 3,
    title: "R O Sentence Flow",
    description: "Smooth sentence practice with R and O integrated.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i", "r", "o"],
    wordDrill: [
      "door", "floor", "more", "store", "shore", "score", "core", "for", "rod", "odd",
      "dog", "log", "rode", "code", "mode", "role", "pole", "hole", "rose", "pose",
      "real", "read", "deal", "lead", "head", "raid", "grain", "brain", "rain", "train",
      "soil", "toil", "oil", "foil", "boil", "coil", "spoil", "drip", "trip", "grip",
      "ripe", "price", "fire", "hire", "wire", "dire", "sire", "tire", "mire", "quire",
      "stir", "sir", "fir", "drip", "strip", "trip", "grip", "ripe", "dripe", "cried",
      "dried", "tried", "fried", "pride", "ride", "side", "hide", "slide", "glide", "stride",
      "prize", "rise", "wise", "size", "surprise", "realize", "organize", "recognize", "exercise", "serialize"
    ],
    sentenceDrill: [
      "she stores rice and oil by the door",
      "jill rides a horse across the store floor",
      "he drills for oil and finds more core",
      "the story rises from the red soil",
      "she fries rice and drips oil on bread",
      "jill rode more horses near the shore",
      "he stores grain and drips oil on rice",
      "the red rose grows near the road door",
      "she realizes more oil is near the store",
      "he exercises more and stores rice"
    ],
    paragraphDrill: [
      "she stores rice and oil by the door as jill rides a horse across the store floor. he drills for oil and finds more core while the story rises from the red soil.",
      "she fries rice and drips oil on bread. jill rode more horses near the shore. he stores grain and drips oil on rice as the red rose grows near the road door."
    ],
    miniGameWords: ["store", "shore", "door", "floor", "rice", "oil", "soil", "fire", "horse", "rode", "drip", "trip", "grip", "ripe", "price", "grain", "brain", "train", "drain", "rain"],
    miniGameTitle: "Flow Master",
    miniGameDescription: "Achieve smooth typing flow with R and O sentences!"
  },
  {
    id: "p3-ch4",
    phaseNumber: 3,
    chapterNumber: 4,
    title: "R O Speed Challenge",
    description: "Push speed limits with R and O across all drills.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i", "r", "o"],
    wordDrill: [
      "door", "floor", "more", "store", "shore", "score", "core", "for", "rod", "dog",
      "log", "rode", "code", "mode", "role", "pole", "hole", "rose", "real", "read",
      "deal", "lead", "head", "raid", "grain", "brain", "rain", "train", "soil", "oil",
      "foil", "boil", "coil", "drip", "trip", "grip", "ripe", "price", "fire", "hire",
      "wire", "tire", "stir", "sir", "cried", "dried", "tried", "pride", "ride", "side",
      "hide", "slide", "glide", "stride", "prize", "rise", "wise", "size", "realize", "organize",
      "recognize", "exercise", "door", "floor", "more", "store", "shore", "score", "core", "for",
      "rod", "dog", "log", "rode", "code", "mode", "role", "pole", "hole", "rose"
    ],
    sentenceDrill: [
      "she stores more rice and oil by the door",
      "jill rides fast horses across the floor",
      "he realizes more oil is near the shore",
      "the story rises and she exercises more",
      "jill fried rice and drips oil on bread",
      "he drills and scores core points fast",
      "the red rose grows near the road store",
      "she organizes grain and rice by door",
      "more frogs croak on the shore at night",
      "he stores rice while she rides fast"
    ],
    paragraphDrill: [
      "she stores more rice and oil by the door as jill rides fast horses across the floor. he realizes more oil is near the shore while the story rises and she exercises more.",
      "jill fried rice and drips oil on bread. he drills and scores core points fast. the red rose grows near the road store as she organizes grain and rice by the door."
    ],
    miniGameWords: ["door", "floor", "more", "store", "shore", "score", "core", "ride", "side", "hide", "slide", "fire", "hire", "wire", "rice", "price", "grain", "brain", "rain", "train"],
    miniGameTitle: "R O Blitz",
    miniGameDescription: "Blitz through R and O words at top speed!"
  }
];

// ── PHASE 4: + W U T Y ─────────────────────────────────────────────────────
const phase4Chapters = [
  {
    id: "p4-ch1",
    phaseNumber: 4,
    chapterNumber: 1,
    title: "Top Row Left + Right",
    description: "Add W, T (left) and U, Y (right) to your arsenal.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y"],
    wordDrill: [
      "wet", "red", "art", "tea", "sea", "war", "rate", "safe", "fast", "tree",
      "west", "water", "start", "trade", "after", "wafer", "sweat", "tread", "truth", "youth",
      "dry", "try", "why", "shy", "sky", "fly", "by", "my", "cry", "fry",
      "wry", "dry", "try", "why", "shy", "sky", "fly", "cry", "fry", "sly",
      "wade", "wade", "wide", "ride", "died", "tide", "type", "yell", "tell", "well",
      "duty", "jury", "rust", "dust", "trust", "just", "must", "wust", "tusk", "yusk",
      "wore", "tore", "core", "more", "shore", "store", "four", "pour", "sour", "your",
      "write", "white", "quite", "quite", "out", "but", "put", "cut", "hut", "nut",
      "rust", "dust", "trust", "just", "must", "wust", "tusk", "yusk", "bust", "gust"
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
    miniGameWords: ["wet", "red", "art", "tea", "sea", "war", "rate", "fast", "tree", "west", "water", "start", "trade", "dry", "try", "sky", "fly", "type", "yell", "well"],
    miniGameTitle: "Top Row Takeoff",
    miniGameDescription: "Take off with W, T, U, and Y keys!"
  },
  {
    id: "p4-ch2",
    phaseNumber: 4,
    chapterNumber: 2,
    title: "W T U Y Words",
    description: "Build rich vocabulary with all four new keys.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y"],
    wordDrill: [
      "wet", "red", "art", "tea", "sea", "war", "rate", "safe", "fast", "tree",
      "west", "water", "start", "trade", "after", "sweat", "truth", "youth", "dry", "try",
      "sky", "fly", "cry", "fry", "type", "yell", "tell", "well", "duty", "jury",
      "rust", "dust", "trust", "just", "must", "wore", "tore", "core", "more", "shore",
      "store", "four", "your", "write", "white", "quite", "out", "but", "put", "cut",
      "nut", "rust", "dust", "trust", "just", "must", "bust", "gust", "tust", "wust",
      "awry", "wry", "dry", "try", "why", "shy", "sky", "fly", "cry", "fry",
      "tower", "power", "towel", "weary", "sturdy", "dusty", "rusty", "usty", "yusty", "trusty"
    ],
    sentenceDrill: [
      "jill types quite fast on white paper",
      "we trust the sturdy dusty tower",
      "she writes your duty on white paper",
      "the youth tries after the wet storm",
      "jill wore a dusty rusty old shirt",
      "we start trade after the wet frost",
      "dry trees sway on the dusty shore",
      "she types truth about your art",
      "the sky try after rust on wet road",
      "jill wades out after the wet start"
    ],
    paragraphDrill: [
      "jill types quite fast on white paper as we trust the sturdy dusty tower. she writes your duty on white paper while the youth tries after the wet storm.",
      "jill wore a dusty rusty old shirt. we start trade after the wet frost. dry trees sway on the dusty shore as she types truth about your art."
    ],
    miniGameWords: ["wet", "red", "art", "tea", "fast", "tree", "west", "water", "start", "trade", "dry", "try", "sky", "fly", "type", "duty", "jury", "trust", "tower", "power"],
    miniGameTitle: "Quad Key Quest",
    miniGameDescription: "Quest through words using W, T, U, and Y!"
  },
  {
    id: "p4-ch3",
    phaseNumber: 4,
    chapterNumber: 3,
    title: "Full Integration",
    description: "Integrate W, T, U, Y with all previously learned keys.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y"],
    wordDrill: [
      "wet", "red", "art", "tea", "sea", "fast", "tree", "west", "water", "start",
      "trade", "dry", "try", "sky", "fly", "type", "duty", "jury", "trust", "tower",
      "power", "write", "white", "quite", "wore", "tore", "store", "shore", "more", "core",
      "wade", "wide", "ride", "tide", "yell", "tell", "well", "dust", "rust", "just",
      "must", "out", "but", "put", "cut", "nut", "truth", "youth", "sweat", "after",
      "dusty", "rusty", "sturdy", "weary", "towel", "tower", "outer", "utter", "udder", "under",
      "utter", "udder", "under", "order", "water", "later", "taker", "waker", "yaker", "raker",
      "usual", "usage", "user", "usurp", "unity", "until", "upper", "upset", "urban", "usher"
    ],
    sentenceDrill: [
      "we trust the water from the tower",
      "jill writes white paper after dusk",
      "the sturdy youth wades through water",
      "she tries to type fast on white paper",
      "we start trade after the wet storm",
      "dry trees sway on the dusty shore",
      "jill wore a rusty dusty old shirt",
      "we type truth about your art today",
      "the sky tries after rust on wet road",
      "she wades out after the wet start"
    ],
    paragraphDrill: [
      "we trust the water from the tower as jill writes white paper after dusk. the sturdy youth wades through water while she tries to type fast on white paper.",
      "we start trade after the wet storm. dry trees sway on the dusty shore. jill wore a rusty dusty old shirt as we type truth about your art today."
    ],
    miniGameWords: ["wet", "red", "art", "tea", "fast", "tree", "water", "start", "trade", "dry", "try", "sky", "type", "duty", "trust", "tower", "power", "write", "white", "store"],
    miniGameTitle: "Mega Merge",
    miniGameDescription: "Merge all 16 keys into typing mastery!"
  },
  {
    id: "p4-ch4",
    phaseNumber: 4,
    chapterNumber: 4,
    title: "Speed with W T U Y",
    description: "Maximum speed drills with all four top-row additions.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y"],
    wordDrill: [
      "wet", "red", "art", "tea", "sea", "fast", "tree", "west", "water", "start",
      "trade", "dry", "try", "sky", "fly", "type", "duty", "jury", "trust", "tower",
      "power", "write", "white", "quite", "wore", "tore", "store", "shore", "more", "core",
      "wade", "wide", "ride", "tide", "yell", "tell", "well", "dust", "rust", "just",
      "must", "out", "but", "put", "cut", "nut", "truth", "youth", "sweat", "after",
      "dusty", "rusty", "sturdy", "weary", "towel", "outer", "utter", "under", "order", "water",
      "wet", "red", "art", "tea", "sea", "fast", "tree", "west", "water", "start",
      "trade", "dry", "try", "sky", "fly", "type", "duty", "jury", "trust", "tower"
    ],
    sentenceDrill: [
      "she writes truth on white water paper",
      "we trust the dusty tower after dusk",
      "jill types quite fast while standing",
      "the youth tries trade after wet storm",
      "dry trees sway as she writes well",
      "we start duty on the sturdy floor",
      "jill wore rusty shoes after rain",
      "she types your story on white paper",
      "the sky tries after rust on road",
      "we wade out after the wet start"
    ],
    paragraphDrill: [
      "she writes truth on white water paper as we trust the dusty tower after dusk. jill types quite fast while standing as the youth tries trade after wet storm.",
      "dry trees sway as she writes well. we start duty on the sturdy floor. jill wore rusty shoes after rain as she types your story on white paper."
    ],
    miniGameWords: ["wet", "red", "art", "tea", "fast", "tree", "water", "start", "trade", "dry", "try", "sky", "type", "duty", "trust", "tower", "write", "white", "store", "shore"],
    miniGameTitle: "Top Row Typhoon",
    miniGameDescription: "Unleash top-row speed with W, T, U, Y!"
  }
];

// ── PHASE 5: + Q P ──────────────────────────────────────────────────────────
const phase5Chapters = [
  {
    id: "p5-ch1",
    phaseNumber: 5,
    chapterNumber: 1,
    title: "Q and P Keys",
    description: "Add Q and P for complete top-row coverage.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p"],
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
    miniGameWords: ["quick", "quit", "queen", "quest", "quote", "quiet", "paper", "people", "pay", "play", "pool", "poor", "pull", "push", "part", "pick", "pig", "pipe", "pile", "pink"],
    miniGameTitle: "Q P Power",
    miniGameDescription: "Unlock the power of Q and P!"
  },
  {
    id: "p5-ch2",
    phaseNumber: 5,
    chapterNumber: 2,
    title: "Q P Combinations",
    description: "Master Q and P in combination with all prior keys.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p"],
    wordDrill: [
      "quick", "quit", "queen", "quest", "quote", "quiet", "paper", "people", "pay", "play",
      "pool", "poor", "pull", "push", "part", "past", "port", "pick", "pig", "pipe",
      "pile", "pine", "pink", "pace", "page", "pair", "paint", "pale", "palm", "type",
      "quip", "quake", "queen", "quest", "quick", "quiet", "quirk", "quit", "quite", "quote",
      "peep", "peer", "peek", "peel", "peck", "pest", "port", "pour", "pull", "push",
      "pure", "purr", "press", "price", "pride", "print", "proof", "prop", "prose", "prove",
      "quest", "question", "quality", "quarter", "queen", "quick", "quiet", "quit", "quite", "quote"
    ],
    sentenceDrill: [
      "the queen presses paper on the port",
      "quick people type pure prose today",
      "we play and push the poor pig",
      "she peels paper past the quiet wall",
      "the quest proves quality quite fast",
      "jill prints pink paper for the queen",
      "we pull pure proof through the port",
      "quick quests prove quality today",
      "the queen peeks at the paper pile",
      "people press pure paper at the port"
    ],
    paragraphDrill: [
      "the queen presses paper on the port as quick people type pure prose today. we play and push the poor pig while she peels paper past the quiet wall.",
      "the quest proves quality quite fast. jill prints pink paper for the queen. we pull pure proof through the port as quick quests prove quality today."
    ],
    miniGameWords: ["quick", "quit", "queen", "quest", "quote", "quiet", "paper", "people", "pay", "play", "pool", "pull", "push", "port", "pick", "print", "proof", "pure", "quest", "quality"],
    miniGameTitle: "QP Combo",
    miniGameDescription: "Combo Q and P with every key you know!"
  },
  {
    id: "p5-ch3",
    phaseNumber: 5,
    chapterNumber: 3,
    title: "Q P Sentence Mastery",
    description: "Complex sentences using Q, P and all prior keys.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p"],
    wordDrill: [
      "quick", "quit", "queen", "quest", "quote", "quiet", "paper", "people", "pay", "play",
      "pool", "poor", "pull", "push", "part", "past", "port", "pick", "pig", "pipe",
      "pile", "pine", "pink", "pace", "page", "pair", "paint", "pale", "palm", "type",
      "press", "price", "pride", "print", "proof", "prop", "prose", "prove", "quest", "quality",
      "quarter", "queen", "quick", "quiet", "quit", "quite", "quote", "peep", "peer", "peek",
      "peel", "peck", "pest", "port", "pour", "pull", "push", "pure", "purr", "purpose"
    ],
    sentenceDrill: [
      "the quiet queen proves her purpose well",
      "quick people press paper at the port",
      "she peeks past the quiet paper wall",
      "we pull pure paper through the port",
      "the quest proves quality quite quickly",
      "jill prints pink paper for the queen",
      "people play and push the poor pig",
      "quick quests prove quality purpose",
      "the queen peeks at the paper pile",
      "she peels paper past the port wall"
    ],
    paragraphDrill: [
      "the quiet queen proves her purpose well as quick people press paper at the port. she peeks past the quiet paper wall while we pull pure paper through the port.",
      "the quest proves quality quite quickly. jill prints pink paper for the queen. people play and push the poor pig as quick quests prove quality purpose."
    ],
    miniGameWords: ["quick", "quit", "queen", "quest", "quiet", "paper", "people", "play", "pull", "push", "port", "press", "price", "print", "proof", "pure", "purpose", "quality", "quite", "quote"],
    miniGameTitle: "Sentence Quest",
    miniGameDescription: "Quest through complex sentences with Q and P!"
  },
  {
    id: "p5-ch4",
    phaseNumber: 5,
    chapterNumber: 4,
    title: "Q P Speed Trial",
    description: "Push speed limits with Q and P integrated.",
    targetKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p"],
    wordDrill: [
      "quick", "quit", "queen", "quest", "quote", "quiet", "paper", "people", "pay", "play",
      "pool", "poor", "pull", "push", "part", "port", "pick", "pig", "pipe", "pile",
      "pine", "pink", "pace", "page", "pair", "paint", "pale", "type", "press", "price",
      "pride", "print", "proof", "prose", "prove", "quest", "quality", "quarter", "quick", "quiet",
      "quit", "quite", "quote", "peep", "peer", "peek", "peel", "peck", "pest", "port",
      "pour", "pull", "push", "pure", "purr", "purpose", "quick", "quit", "queen", "quest",
      "quote", "quiet", "paper", "people", "pay", "play", "pool", "poor", "pull", "push"
    ],
    sentenceDrill: [
      "quick people press pure paper fast",
      "the queen proves quality purpose today",
      "we pull quick paper through the port",
      "she peeks at the paper pile quickly",
      "the quest proves quality quite fast",
      "jill prints paper at quick pace",
      "people push pure paper through port",
      "quick proofs prove quality today",
      "the queen peels paper quite fast",
      "we play and pull paper at port"
    ],
    paragraphDrill: [
      "quick people press pure paper fast as the queen proves quality purpose today. we pull quick paper through the port while she peeks at the paper pile quickly.",
      "the quest proves quality quite fast. jill prints paper at quick pace. people push pure paper through port as quick proofs prove quality today."
    ],
    miniGameWords: ["quick", "quit", "queen", "quest", "quiet", "paper", "people", "play", "pull", "push", "port", "press", "price", "print", "proof", "pure", "purpose", "quality", "quite", "quote"],
    miniGameTitle: "QP Turbo",
    miniGameDescription: "Turbo-charge your Q and P speed!"
  }
];

// ── PHASE 6: + G H ──────────────────────────────────────────────────────────
const phase6Chapters = [
  {
    id: "p6-ch1",
    phaseNumber: 6,
    chapterNumber: 1,
    title: "G and H Keys",
    description: "Add G and H to complete the home row.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p"],
    wordDrill: [
      "had", "has", "have", "hash", "hag", "hag", "gag", "gap", "gas", "gash",
      "glad", "glass", "glad", "glad", "glad", "glad", "glad", "glad", "glad", "glad",
      "hag", "gag", "gap", "gas", "gash", "glad", "glass", "glad", "glad", "glad",
      "head", "heat", "hear", "held", "help", "her", "here", "hero", "hide", "high",
      "hill", "him", "his", "hit", "hog", "hope", "hot", "how", "huge", "hug",
      "gag", "gap", "gas", "gash", "gasp", "gate", "gave", "gaze", "get", "gift",
      "give", "glad", "glad", "glad", "glad", "glad", "glad", "glad", "glad", "glad",
      "glad", "glad", "glad", "glad", "glad", "glad", "glad", "glad", "glad", "glad"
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
    miniGameWords: ["had", "has", "have", "hash", "gag", "gap", "gas", "gash", "glad", "glass", "head", "heat", "hear", "held", "help", "her", "here", "hero", "hide", "high"],
    miniGameTitle: "G H Gateway",
    miniGameDescription: "Open the gateway to G and H mastery!"
  },
  {
    id: "p6-ch2",
    phaseNumber: 6,
    chapterNumber: 2,
    title: "G H Word Building",
    description: "Build complex words with G and H across the keyboard.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p"],
    wordDrill: [
      "had", "has", "have", "hash", "gag", "gap", "gas", "gash", "glad", "glass",
      "head", "heat", "hear", "held", "help", "her", "here", "hero", "hide", "high",
      "hill", "him", "his", "hit", "hog", "hope", "hot", "how", "huge", "hug",
      "gag", "gap", "gas", "gash", "gasp", "gate", "gave", "gaze", "get", "gift",
      "give", "glad", "glare", "glee", "glide", "glow", "glue", "glum", "glut", "gnat",
      "go", "god", "got", "gory", "gory", "gory", "gory", "gory", "gory", "gory",
      "hair", "hall", "halt", "hand", "hang", "hare", "harm", "harp", "hash", "hat",
      "heap", "heat", "heed", "heel", "held", "helm", "help", "herb", "herd", "here"
    ],
    sentenceDrill: [
      "she had a glad gasp at the gate",
      "he held the glass and had hope",
      "glide and glee at the glass hall",
      "jill helped get the glad gift",
      "hair and hash at the glad hall",
      "hug and help get the glass gate",
      "heap heat and help at the gate",
      "get the glad glass head piece",
      "gasp and glare at the gate hero",
      "hold and help get the glad gift"
    ],
    paragraphDrill: [
      "she had a glad gasp at the gate as he held the glass and had hope. glide and glee at the glass hall while jill helped get the glad gift.",
      "hair and hash at the glad hall. hug and help get the glass gate. heap heat and help at the gate as we get the glad glass head piece."
    ],
    miniGameWords: ["had", "has", "have", "hash", "gag", "gap", "gas", "glad", "glass", "head", "heat", "hear", "held", "help", "hero", "hide", "high", "hill", "hope", "huge"],
    miniGameTitle: "G H Galaxy",
    miniGameDescription: "Explore the galaxy of G and H words!"
  },
  {
    id: "p6-ch3",
    phaseNumber: 6,
    chapterNumber: 3,
    title: "G H Sentence Flow",
    description: "Smooth sentences integrating G, H and all prior keys.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p"],
    wordDrill: [
      "had", "has", "have", "hash", "gag", "gap", "gas", "gash", "glad", "glass",
      "head", "heat", "hear", "held", "help", "her", "here", "hero", "hide", "high",
      "hill", "him", "his", "hit", "hog", "hope", "hot", "how", "huge", "hug",
      "gate", "gave", "gaze", "get", "gift", "give", "glare", "glee", "glide", "glow",
      "glue", "hair", "hall", "halt", "hand", "hang", "hare", "harm", "harp", "hat",
      "heap", "heat", "heed", "heel", "held", "helm", "help", "herb", "herd", "here"
    ],
    sentenceDrill: [
      "she had a glad gasp at the gate",
      "he held the glass and had hope",
      "glide and glee at the glass hall",
      "jill helped get the glad gift",
      "hair and hash at the glad hall",
      "hug and help get the glass gate",
      "heap heat and help at the gate",
      "get the glad glass head piece",
      "gasp and glare at the gate hero",
      "hold and help get the glad gift"
    ],
    paragraphDrill: [
      "she had a glad gasp at the gate as he held the glass and had hope. glide and glee at the glass hall while jill helped get the glad gift.",
      "hair and hash at the glad hall. hug and help get the glass gate. heap heat and help at the gate as we get the glad glass head piece."
    ],
    miniGameWords: ["had", "has", "have", "hash", "gag", "gap", "gas", "glad", "glass", "head", "heat", "hear", "held", "help", "hero", "hide", "high", "hill", "hope", "huge"],
    miniGameTitle: "G H Flow",
    miniGameDescription: "Achieve smooth G and H sentence flow!"
  },
  {
    id: "p6-ch4",
    phaseNumber: 6,
    chapterNumber: 4,
    title: "G H Speed Challenge",
    description: "Push speed with G, H and all 20 keys.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p"],
    wordDrill: [
      "had", "has", "have", "hash", "gag", "gap", "gas", "gash", "glad", "glass",
      "head", "heat", "hear", "held", "help", "her", "here", "hero", "hide", "high",
      "hill", "him", "his", "hit", "hog", "hope", "hot", "how", "huge", "hug",
      "gate", "gave", "gaze", "get", "gift", "give", "glare", "glee", "glide", "glow",
      "glue", "hair", "hall", "halt", "hand", "hang", "hare", "harm", "harp", "hat",
      "heap", "heat", "heed", "heel", "held", "helm", "help", "herb", "herd", "here",
      "had", "has", "have", "hash", "gag", "gap", "gas", "gash", "glad", "glass",
      "head", "heat", "hear", "held", "help", "her", "here", "hero", "hide", "high"
    ],
    sentenceDrill: [
      "quick people had a glad gasp at gate",
      "she held the glass and helped get gift",
      "glide and glee at the glass hall quickly",
      "we help and hug at the gate hero",
      "hair and hash at the glad hall fast",
      "get the glass head piece at gate",
      "gasp and glare at the quick gate",
      "heap heat and help at gate fast",
      "jill helped get the glad glass gift",
      "hold and help get the glad glass"
    ],
    paragraphDrill: [
      "quick people had a glad gasp at gate as she held the glass and helped get gift. glide and glee at the glass hall quickly while we help and hug at the gate hero.",
      "hair and hash at the glad hall fast. get the glass head piece at gate. gasp and glare at the quick gate as heap heat and help at gate fast."
    ],
    miniGameWords: ["had", "has", "have", "hash", "gag", "gap", "gas", "glad", "glass", "head", "heat", "hear", "held", "help", "hero", "hide", "high", "hill", "hope", "gate"],
    miniGameTitle: "GH Sprint",
    miniGameDescription: "Sprint through G and H at maximum speed!"
  }
];

// ── PHASE 7: + Z / ──────────────────────────────────────────────────────────
const phase7Chapters = [
  {
    id: "p7-ch1",
    phaseNumber: 7,
    chapterNumber: 1,
    title: "Z and Slash Keys",
    description: "Add Z and / for bottom-row mastery.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/"],
    wordDrill: [
      "zest", "zany", "zone", "zero", "zip", "zoo", "zeal", "zinc", "zebra", "zapper",
      "fizz", "fuzz", "buzz", "jazz", "quiz", "fizz", "fuzz", "buzz", "jazz", "quiz",
      "zip", "zap", "zoo", "zen", "zest", "zero", "zinc", "zone", "zany", "zeal",
      "haze", "daze", "gaze", "maze", "laze", "baze", "faze", "raze", "taze", "waze",
      "size", "prize", "rise", "wise", "wise", "size", "prize", "rise", "wise", "size",
      "zest", "zone", "zero", "zip", "zoo", "zeal", "zinc", "zebra", "zapper", "zest",
      "haze", "daze", "gaze", "maze", "laze", "baze", "faze", "raze", "taze", "waze",
      "fizz", "fuzz", "buzz", "jazz", "quiz", "fizz", "fuzz", "buzz", "jazz", "quiz"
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
    miniGameWords: ["zest", "zany", "zone", "zero", "zip", "zoo", "zeal", "zinc", "zebra", "fizz", "fuzz", "buzz", "jazz", "quiz", "haze", "daze", "gaze", "maze", "size", "prize"],
    miniGameTitle: "Z Slash Zone",
    miniGameDescription: "Enter the zone with Z and / keys!"
  },
  {
    id: "p7-ch2",
    phaseNumber: 7,
    chapterNumber: 2,
    title: "Z Slash Combinations",
    description: "Build words combining Z and / with all prior keys.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/"],
    wordDrill: [
      "zest", "zany", "zone", "zero", "zip", "zoo", "zeal", "zinc", "zebra", "zapper",
      "fizz", "fuzz", "buzz", "jazz", "quiz", "haze", "daze", "gaze", "maze", "size",
      "prize", "rise", "wise", "zero", "zest", "zone", "zip", "zoo", "zeal", "zinc",
      "zebra", "zapper", "fizz", "fuzz", "buzz", "jazz", "quiz", "haze", "daze", "gaze",
      "maze", "size", "prize", "rise", "wise", "zero", "zest", "zone", "zip", "zoo",
      "zeal", "zinc", "zebra", "zapper", "fizz", "fuzz", "buzz", "jazz", "quiz", "haze",
      "daze", "gaze", "maze", "size", "prize", "rise", "wise", "zero", "zest", "zone"
    ],
    sentenceDrill: [
      "the zebra zips past the maze zone",
      "quiz and fizz at the jazz gate",
      "size the prize at zero zone",
      "haze and daze fill the maze hall",
      "jazz fizzles at the zoo gate",
      "buzz and quiz at the zone pool",
      "zip past the zoo with zero zeal",
      "the zebra had zero fizz at zoo",
      "quiz the zapper at the gate",
      "fizz and buzz at the jazz hall"
    ],
    paragraphDrill: [
      "the zebra zips past the maze zone as quiz and fizz fill the jazz gate. size the prize at zero zone while haze and daze fill the maze hall.",
      "jazz fizzles at the zoo gate. buzz and quiz at the zone pool. zip past the zoo with zero zeal as the zebra had zero fizz at the zoo."
    ],
    miniGameWords: ["zest", "zany", "zone", "zero", "zip", "zoo", "zeal", "zinc", "zebra", "fizz", "fuzz", "buzz", "jazz", "quiz", "haze", "daze", "gaze", "maze", "size", "prize"],
    miniGameTitle: "Z Slash Mix",
    miniGameDescription: "Mix Z and / with everything you know!"
  },
  {
    id: "p7-ch3",
    phaseNumber: 7,
    chapterNumber: 3,
    title: "Z Slash Sentences",
    description: "Complex sentences with Z, / and all prior keys.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/"],
    wordDrill: [
      "zest", "zany", "zone", "zero", "zip", "zoo", "zeal", "zinc", "zebra", "zapper",
      "fizz", "fuzz", "buzz", "jazz", "quiz", "haze", "daze", "gaze", "maze", "size",
      "prize", "rise", "wise", "zero", "zest", "zone", "zip", "zoo", "zeal", "zinc",
      "zebra", "zapper", "fizz", "fuzz", "buzz", "jazz", "quiz", "haze", "daze", "gaze",
      "maze", "size", "prize", "rise", "wise", "zero", "zest", "zone", "zip", "zoo",
      "zeal", "zinc", "zebra", "zapper", "fizz", "fuzz", "buzz", "jazz", "quiz", "haze"
    ],
    sentenceDrill: [
      "quick zebra zips past the maze gate",
      "quiz and fizz at the jazz hall zone",
      "size the prize at zero haze gate",
      "jazz fizzles as zebra zips past zoo",
      "buzz and quiz at the zone pool",
      "zip past the maze with zero zeal",
      "the zebra had zero fizz at gate",
      "quiz the zapper at the zone gate",
      "fizz and buzz at the jazz hall",
      "haze and daze fill the maze zone"
    ],
    paragraphDrill: [
      "quick zebra zips past the maze gate as quiz and fizz fill the jazz hall zone. size the prize at zero haze gate while jazz fizzles as zebra zips past zoo.",
      "buzz and quiz at the zone pool. zip past the maze with zero zeal. the zebra had zero fizz at gate as quiz the zapper at the zone gate."
    ],
    miniGameWords: ["zest", "zany", "zone", "zero", "zip", "zoo", "zeal", "zinc", "zebra", "fizz", "fuzz", "buzz", "jazz", "quiz", "haze", "daze", "gaze", "maze", "size", "prize"],
    miniGameTitle: "ZS Sentence Storm",
    miniGameDescription: "Storm through sentences with Z and /!"
  },
  {
    id: "p7-ch4",
    phaseNumber: 7,
    chapterNumber: 4,
    title: "Z Slash Speed",
    description: "Maximum speed with Z, / and 22 total keys.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/"],
    wordDrill: [
      "zest", "zany", "zone", "zero", "zip", "zoo", "zeal", "zinc", "zebra", "zapper",
      "fizz", "fuzz", "buzz", "jazz", "quiz", "haze", "daze", "gaze", "maze", "size",
      "prize", "rise", "wise", "zero", "zest", "zone", "zip", "zoo", "zeal", "zinc",
      "zebra", "zapper", "fizz", "fuzz", "buzz", "jazz", "quiz", "haze", "daze", "gaze",
      "maze", "size", "prize", "rise", "wise", "zero", "zest", "zone", "zip", "zoo",
      "zeal", "zinc", "zebra", "zapper", "fizz", "fuzz", "buzz", "jazz", "quiz", "haze",
      "daze", "gaze", "maze", "size", "prize", "rise", "wise", "zero", "zest", "zone"
    ],
    sentenceDrill: [
      "quick zebra zips past maze gate fast",
      "quiz and fizz at jazz hall zone fast",
      "size the prize at zero zone quickly",
      "jazz fizzles as zebra zips past zoo",
      "buzz and quiz at the zone pool fast",
      "zip past maze with zero zeal fast",
      "the zebra had zero fizz at gate",
      "quiz the zapper at zone gate fast",
      "fizz and buzz at jazz hall fast",
      "haze and daze fill maze zone fast"
    ],
    paragraphDrill: [
      "quick zebra zips past maze gate fast as quiz and fizz fill jazz hall zone. size the prize at zero zone quickly while jazz fizzles as zebra zips past zoo.",
      "buzz and quiz at the zone pool fast. zip past maze with zero zeal fast. the zebra had zero fizz at gate as quiz the zapper at zone gate fast."
    ],
    miniGameWords: ["zest", "zany", "zone", "zero", "zip", "zoo", "zeal", "zinc", "zebra", "fizz", "fuzz", "buzz", "jazz", "quiz", "haze", "daze", "gaze", "maze", "size", "prize"],
    miniGameTitle: "ZS Turbo Boost",
    miniGameDescription: "Turbo-boost your Z and / speed!"
  }
];

// ── PHASE 8: + X . ──────────────────────────────────────────────────────────
const phase8Chapters = [
  {
    id: "p8-ch1",
    phaseNumber: 8,
    chapterNumber: 1,
    title: "X and Period Keys",
    description: "Add X and . for expanded bottom-row typing.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", "."],
    wordDrill: [
      "box", "fox", "mix", "six", "tax", "wax", "max", "fix", "pix", "nix",
      "next", "text", "exam", "axle", "oxide", "pixel", "fox", "box", "mix", "six",
      "tax", "wax", "max", "fix", "pix", "nix", "next", "text", "exam", "axle",
      "oxide", "pixel", "box", "fox", "mix", "six", "tax", "wax", "max", "fix",
      "next", "text", "exam", "axle", "oxide", "pixel", "box", "fox", "mix", "six",
      "tax", "wax", "max", "fix", "next", "text", "exam", "axle", "oxide", "pixel",
      "box", "fox", "mix", "six", "tax", "wax", "max", "fix", "next", "text",
      "exam", "axle", "oxide", "pixel", "box", "fox", "mix", "six", "tax", "wax"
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
    miniGameWords: ["box", "fox", "mix", "six", "tax", "wax", "max", "fix", "next", "text", "exam", "axle", "oxide", "pixel", "box", "fox", "mix", "six", "tax", "wax"],
    miniGameTitle: "X Period Explorer",
    miniGameDescription: "Explore X and period keys in action!"
  },
  {
    id: "p8-ch2",
    phaseNumber: 8,
    chapterNumber: 2,
    title: "X Period Combinations",
    description: "Master X and . in all key combinations.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", "."],
    wordDrill: [
      "box", "fox", "mix", "six", "tax", "wax", "max", "fix", "next", "text",
      "exam", "axle", "oxide", "pixel", "box", "fox", "mix", "six", "tax", "wax",
      "next", "text", "exam", "axle", "oxide", "pixel", "box", "fox", "mix", "six",
      "tax", "wax", "max", "fix", "next", "text", "exam", "axle", "oxide", "pixel",
      "box", "fox", "mix", "six", "tax", "wax", "max", "fix", "next", "text",
      "exam", "axle", "oxide", "pixel", "box", "fox", "mix", "six", "tax", "wax",
      "next", "text", "exam", "axle", "oxide", "pixel", "box", "fox", "mix", "six"
    ],
    sentenceDrill: [
      "the fox mixes wax next to box",
      "six people fix the oxide pixel",
      "we examine the text on the box",
      "next the fox mixes wax and oil",
      "fix the box and mix the six next",
      "we max the text and next the fix",
      "examine the pixel oxide next to box",
      "next we fix the oxide and wax",
      "six foxes mix next to the box",
      "the tax exam has six max parts"
    ],
    paragraphDrill: [
      "the fox mixes wax next to box as six people fix the oxide pixel. we examine the text on the box while next the fox mixes wax and oil.",
      "fix the box and mix the six next. we max the text and next the fix. examine the pixel oxide next to box as next we fix the oxide and wax."
    ],
    miniGameWords: ["box", "fox", "mix", "six", "tax", "wax", "max", "fix", "next", "text", "exam", "axle", "oxide", "pixel", "box", "fox", "mix", "six", "tax", "wax"],
    miniGameTitle: "X Dot Duo",
    miniGameDescription: "Duo through X and period combinations!"
  },
  {
    id: "p8-ch3",
    phaseNumber: 8,
    chapterNumber: 3,
    title: "X Period Sentences",
    description: "Full sentences with X, . and all 24 keys.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", "."],
    wordDrill: [
      "box", "fox", "mix", "six", "tax", "wax", "max", "fix", "next", "text",
      "exam", "axle", "oxide", "pixel", "box", "fox", "mix", "six", "tax", "wax",
      "next", "text", "exam", "axle", "oxide", "pixel", "box", "fox", "mix", "six",
      "tax", "wax", "max", "fix", "next", "text", "exam", "axle", "oxide", "pixel"
    ],
    sentenceDrill: [
      "the quick fox mixes wax next to box",
      "six people fix the oxide pixel text",
      "we examine the text on the desk box",
      "next the fox mixes wax and oil",
      "fix the box and mix the six parts",
      "we max the text and next the fix",
      "examine the pixel oxide next to box",
      "next we fix the oxide and wax oil",
      "six foxes mix next to the box gate",
      "the tax exam has six max parts text"
    ],
    paragraphDrill: [
      "the quick fox mixes wax next to box as six people fix the oxide pixel text. we examine the text on the desk box while next the fox mixes wax and oil.",
      "fix the box and mix the six parts. we max the text and next the fix. examine the pixel oxide next to box as next we fix the oxide and wax oil."
    ],
    miniGameWords: ["box", "fox", "mix", "six", "tax", "wax", "max", "fix", "next", "text", "exam", "axle", "oxide", "pixel", "box", "fox", "mix", "six", "tax", "wax"],
    miniGameTitle: "X Dot Storm",
    miniGameDescription: "Storm through X and period sentences!"
  },
  {
    id: "p8-ch4",
    phaseNumber: 8,
    chapterNumber: 4,
    title: "X Period Speed",
    description: "Maximum speed with X, . and 24 total keys.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", "."],
    wordDrill: [
      "box", "fox", "mix", "six", "tax", "wax", "max", "fix", "next", "text",
      "exam", "axle", "oxide", "pixel", "box", "fox", "mix", "six", "tax", "wax",
      "next", "text", "exam", "axle", "oxide", "pixel", "box", "fox", "mix", "six",
      "tax", "wax", "max", "fix", "next", "text", "exam", "axle", "oxide", "pixel",
      "box", "fox", "mix", "six", "tax", "wax", "max", "fix", "next", "text",
      "exam", "axle", "oxide", "pixel", "box", "fox", "mix", "six", "tax", "wax"
    ],
    sentenceDrill: [
      "quick fox mixes wax next to box fast",
      "six people fix oxide pixel text fast",
      "we examine the text on desk box fast",
      "next fox mixes wax and oil quickly",
      "fix the box and mix six parts fast",
      "we max text and next the fix fast",
      "examine pixel oxide next to box fast",
      "next we fix the oxide and wax fast",
      "six foxes mix next to box gate fast",
      "tax exam has six max parts text fast"
    ],
    paragraphDrill: [
      "quick fox mixes wax next to box fast as six people fix oxide pixel text. we examine the text on desk box fast while next fox mixes wax and oil quickly.",
      "fix the box and mix six parts fast. we max text and next the fix fast. examine pixel oxide next to box fast as next we fix the oxide and wax fast."
    ],
    miniGameWords: ["box", "fox", "mix", "six", "tax", "wax", "max", "fix", "next", "text", "exam", "axle", "oxide", "pixel", "box", "fox", "mix", "six", "tax", "wax"],
    miniGameTitle: "XD Speed Run",
    miniGameDescription: "Speed run through X and period keys!"
  }
];

// ── PHASE 9: + C , ──────────────────────────────────────────────────────────
const phase9Chapters = [
  {
    id: "p9-ch1",
    phaseNumber: 9,
    chapterNumber: 1,
    title: "C and Comma Keys",
    description: "Add C and , for complete bottom-row left hand.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", ".", "c", ","],
    wordDrill: [
      "cat", "car", "cab", "cap", "cot", "cut", "cup", "cur", "cub", "can",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice",
      "cat", "car", "cab", "cap", "cot", "cut", "cup", "cur", "cub", "can",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice"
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
    miniGameWords: ["cat", "car", "cab", "cap", "cot", "cut", "cup", "cur", "cub", "can", "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice"],
    miniGameTitle: "C Comma Catch",
    miniGameDescription: "Catch C and comma in every word!"
  },
  {
    id: "p9-ch2",
    phaseNumber: 9,
    chapterNumber: 2,
    title: "C Comma Combinations",
    description: "Master C and , with all 26 keys.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", ".", "c", ","],
    wordDrill: [
      "cat", "car", "cab", "cap", "cot", "cut", "cup", "cur", "cub", "can",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice",
      "cat", "car", "cab", "cap", "cot", "cut", "cup", "cur", "cub", "can",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice"
    ],
    sentenceDrill: [
      "quick cat can catch mice on ice",
      "slice rice and cut the car once",
      "ace the price and pay once nice",
      "nice mice chase cat on the ice",
      "can the cat cut rice on ice",
      "cut the cap and cup on ice once",
      "slice the price and pay cat",
      "nice mice chase car on the ice",
      "ace the price and cut the cap",
      "the cat and mice cut rice nice"
    ],
    paragraphDrill: [
      "quick cat can catch mice on ice as slice rice and cut the car once. ace the price and pay once nice while nice mice chase cat on the ice.",
      "can the cat cut rice on ice. cut the cap and cup on ice once. slice the price and pay cat as nice mice chase car on the ice."
    ],
    miniGameWords: ["cat", "car", "cab", "cap", "cot", "cut", "cup", "cur", "cub", "can", "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice"],
    miniGameTitle: "C Comma Combo",
    miniGameDescription: "Combo C and comma with all keys!"
  },
  {
    id: "p9-ch3",
    phaseNumber: 9,
    chapterNumber: 3,
    title: "C Comma Sentences",
    description: "Full sentences integrating C, , and all keys.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", ".", "c", ","],
    wordDrill: [
      "cat", "car", "cab", "cap", "cot", "cut", "cup", "cur", "cub", "can",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice"
    ],
    sentenceDrill: [
      "quick cat can catch mice on ice",
      "slice rice and cut the car once",
      "ace the price and pay once nice",
      "nice mice chase cat on the ice",
      "can the cat cut rice on ice",
      "cut the cap and cup on ice once",
      "slice the price and pay cat",
      "nice mice chase car on the ice",
      "ace the price and cut the cap",
      "the cat and mice cut rice nice"
    ],
    paragraphDrill: [
      "quick cat can catch mice on ice as slice rice and cut the car once. ace the price and pay once nice while nice mice chase cat on the ice.",
      "can the cat cut rice on ice. cut the cap and cup on ice once. slice the price and pay cat as nice mice chase car on the ice."
    ],
    miniGameWords: ["cat", "car", "cab", "cap", "cot", "cut", "cup", "cur", "cub", "can", "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice"],
    miniGameTitle: "C Comma Flow",
    miniGameDescription: "Flow through sentences with C and comma!"
  },
  {
    id: "p9-ch4",
    phaseNumber: 9,
    chapterNumber: 4,
    title: "C Comma Speed",
    description: "Speed challenge with C, , and 26 keys.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", ".", "c", ","],
    wordDrill: [
      "cat", "car", "cab", "cap", "cot", "cut", "cup", "cur", "cub", "can",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice",
      "cat", "car", "cab", "cap", "cot", "cut", "cup", "cur", "cub", "can",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice",
      "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice"
    ],
    sentenceDrill: [
      "quick cat catches mice on ice fast",
      "slice rice and cut car once fast",
      "ace price and pay once nice fast",
      "nice mice chase cat on ice fast",
      "can cat cut rice on ice fast",
      "cut cap and cup on ice once fast",
      "slice price and pay cat fast",
      "nice mice chase car on ice fast",
      "ace price and cut cap fast",
      "cat and mice cut rice nice fast"
    ],
    paragraphDrill: [
      "quick cat catches mice on ice fast as slice rice and cut car once. ace price and pay once nice fast while nice mice chase cat on ice fast.",
      "can cat cut rice on ice fast. cut cap and cup on ice once fast. slice price and pay cat fast as nice mice chase car on ice fast."
    ],
    miniGameWords: ["cat", "car", "cab", "cap", "cot", "cut", "cup", "cur", "cub", "can", "ace", "ice", "once", "pace", "rice", "slice", "price", "nice", "mice", "dice"],
    miniGameTitle: "C Comma Blitz",
    miniGameDescription: "Blitz through C and comma at top speed!"
  }
];

// ── PHASE 10: + V M ─────────────────────────────────────────────────────────
const phase10Chapters = [
  {
    id: "p10-ch1",
    phaseNumber: 10,
    chapterNumber: 1,
    title: "V and M Keys",
    description: "Add V and M for near-complete keyboard coverage.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", ".", "c", ",", "v", "m"],
    wordDrill: [
      "van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex",
      "map", "man", "mat", "mix", "miss", "mice", "mice", "mice", "mice", "mice",
      "van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex",
      "map", "man", "mat", "mix", "miss", "mice", "mice", "mice", "mice", "mice",
      "van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex",
      "map", "man", "mat", "mix", "miss", "mice", "mice", "mice", "mice", "mice",
      "van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex",
      "map", "man", "mat", "mix", "miss", "mice", "mice", "mice", "mice", "mice"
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
    miniGameWords: ["van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex", "map", "man", "mat", "mix", "miss", "mice", "van", "vat", "vim", "vow"],
    miniGameTitle: "VM Velocity",
    miniGameDescription: "Build velocity with V and M keys!"
  },
  {
    id: "p10-ch2",
    phaseNumber: 10,
    chapterNumber: 2,
    title: "V M Combinations",
    description: "Complex word combinations with V, M and all keys.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", ".", "c", ",", "v", "m"],
    wordDrill: [
      "van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex",
      "map", "man", "mat", "mix", "miss", "mice", "move", "make", "more", "much",
      "van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex",
      "map", "man", "mat", "mix", "miss", "mice", "move", "make", "more", "much",
      "van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex",
      "map", "man", "mat", "mix", "miss", "mice", "move", "make", "more", "much",
      "van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex"
    ],
    sentenceDrill: [
      "the van moves very much past map",
      "vim and vow make the man move",
      "view the vine and vote for van",
      "mice mix with the van on the map",
      "very much map moves past the van",
      "the man views the vine and votes",
      "vim makes the map very much",
      "van and man move very much",
      "mice mix with the vine on map",
      "vote for the van and view map"
    ],
    paragraphDrill: [
      "the van moves very much past map as vim and vow make the man move. view the vine and vote for van while mice mix with the van on the map.",
      "very much map moves past the van. the man views the vine and votes. vim makes the map very much as van and man move very much."
    ],
    miniGameWords: ["van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex", "map", "man", "mat", "mix", "miss", "mice", "move", "make", "more", "much"],
    miniGameTitle: "VM Fusion",
    miniGameDescription: "Fuse V and M with all your typing skills!"
  },
  {
    id: "p10-ch3",
    phaseNumber: 10,
    chapterNumber: 3,
    title: "V M Sentence Flow",
    description: "Smooth sentences with V, M and nearly all keys.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", ".", "c", ",", "v", "m"],
    wordDrill: [
      "van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex",
      "map", "man", "mat", "mix", "miss", "mice", "move", "make", "more", "much",
      "van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex",
      "map", "man", "mat", "mix", "miss", "mice", "move", "make", "more", "much"
    ],
    sentenceDrill: [
      "quick van moves very much past map",
      "vim and vow make the man move fast",
      "view the vine and vote for van",
      "mice mix with the van on the map",
      "very much map moves past the van",
      "the man views the vine and votes",
      "vim makes the map very much",
      "van and man move very much fast",
      "mice mix with the vine on map",
      "vote for the van and view map"
    ],
    paragraphDrill: [
      "quick van moves very much past map as vim and vow make the man move fast. view the vine and vote for van while mice mix with the van on the map.",
      "very much map moves past the van. the man views the vine and votes. vim makes the map very much as van and man move very much fast."
    ],
    miniGameWords: ["van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex", "map", "man", "mat", "mix", "miss", "mice", "move", "make", "more", "much"],
    miniGameTitle: "VM Sentence Sprint",
    miniGameDescription: "Sprint through V and M sentences!"
  },
  {
    id: "p10-ch4",
    phaseNumber: 10,
    chapterNumber: 4,
    title: "V M Speed Master",
    description: "Achieve speed mastery with V, M and 28 keys.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", ".", "c", ",", "v", "m"],
    wordDrill: [
      "van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex",
      "map", "man", "mat", "mix", "miss", "mice", "move", "make", "more", "much",
      "van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex",
      "map", "man", "mat", "mix", "miss", "mice", "move", "make", "more", "much",
      "van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex",
      "map", "man", "mat", "mix", "miss", "mice", "move", "make", "more", "much"
    ],
    sentenceDrill: [
      "quick van moves very much past map",
      "vim and vow make man move fast",
      "view the vine and vote for van",
      "mice mix with van on the map",
      "very much map moves past the van",
      "man views the vine and votes",
      "vim makes the map very much",
      "van and man move very much fast",
      "mice mix with vine on map",
      "vote for the van and view map"
    ],
    paragraphDrill: [
      "quick van moves very much past map as vim and vow make man move fast. view the vine and vote for van while mice mix with van on the map.",
      "very much map moves past the van. man views the vine and votes. vim makes the map very much as van and man move very much fast."
    ],
    miniGameWords: ["van", "vat", "vim", "vow", "view", "vine", "vote", "very", "vast", "vex", "map", "man", "mat", "mix", "miss", "mice", "move", "make", "more", "much"],
    miniGameTitle: "VM Grand Speed",
    miniGameDescription: "Master V and M at grand speed!"
  }
];

// ── PHASE 11: + B N ─────────────────────────────────────────────────────────
const phase11Chapters = [
  {
    id: "p11-ch1",
    phaseNumber: 11,
    chapterNumber: 1,
    title: "B and N Keys",
    description: "Add B and N for complete alphabet coverage!",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", ".", "c", ",", "v", "m", "b", "n"],
    wordDrill: [
      "ban", "bat", "bin", "bit", "bus", "but", "buy", "bed", "bet", "big",
      "nap", "net", "nip", "nod", "nor", "now", "nun", "nut", "nag", "nab",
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
    miniGameWords: ["ban", "bat", "bin", "bit", "bus", "but", "buy", "bed", "bet", "big", "nap", "net", "nip", "nod", "nor", "now", "nun", "nut", "nag", "nab"],
    miniGameTitle: "B N Bonanza",
    miniGameDescription: "Celebrate the final keys B and N!"
  },
  {
    id: "p11-ch2",
    phaseNumber: 11,
    chapterNumber: 2,
    title: "B N Combinations",
    description: "Master B and N with all 30 keys combined.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", ".", "c", ",", "v", "m", "b", "n"],
    wordDrill: [
      "ban", "bat", "bin", "bit", "bus", "but", "buy", "bed", "bet", "big",
      "nap", "net", "nip", "nod", "nor", "now", "nun", "nut", "nag", "nab",
      "ban", "bat", "bin", "bit", "bus", "but", "buy", "bed", "bet", "big",
      "nap", "net", "nip", "nod", "nor", "now", "nun", "nut", "nag", "nab",
      "ban", "bat", "bin", "bit", "bus", "but", "buy", "bed", "bet", "big",
      "nap", "net", "nip", "nod", "nor", "now", "nun", "nut", "nag", "nab"
    ],
    sentenceDrill: [
      "quick man can ban the big bat",
      "nap on bed and bet on bin fast",
      "big nab nabbed the bus nut fast",
      "ban the nut and buy the bus fast",
      "nod and nap on the big bed fast",
      "the nab nabbed a big bus net",
      "bet on the bin and buy now fast",
      "big nab nabbed the bus nut fast",
      "ban the big bat and nap now fast",
      "the man nabbed the nut on bed"
    ],
    paragraphDrill: [
      "quick man can ban the big bat as nap on bed and bet on bin fast. big nab nabbed the bus nut fast while ban the nut and buy the bus fast.",
      "nod and nap on the big bed fast. the nab nabbed a big bus net. bet on the bin and buy now fast as big nab nabbed the bus nut fast."
    ],
    miniGameWords: ["ban", "bat", "bin", "bit", "bus", "but", "buy", "bed", "bet", "big", "nap", "net", "nip", "nod", "nor", "now", "nun", "nut", "nag", "nab"],
    miniGameTitle: "BN Fusion",
    miniGameDescription: "Fuse B and N with all your typing power!"
  },
  {
    id: "p11-ch3",
    phaseNumber: 11,
    chapterNumber: 3,
    title: "B N Full Integration",
    description: "Complete keyboard integration with B and N.",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", ".", "c", ",", "v", "m", "b", "n"],
    wordDrill: [
      "ban", "bat", "bin", "bit", "bus", "but", "buy", "bed", "bet", "big",
      "nap", "net", "nip", "nod", "nor", "now", "nun", "nut", "nag", "nab",
      "ban", "bat", "bin", "bit", "bus", "but", "buy", "bed", "bet", "big",
      "nap", "net", "nip", "nod", "nor", "now", "nun", "nut", "nag", "nab",
      "ban", "bat", "bin", "bit", "bus", "but", "buy", "bed", "bet", "big",
      "nap", "net", "nip", "nod", "nor", "now", "nun", "nut", "nag", "nab"
    ],
    sentenceDrill: [
      "the quick brown fox ban the bat",
      "nap on bed and bet on bin now",
      "big nab nabbed the bus nut now",
      "ban the nut and buy the bus now",
      "nod and nap on the big bed now",
      "the nab nabbed a big bus net",
      "bet on the bin and buy now",
      "big nab nabbed the bus nut now",
      "ban the big bat and nap now",
      "the man nabbed the nut on bed"
    ],
    paragraphDrill: [
      "the quick brown fox ban the bat as nap on bed and bet on bin now. big nab nabbed the bus nut now while ban the nut and buy the bus now.",
      "nod and nap on the big bed now. the nab nabbed a big bus net. bet on the bin and buy now as big nab nabbed the bus nut now."
    ],
    miniGameWords: ["ban", "bat", "bin", "bit", "bus", "but", "buy", "bed", "bet", "big", "nap", "net", "nip", "nod", "nor", "now", "nun", "nut", "nag", "nab"],
    miniGameTitle: "BN Integration",
    miniGameDescription: "Integrate B and N across the full keyboard!"
  },
  {
    id: "p11-ch4",
    phaseNumber: 11,
    chapterNumber: 4,
    title: "Final Speed Challenge",
    description: "The ultimate speed test with all 30 keys mastered!",
    targetKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", ".", "c", ",", "v", "m", "b", "n"],
    wordDrill: [
      "ban", "bat", "bin", "bit", "bus", "but", "buy", "bed", "bet", "big",
      "nap", "net", "nip", "nod", "nor", "now", "nun", "nut", "nag", "nab",
      "ban", "bat", "bin", "bit", "bus", "but", "buy", "bed", "bet", "big",
      "nap", "net", "nip", "nod", "nor", "now", "nun", "nut", "nag", "nab",
      "ban", "bat", "bin", "bit", "bus", "but", "buy", "bed", "bet", "big",
      "nap", "net", "nip", "nod", "nor", "now", "nun", "nut", "nag", "nab",
      "ban", "bat", "bin", "bit", "bus", "but", "buy", "bed", "bet", "big",
      "nap", "net", "nip", "nod", "nor", "now", "nun", "nut", "nag", "nab"
    ],
    sentenceDrill: [
      "the quick brown fox ban bat fast",
      "nap on bed and bet on bin fast",
      "big nab nabbed bus nut very fast",
      "ban nut and buy bus very fast",
      "nod and nap on big bed very fast",
      "the nab nabbed big bus net fast",
      "bet on bin and buy now very fast",
      "big nab nabbed bus nut very fast",
      "ban big bat and nap now very fast",
      "the man nabbed nut on bed fast"
    ],
    paragraphDrill: [
      "the quick brown fox ban bat fast as nap on bed and bet on bin fast. big nab nabbed bus nut very fast while ban nut and buy bus very fast.",
      "nod and nap on big bed very fast. the nab nabbed big bus net fast. bet on bin and buy now very fast as big nab nabbed bus nut very fast."
    ],
    miniGameWords: ["ban", "bat", "bin", "bit", "bus", "but", "buy", "bed", "bet", "big", "nap", "net", "nip", "nod", "nor", "now", "nun", "nut", "nag", "nab"],
    miniGameTitle: "Grand Finale Sprint",
    miniGameDescription: "The ultimate sprint with all keys mastered!"
  }
];

// ── Export all phases ────────────────────────────────────────────────────────
export const coursePhases: CoursePhase[] = [
  { number: 1, title: "Home Row", description: "Master the foundational home row keys (A S D F J K L ;).", newKeys: ["a", "s", "d", "f", "j", "k", "l", ";"], allKeys: ["a", "s", "d", "f", "j", "k", "l", ";"], chapters: phase1Chapters },
  { number: 2, title: "Adding E & I", description: "Integrate E and I for vowel combinations across the keyboard.", newKeys: ["e", "i"], allKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i"], chapters: phase2Chapters },
  { number: 3, title: "Adding R & O", description: "Combine R and O for richer word building and vocabulary.", newKeys: ["r", "o"], allKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i", "r", "o"], chapters: phase3Chapters },
  { number: 4, title: "Adding W T U Y", description: "Expand to the top row with W, T, U, and Y for hundreds of new words.", newKeys: ["w", "t", "u", "y"], allKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y"], chapters: phase4Chapters },
  { number: 5, title: "Adding Q & P", description: "Complete the top row with Q and P for full upper-keyboard coverage.", newKeys: ["q", "p"], allKeys: ["a", "s", "d", "f", "j", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p"], chapters: phase5Chapters },
  { number: 6, title: "Adding G & H", description: "Fill the home row center with G and H for seamless transitions.", newKeys: ["g", "h"], allKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p"], chapters: phase6Chapters },
  { number: 7, title: "Adding Z & /", description: "Begin the bottom row with Z and slash for expanded typing.", newKeys: ["z", "/"], allKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/"], chapters: phase7Chapters },
  { number: 8, title: "Adding X & .", description: "Add X and period for more bottom-row words and punctuation.", newKeys: ["x", "."], allKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", "."], chapters: phase8Chapters },
  { number: 9, title: "Adding C & ,", description: "Complete the left bottom row with C and comma.", newKeys: ["c", ","], allKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", ".", "c", ","], chapters: phase9Chapters },
  { number: 10, title: "Adding V & M", description: "Near-complete coverage with V and M for maximum vocabulary.", newKeys: ["v", "m"], allKeys: ["a", "s", "d", "f", "g", "j", "h", "k", "l", ";", "e", "i", "r", "o", "w", "t", "u", "y", "q", "p", "z", "/", "x", ".", "c", ",", "v", "m"], chapters: phase10Chapters },
  { number: 11, title: "Adding B & N", description: "The final two keys! Complete the full alphabet with B and N.", newKeys: ["b", "n"], allKeys: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", ";", "/", ".", ","], chapters: phase11Chapters },
];

export const getPhaseByNumber = (num: number): CoursePhase | undefined => {
  return coursePhases.find((p) => p.number === num);
};

export const getChapterById = (id: string): { phase: CoursePhase; chapter: CourseChapter } | undefined => {
  for (const phase of coursePhases) {
    const chapter = phase.chapters.find((c) => c.id === id);
    if (chapter) return { phase, chapter };
  }
  return undefined;
};

export const TOTAL_PHASES = coursePhases.length;
export const CHAPTERS_PER_PHASE = 4;
