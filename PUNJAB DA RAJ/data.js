/* ===================================== */
/* PHASE 4A : QUESTION DATABASE ENGINE */
/* ===================================== */

const gameData = {
  math: {
    name: "ਗਣਿਤ",
    levels: {
      1: { time: 30, questions: [] },
      2: { time: 25, questions: [] },
      3: { time: 20, questions: [] }
    }
  },

  reasoning: {
    name: "ਤਰਕ",
    levels: {
      1: { time: 30, questions: [] },
      2: { time: 25, questions: [] },
      3: { time: 20, questions: [] }
    }
  },

  language: {
    name: "ਭਾਸ਼ਾ",
    levels: {
      1: { time: 30, questions: [] },
      2: { time: 25, questions: [] },
      3: { time: 20, questions: [] }
    }
  }
};
/* ============================
   MATH QUESTIONS (50)
============================ */

/* ---- Level 1 (Easy) : 15 ---- */
gameData.math.levels[1].questions = [
  { q: "5 + 4 = ?", options: ["7", "8", "9", "10"], answer: 2, points: 10 },
  { q: "7 + 6 = ?", options: ["11", "12", "13", "14"], answer: 2, points: 10 },
  { q: "9 + 3 = ?", options: ["11", "12", "13", "14"], answer: 1, points: 10 },
  { q: "8 + 5 = ?", options: ["12", "13", "14", "15"], answer: 1, points: 10 },
  { q: "10 - 4 = ?", options: ["5", "6", "7", "8"], answer: 1, points: 10 },
  { q: "12 - 5 = ?", options: ["6", "7", "8", "9"], answer: 1, points: 10 },
  { q: "15 - 7 = ?", options: ["6", "7", "8", "9"], answer: 2, points: 10 },
  { q: "18 - 9 = ?", options: ["7", "8", "9", "10"], answer: 2, points: 10 },
  { q: "2 × 4 = ?", options: ["6", "7", "8", "9"], answer: 2, points: 10 },
  { q: "3 × 5 = ?", options: ["10", "12", "14", "15"], answer: 3, points: 10 },
  { q: "4 × 3 = ?", options: ["10", "11", "12", "13"], answer: 2, points: 10 },
  { q: "10 ÷ 2 = ?", options: ["4", "5", "6", "7"], answer: 1, points: 10 },
  { q: "12 ÷ 3 = ?", options: ["3", "4", "5", "6"], answer: 1, points: 10 },
  { q: "16 ÷ 4 = ?", options: ["3", "4", "5", "6"], answer: 1, points: 10 },
  { q: "20 ÷ 5 = ?", options: ["3", "4", "5", "6"], answer: 1, points: 10 }
];

/* ---- Level 2 (Medium) : 20 ---- */
gameData.math.levels[2].questions = [
  { q: "12 + 9 = ?", options: ["19", "20", "21", "22"], answer: 2, points: 15 },
  { q: "15 + 7 = ?", options: ["21", "22", "23", "24"], answer: 1, points: 15 },
  { q: "18 + 6 = ?", options: ["22", "23", "24", "25"], answer: 2, points: 15 },
  { q: "25 - 8 = ?", options: ["15", "16", "17", "18"], answer: 2, points: 15 },
  { q: "30 - 14 = ?", options: ["14", "15", "16", "17"], answer: 2, points: 15 },

  { q: "6 × 7 = ?", options: ["40", "42", "44", "46"], answer: 1, points: 15 },
  { q: "8 × 5 = ?", options: ["35", "40", "45", "50"], answer: 1, points: 15 },
  { q: "9 × 4 = ?", options: ["32", "34", "36", "38"], answer: 2, points: 15 },
  { q: "7 × 6 = ?", options: ["40", "41", "42", "43"], answer: 2, points: 15 },
  { q: "12 × 3 = ?", options: ["34", "35", "36", "37"], answer: 2, points: 15 },

  { q: "24 ÷ 6 = ?", options: ["3", "4", "5", "6"], answer: 1, points: 15 },
  { q: "35 ÷ 5 = ?", options: ["5", "6", "7", "8"], answer: 2, points: 15 },
  { q: "42 ÷ 7 = ?", options: ["5", "6", "7", "8"], answer: 2, points: 15 },
  { q: "45 ÷ 9 = ?", options: ["3", "4", "5", "6"], answer: 2, points: 15 },
  { q: "56 ÷ 8 = ?", options: ["6", "7", "8", "9"], answer: 1, points: 15 },

  { q: "(5 + 3) × 2 = ?", options: ["14", "15", "16", "17"], answer: 2, points: 15 },
  { q: "(10 - 4) × 3 = ?", options: ["15", "16", "18", "20"], answer: 2, points: 15 },
  { q: "20 ÷ (5 + 5) = ?", options: ["1", "2", "3", "4"], answer: 1, points: 15 },
  { q: "(6 × 4) - 5 = ?", options: ["19", "20", "21", "22"], answer: 2, points: 15 },
  { q: "(18 ÷ 3) + 4 = ?", options: ["8", "9", "10", "11"], answer: 2, points: 15 }
];

/* ---- Level 3 (Hard) : 15 ---- */
gameData.math.levels[3].questions = [
  { q: "(12 + 8) × 2 = ?", options: ["36", "38", "40", "42"], answer: 2, points: 20 },
  { q: "(15 - 5) × 4 = ?", options: ["30", "35", "40", "45"], answer: 2, points: 20 },
  { q: "50 ÷ (5 × 2) = ?", options: ["4", "5", "6", "7"], answer: 1, points: 20 },
  { q: "(18 + 12) ÷ 5 = ?", options: ["5", "6", "7", "8"], answer: 1, points: 20 },
  { q: "(7 × 6) - 10 = ?", options: ["30", "32", "34", "36"], answer: 2, points: 20 },

  { q: "25 + (15 × 2) = ?", options: ["50", "55", "60", "65"], answer: 1, points: 20 },
  { q: "(9 × 5) - 20 = ?", options: ["20", "25", "30", "35"], answer: 1, points: 20 },
  { q: "(8 + 12) × 3 = ?", options: ["50", "55", "60", "65"], answer: 2, points: 20 },
  { q: "72 ÷ (6 + 6) = ?", options: ["4", "5", "6", "7"], answer: 2, points: 20 },
  { q: "(14 × 4) ÷ 7 = ?", options: ["6", "7", "8", "9"], answer: 2, points: 20 },

  { q: "(20 - 5) × (6 ÷ 3) = ?", options: ["20", "25", "30", "35"], answer: 2, points: 20 },
  { q: "(30 ÷ 5) + (8 × 2) = ?", options: ["20", "22", "24", "26"], answer: 2, points: 20 },
  { q: "(4 × 5) + (18 ÷ 3) = ?", options: ["22", "24", "26", "28"], answer: 2, points: 20 },
  { q: "(100 ÷ 10) + (7 × 3) = ?", options: ["25", "27", "29", "31"], answer: 2, points: 20 },
  { q: "(16 + 24) ÷ (5 + 5) = ?", options: ["3", "4", "5", "6"], answer: 1, points: 20 }
];
/* ============================
   REASONING QUESTIONS (50)
============================ */

/* ---- Level 1 (Easy) : 15 ---- */
gameData.reasoning.levels[1].questions = [
  { q: "2, 4, 6, 8, ?", options: ["9", "10", "11", "12"], answer: 1, points: 10 },
  { q: "1, 3, 5, 7, ?", options: ["8", "9", "10", "11"], answer: 1, points: 10 },
  { q: "5, 10, 15, ?", options: ["18", "20", "25", "30"], answer: 1, points: 10 },
  { q: "10, 20, 30, ?", options: ["35", "40", "45", "50"], answer: 1, points: 10 },
  { q: "3, 6, 9, ?", options: ["10", "11", "12", "13"], answer: 2, points: 10 },

  { q: "A, B, C, D, ?", options: ["E", "F", "G", "H"], answer: 0, points: 10 },
  { q: "M, N, O, P, ?", options: ["Q", "R", "S", "T"], answer: 0, points: 10 },
  { q: "K, L, M, N, ?", options: ["O", "P", "Q", "R"], answer: 0, points: 10 },

  { q: "ਕਿਹੜਾ ਵੱਖਰਾ ਹੈ?", options: ["ਸੇਬ", "ਕੇਲਾ", "ਆਮ", "ਕੁਰਸੀ"], answer: 3, points: 10 },
  { q: "ਕਿਹੜਾ ਵੱਖਰਾ ਹੈ?", options: ["ਬਿੱਲੀ", "ਕੁੱਤਾ", "ਘੋੜਾ", "ਕਿਤਾਬ"], answer: 3, points: 10 },
  { q: "ਕਿਹੜਾ ਵੱਖਰਾ ਹੈ?", options: ["ਲਾਲ", "ਨੀਲਾ", "ਹਰਾ", "ਮੇਜ਼"], answer: 3, points: 10 },

  { q: "ਸਵੇਰ ਤੋਂ ਬਾਅਦ ਕੀ ਆਉਂਦਾ ਹੈ?", options: ["ਰਾਤ", "ਦੁਪਹਿਰ", "ਸ਼ਾਮ", "ਕੱਲ੍ਹ"], answer: 1, points: 10 },
  { q: "ਰਾਤ ਤੋਂ ਪਹਿਲਾਂ ਕੀ ਆਉਂਦਾ ਹੈ?", options: ["ਸਵੇਰ", "ਦੁਪਹਿਰ", "ਸ਼ਾਮ", "ਕੱਲ੍ਹ"], answer: 2, points: 10 },
  { q: "ਸਾਲ ਵਿੱਚ ਕਿੰਨੇ ਮਹੀਨੇ ਹੁੰਦੇ ਹਨ?", options: ["10", "11", "12", "13"], answer: 2, points: 10 },
  { q: "ਕਿਹੜੀ ਚੀਜ਼ ਉੱਡਦੀ ਹੈ?", options: ["ਗੱਡੀ", "ਪੰਛੀ", "ਕੁਰਸੀ", "ਕਿਤਾਬ"], answer: 1, points: 10 }
];

/* ---- Level 2 (Medium) : 20 ---- */
gameData.reasoning.levels[2].questions = [
  { q: "4, 8, 12, 16, ?", options: ["18", "20", "22", "24"], answer: 1, points: 15 },
  { q: "3, 9, 27, ?", options: ["54", "72", "81", "90"], answer: 2, points: 15 },
  { q: "1, 4, 9, 16, ?", options: ["20", "24", "25", "30"], answer: 2, points: 15 },
  { q: "2, 6, 12, 20, ?", options: ["24", "28", "30", "32"], answer: 1, points: 15 },
  { q: "5, 10, 20, 40, ?", options: ["60", "70", "80", "90"], answer: 2, points: 15 },

  { q: "A, C, E, G, ?", options: ["H", "I", "J", "K"], answer: 1, points: 15 },
  { q: "Z, X, V, T, ?", options: ["S", "R", "Q", "P"], answer: 0, points: 15 },
  { q: "B, E, H, K, ?", options: ["L", "M", "N", "O"], answer: 1, points: 15 },

  { q: "ਕਿਹੜਾ ਵੱਖਰਾ ਹੈ?", options: ["ਕੁਰਸੀ", "ਮੇਜ਼", "ਬਿਸਤਰ", "ਸੇਬ"], answer: 3, points: 15 },
  { q: "ਕਿਹੜਾ ਵੱਖਰਾ ਹੈ?", options: ["ਬਿੱਲੀ", "ਕੁੱਤਾ", "ਘੋੜਾ", "ਕਿਤਾਬ"], answer: 3, points: 15 },
  { q: "ਕਿਹੜਾ ਵੱਖਰਾ ਹੈ?", options: ["ਲਾਲ", "ਨੀਲਾ", "ਹਰਾ", "ਸੇਬ"], answer: 3, points: 15 },

  { q: "ਸੋਮਵਾਰ ਤੋਂ ਦੋ ਦਿਨ ਬਾਅਦ ਕਿਹੜਾ ਦਿਨ ਆਵੇਗਾ?", options: ["ਮੰਗਲਵਾਰ", "ਬੁੱਧਵਾਰ", "ਵੀਰਵਾਰ", "ਸ਼ੁੱਕਰਵਾਰ"], answer: 1, points: 15 },
  { q: "ਸ਼ੁੱਕਰਵਾਰ ਤੋਂ ਪਹਿਲਾਂ ਕਿਹੜਾ ਦਿਨ ਹੁੰਦਾ ਹੈ?", options: ["ਵੀਰਵਾਰ", "ਬੁੱਧਵਾਰ", "ਮੰਗਲਵਾਰ", "ਸੋਮਵਾਰ"], answer: 0, points: 15 },

  { q: "ਜੇ ਅੱਗ = ਗਰਮੀ, ਤਾਂ ਬਰਫ਼ = ?", options: ["ਠੰਡ", "ਪਾਣੀ", "ਹਵਾ", "ਧੂੰਆ"], answer: 0, points: 15 },
  { q: "ਜੇ ਕਿਤਾਬ = ਪੜ੍ਹਨਾ, ਤਾਂ ਬਾਲ = ?", options: ["ਖੇਡਣਾ", "ਸੋਣਾ", "ਰੋਣਾ", "ਲਿਖਣਾ"], answer: 0, points: 15 },

  { q: "2, 4, 8, 16, 32, ?", options: ["48", "56", "60", "64"], answer: 3, points: 15 },
  { q: "1, 2, 6, 24, ?", options: ["60", "72", "120", "144"], answer: 2, points: 15 },
  { q: "10, 9, 8, 7, ?", options: ["5", "6", "7", "8"], answer: 1, points: 15 },
  { q: "5, 15, 45, ?", options: ["90", "120", "135", "150"], answer: 2, points: 15 }
];

/* ---- Level 3 (Hard) : 15 ---- */
gameData.reasoning.levels[3].questions = [
  { q: "3, 6, 11, 18, 27, ?", options: ["36", "38", "40", "42"], answer: 0, points: 20 },
  { q: "1, 2, 4, 7, 11, ?", options: ["15", "16", "17", "18"], answer: 0, points: 20 },
  { q: "2, 5, 10, 17, 26, ?", options: ["35", "36", "37", "38"], answer: 1, points: 20 },
  { q: "5, 10, 20, 40, 80, ?", options: ["120", "140", "160", "200"], answer: 2, points: 20 },
  { q: "4, 9, 16, 25, 36, ?", options: ["42", "45", "49", "52"], answer: 2, points: 20 },

  { q: "A, D, G, J, ?", options: ["K", "L", "M", "N"], answer: 1, points: 20 },
  { q: "Z, W, T, Q, ?", options: ["N", "O", "P", "R"], answer: 3, points: 20 },
  { q: "B, E, H, K, ?", options: ["L", "M", "N", "O"], answer: 1, points: 20 },
  { q: "M, J, G, D, ?", options: ["A", "B", "C", "E"], answer: 0, points: 20 },
  { q: "C, F, J, O, ?", options: ["T", "U", "V", "W"], answer: 0, points: 20 },

  { q: "ਜੇ 2 = 4, 3 = 9, 4 = 16, ਤਾਂ 5 = ?", options: ["20", "25", "30", "35"], answer: 1, points: 20 },
  { q: "ਜੇ 1 = 1, 2 = 4, 3 = 9, ਤਾਂ 6 = ?", options: ["30", "32", "34", "36"], answer: 3, points: 20 },
  { q: "ਜੇ A = 1, B = 4, C = 9, ਤਾਂ D = ?", options: ["12", "14", "16", "18"], answer: 2, points: 20 },

  { q: "ਕਿਹੜਾ ਵੱਖਰਾ ਹੈ?", options: ["ਸੋਨਾ", "ਚਾਂਦੀ", "ਲੋਹਾ", "ਪਾਣੀ"], answer: 3, points: 20 },
  { q: "ਕਿਹੜਾ ਵੱਖਰਾ ਹੈ?", options: ["ਸੇਬ", "ਆਮ", "ਕੇਲਾ", "ਗਾਜਰ"], answer: 3, points: 20 }
];
/* ============================
   PUNJABI LANGUAGE QUESTIONS (50)
============================ */

/* ---- Level 1 (Easy) : 15 ---- */
gameData.language.levels[1].questions = [
  { q: "‘ਮਾਂ’ ਦਾ ਅੰਗਰੇਜ਼ੀ ਕੀ ਹੈ?", options: ["Father", "Mother", "Sister", "Aunt"], answer: 1, points: 10 },
  { q: "‘ਪਿਤਾ’ ਦਾ ਅਰਥ ਕੀ ਹੈ?", options: ["ਮਾਤਾ", "ਭਰਾ", "ਬਾਪ", "ਭੈਣ"], answer: 2, points: 10 },
  { q: "‘ਪਾਣੀ’ ਦਾ ਅੰਗਰੇਜ਼ੀ ਕੀ ਹੈ?", options: ["Milk", "Fire", "Water", "Air"], answer: 2, points: 10 },
  { q: "‘ਕਿਤਾਬ’ ਦਾ ਅਰਥ ਕੀ ਹੈ?", options: ["Book", "Pen", "Bag", "School"], answer: 0, points: 10 },
  { q: "‘ਸੂਰਜ’ ਕਿਸ ਚੀਜ਼ ਨੂੰ ਕਹਿੰਦੇ ਹਨ?", options: ["ਚੰਦ", "ਤਾਰਾ", "ਸੂਰਜ", "ਗ੍ਰਹਿ"], answer: 2, points: 10 },

  { q: "‘ਘਰ’ ਕਿੱਥੇ ਰਹਿੰਦੇ ਹਾਂ?", options: ["ਸਕੂਲ", "ਘਰ", "ਬਾਜ਼ਾਰ", "ਖੇਡ"], answer: 1, points: 10 },
  { q: "‘ਸਕੂਲ’ ਵਿੱਚ ਕੀ ਕਰਦੇ ਹਾਂ?", options: ["ਸੋਣਾ", "ਪੜ੍ਹਨਾ", "ਰੋਣਾ", "ਭੱਜਣਾ"], answer: 1, points: 10 },
  { q: "‘ਪਾਣੀ’ ਕਿਉਂ ਪੀਂਦੇ ਹਾਂ?", options: ["ਭੁੱਖ", "ਪਿਆਸ", "ਸੋਣਾ", "ਖੇਡ"], answer: 1, points: 10 },
  { q: "‘ਸੂਰਜ’ ਕਦੋਂ ਚੜ੍ਹਦਾ ਹੈ?", options: ["ਰਾਤ", "ਸਵੇਰ", "ਸ਼ਾਮ", "ਦੁਪਹਿਰ"], answer: 1, points: 10 },
  { q: "‘ਚੰਦ’ ਕਦੋਂ ਦਿਖਾਈ ਦਿੰਦਾ ਹੈ?", options: ["ਸਵੇਰ", "ਦੁਪਹਿਰ", "ਸ਼ਾਮ", "ਰਾਤ"], answer: 3, points: 10 },

  { q: "‘ਲਾਲ’ ਕਿਸ ਰੰਗ ਨੂੰ ਕਹਿੰਦੇ ਹਨ?", options: ["Red", "Blue", "Green", "Black"], answer: 0, points: 10 },
  { q: "‘ਹਰਾ’ ਕਿਸ ਰੰਗ ਨੂੰ ਕਹਿੰਦੇ ਹਨ?", options: ["Yellow", "Green", "Blue", "White"], answer: 1, points: 10 },
  { q: "‘ਨੀਲਾ’ ਕਿਸ ਰੰਗ ਨੂੰ ਕਹਿੰਦੇ ਹਨ?", options: ["Black", "Blue", "Red", "Pink"], answer: 1, points: 10 },

  { q: "‘ਬਿੱਲੀ’ ਕੀ ਹੈ?", options: ["ਜਾਨਵਰ", "ਪੰਛੀ", "ਫਲ", "ਵਸਤੂ"], answer: 0, points: 10 },
  { q: "‘ਪੰਛੀ’ ਕੀ ਕਰ ਸਕਦਾ ਹੈ?", options: ["ਤੈਰਨਾ", "ਉੱਡਣਾ", "ਰਿੰਗਣਾ", "ਦੌੜਣਾ"], answer: 1, points: 10 }
];

/* ---- Level 2 (Medium) : 20 ---- */
gameData.language.levels[2].questions = [
  { q: "‘ਖੁਸ਼ੀ’ ਦਾ ਉਲਟ ਕੀ ਹੈ?", options: ["ਦੁੱਖ", "ਹਾਸਾ", "ਮੌਜ", "ਮਜ਼ਾ"], answer: 0, points: 15 },
  { q: "‘ਵੱਡਾ’ ਦਾ ਉਲਟ ਕੀ ਹੈ?", options: ["ਛੋਟਾ", "ਲੰਮਾ", "ਮੋਟਾ", "ਤੇਜ਼"], answer: 0, points: 15 },
  { q: "‘ਅੱਗੇ’ ਦਾ ਉਲਟ ਕੀ ਹੈ?", options: ["ਪਿੱਛੇ", "ਉੱਪਰ", "ਹੇਠਾਂ", "ਵਿਚਕਾਰ"], answer: 0, points: 15 },
  { q: "‘ਰਾਤ’ ਦਾ ਉਲਟ ਕੀ ਹੈ?", options: ["ਸਵੇਰ", "ਸ਼ਾਮ", "ਦੁਪਹਿਰ", "ਦਿਨ"], answer: 3, points: 15 },
  { q: "‘ਸੱਚ’ ਦਾ ਉਲਟ ਕੀ ਹੈ?", options: ["ਝੂਠ", "ਗਲਤ", "ਖਰਾਬ", "ਮੂਰਖ"], answer: 0, points: 15 },

  { q: "‘ਲੜਕਾ’ ਦਾ ਬਹੁਵਚਨ ਕੀ ਹੈ?", options: ["ਲੜਕੇ", "ਲੜਕਿਆਂ", "ਲੜਕਾ", "ਲੜਕੀਆਂ"], answer: 1, points: 15 },
  { q: "‘ਕਿਤਾਬ’ ਦਾ ਬਹੁਵਚਨ ਕੀ ਹੈ?", options: ["ਕਿਤਾਬਾਂ", "ਕਿਤਾਬੇ", "ਕਿਤਾਬੀ", "ਕਿਤਾਬ"], answer: 0, points: 15 },
  { q: "‘ਘਰ’ ਦਾ ਬਹੁਵਚਨ ਕੀ ਹੈ?", options: ["ਘਰ", "ਘਰਾਂ", "ਘਰੇ", "ਘਰੀਆਂ"], answer: 1, points: 15 },
  { q: "‘ਬੱਚਾ’ ਦਾ ਬਹੁਵਚਨ ਕੀ ਹੈ?", options: ["ਬੱਚੇ", "ਬੱਚਿਆਂ", "ਬੱਚਾ", "ਬੱਚੀਆਂ"], answer: 1, points: 15 },
  { q: "‘ਫੁੱਲ’ ਦਾ ਬਹੁਵਚਨ ਕੀ ਹੈ?", options: ["ਫੁੱਲਾਂ", "ਫੁੱਲੇ", "ਫੁੱਲੀ", "ਫੁੱਲ"], answer: 0, points: 15 },

  { q: "‘ਸੂਰਜ’ ਕਿਸ ਵਰਗ ਵਿੱਚ ਆਉਂਦਾ ਹੈ?", options: ["ਤਾਰਾ", "ਗ੍ਰਹਿ", "ਚੰਦ", "ਪਹਾੜ"], answer: 0, points: 15 },
  { q: "‘ਚੰਦ’ ਕਿਸ ਵਰਗ ਵਿੱਚ ਆਉਂਦਾ ਹੈ?", options: ["ਤਾਰਾ", "ਗ੍ਰਹਿ", "ਉਪਗ੍ਰਹਿ", "ਪਹਾੜ"], answer: 2, points: 15 },
  { q: "‘ਪਾਣੀ’ ਕਿਸ ਲਈ ਲੋੜੀਂਦਾ ਹੈ?", options: ["ਜੀਵਨ", "ਖੇਡ", "ਰੋਸ਼ਨੀ", "ਸੋਣਾ"], answer: 0, points: 15 },
  { q: "‘ਹਵਾ’ ਕਿਸ ਲਈ ਲੋੜੀਂਦੀ ਹੈ?", options: ["ਜੀਵਨ", "ਸੋਣਾ", "ਖੇਡ", "ਲਿਖਣਾ"], answer: 0, points: 15 },
  { q: "‘ਅੱਗ’ ਕਿਸ ਲਈ ਵਰਤੀ ਜਾਂਦੀ ਹੈ?", options: ["ਪਕਾਉਣਾ", "ਪੜ੍ਹਨਾ", "ਲਿਖਣਾ", "ਖੇਡਣਾ"], answer: 0, points: 15 },

  { q: "‘ਕਿਤਾਬ’ ਨਾਲ ਕੀ ਕਰਦੇ ਹਾਂ?", options: ["ਪੜ੍ਹਦੇ", "ਖਾਂਦੇ", "ਪੀਂਦੇ", "ਸੋਣਦੇ"], answer: 0, points: 15 },
  { q: "‘ਕਲਮ’ ਨਾਲ ਕੀ ਕਰਦੇ ਹਾਂ?", options: ["ਲਿਖਦੇ", "ਖਾਂਦੇ", "ਸੋਣਦੇ", "ਪੀਂਦੇ"], answer: 0, points: 15 },
  { q: "‘ਚਾਕੂ’ ਨਾਲ ਕੀ ਕਰਦੇ ਹਾਂ?", options: ["ਕੱਟਦੇ", "ਲਿਖਦੇ", "ਖੇਡਦੇ", "ਪੀਂਦੇ"], answer: 0, points: 15 },
  { q: "‘ਘੜੀ’ ਨਾਲ ਕੀ ਕਰਦੇ ਹਾਂ?", options: ["ਸਮਾਂ ਵੇਖਦੇ", "ਖਾਂਦੇ", "ਲਿਖਦੇ", "ਸੋਣਦੇ"], answer: 0, points: 15 },
  { q: "‘ਚਸ਼ਮਾ’ ਕਿਉਂ ਪਾਂਦੇ ਹਾਂ?", options: ["ਵੇਖਣ ਲਈ", "ਖੇਡਣ ਲਈ", "ਸੋਣ ਲਈ", "ਖਾਣ ਲਈ"], answer: 0, points: 15 }
];

/* ---- Level 3 (Hard) : 15 ---- */
gameData.language.levels[3].questions = [
  { q: "‘ਸੱਚ’ ਦਾ ਸਮਾਨਾਰਥਕ ਕੀ ਹੈ?", options: ["ਝੂਠ", "ਅਸਲੀ", "ਖਰਾਬ", "ਛੋਟਾ"], answer: 1, points: 20 },
  { q: "‘ਦੁੱਖ’ ਦਾ ਸਮਾਨਾਰਥਕ ਕੀ ਹੈ?", options: ["ਖੁਸ਼ੀ", "ਪੀੜਾ", "ਮੌਜ", "ਹਾਸਾ"], answer: 1, points: 20 },
  { q: "‘ਬੁੱਧੀਮਾਨ’ ਦਾ ਸਮਾਨਾਰਥਕ ਕੀ ਹੈ?", options: ["ਮੂਰਖ", "ਸਿਆਣਾ", "ਕਮਜ਼ੋਰ", "ਛੋਟਾ"], answer: 1, points: 20 },
  { q: "‘ਸੁੰਦਰ’ ਦਾ ਸਮਾਨਾਰਥਕ ਕੀ ਹੈ?", options: ["ਕੁਰੂਪ", "ਸੋਹਣਾ", "ਮੋਟਾ", "ਧੀਮਾ"], answer: 1, points: 20 },
  { q: "‘ਵੀਰ’ ਦਾ ਸਮਾਨਾਰਥਕ ਕੀ ਹੈ?", options: ["ਡਰਪੋਕ", "ਬਹਾਦੁਰ", "ਕਮਜ਼ੋਰ", "ਚਾਲਾਕ"], answer: 1, points: 20 },

  { q: "‘ਅੰਧੇਰਾ’ ਦਾ ਵਿਰੋਧੀ ਕੀ ਹੈ?", options: ["ਕਾਲਾ", "ਚਾਨਣ", "ਰਾਤ", "ਧੂੰਆ"], answer: 1, points: 20 },
  { q: "‘ਧਨਵਾਨ’ ਦਾ ਵਿਰੋਧੀ ਕੀ ਹੈ?", options: ["ਅਮੀਰ", "ਗਰੀਬ", "ਸਿਆਣਾ", "ਤੇਜ਼"], answer: 1, points: 20 },
  { q: "‘ਗਰਮ’ ਦਾ ਵਿਰੋਧੀ ਕੀ ਹੈ?", options: ["ਠੰਡਾ", "ਨਰਮ", "ਸਖ਼ਤ", "ਹੌਲੀ"], answer: 0, points: 20 },
  { q: "‘ਲੰਮਾ’ ਦਾ ਵਿਰੋਧੀ ਕੀ ਹੈ?", options: ["ਉੱਚਾ", "ਛੋਟਾ", "ਮੋਟਾ", "ਪਤਲਾ"], answer: 1, points: 20 },
  { q: "‘ਸਾਫ਼’ ਦਾ ਵਿਰੋਧੀ ਕੀ ਹੈ?", options: ["ਗੰਦਾ", "ਸੁੰਦਰ", "ਸੋਹਣਾ", "ਨਵਾਂ"], answer: 0, points: 20 },

  { q: "‘ਵਿਦਿਆ’ ਦਾ ਅਰਥ ਕੀ ਹੈ?", options: ["ਦੌਲਤ", "ਗਿਆਨ", "ਸਮਾਂ", "ਮਿਹਨਤ"], answer: 1, points: 20 },
  { q: "‘ਕਰਮ’ ਦਾ ਅਰਥ ਕੀ ਹੈ?", options: ["ਕੰਮ", "ਸੋਚ", "ਡਰ", "ਖੇਡ"], answer: 0, points: 20 },
  { q: "‘ਪ੍ਰੇਮ’ ਦਾ ਅਰਥ ਕੀ ਹੈ?", options: ["ਨਫ਼ਰਤ", "ਮੋਹੱਬਤ", "ਡਰ", "ਦੁੱਖ"], answer: 1, points: 20 },
  { q: "‘ਧੀਰਜ’ ਦਾ ਅਰਥ ਕੀ ਹੈ?", options: ["ਘਬਰਾਹਟ", "ਸਬਰ", "ਗੁੱਸਾ", "ਜਲਦੀ"], answer: 1, points: 20 },
  { q: "‘ਸਾਹਸ’ ਦਾ ਅਰਥ ਕੀ ਹੈ?", options: ["ਡਰ", "ਹਿੰਮਤ", "ਕਮਜ਼ੋਰੀ", "ਥਕਾਵਟ"], answer: 1, points: 20 }
];
