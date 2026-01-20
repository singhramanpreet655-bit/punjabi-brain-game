/* ===============================
   GLOBAL GAME STATE
================================ */
document.addEventListener("DOMContentLoaded", () => {
const scorePopup = document.getElementById("scorePopup");

let score = 0;
let lives = 3;
let streak = 0;
let timer = null;
let timeLeft = 0;
let isPaused = false;
let pausedThisQuestion = false;
let combo = 1;



let questionPool = [];
let currentQuestion = null;
let currentCategory = null;
let currentLevel = 1;

/* ===============================
   DOM ELEMENTS
================================ */

const screens = {
  home: document.getElementById("homeScreen"),
  category: document.getElementById("categoryScreen"),
  game: document.getElementById("gameScreen"),
  result: document.getElementById("resultScreen")
};

const startGameBtn = document.getElementById("startGameBtn");
const backToHomeBtn = document.getElementById("backToHomeBtn");

const livesEl = document.getElementById("lives");
const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");
const streakEl = document.getElementById("streak");
const levelEl = document.getElementById("level");
const categoryNameEl = document.getElementById("categoryName");

const questionTextEl = document.getElementById("questionText");
const optionButtons = document.querySelectorAll(".option-btn");

const resultTitleEl = document.getElementById("resultTitle");
const finalScoreEl = document.getElementById("finalScore");
const comboEl = document.getElementById("combo");

const finalStreakEl = document.getElementById("finalStreak");
const finalLevelEl = document.getElementById("finalLevel");

const pauseBtn = document.getElementById("pauseBtn");
const exitGameBtn = document.getElementById("exitGameBtn");
const playAgainBtn = document.getElementById("playAgainBtn");
const backToCategoryBtn = document.getElementById("backToCategoryBtn");
const backToHomeFromResultBtn = document.getElementById("backToHomeFromResultBtn");
// AUDIO ELEMENTS (keep only once)


let isMuted = false;

function playSound(sound) {
  if (isMuted || !sound) return;
  sound.currentTime = 0;
  sound.play().catch(() => {});
}

const muteBtn = document.getElementById("muteBtn");

muteBtn.addEventListener("click", () => {
  isMuted = !isMuted;
  muteBtn.textContent = isMuted ? "🔇" : "🔊";
});

/* ===============================
   AUDIO (optional)
================================ */
const correctSound = document.getElementById("correctSound");
const wrongSound = document.getElementById("wrongSound");
const clickSound = document.getElementById("clickSound");
const gameOverSound = document.getElementById("gameOverSound");
const levelUpSound = document.getElementById("levelUpSound");


/* ===============================
   HIGH SCORE
================================ */

let bestScore = localStorage.getItem("punjabiGameBestScore") || 0;
const bestScoreEl = document.getElementById("highScore");


if (bestScoreEl) {
  bestScoreEl.textContent = bestScore;
}

/* ===============================
   SCREEN SYSTEM
================================ */
function showScreen(screenId) {
  const screens = document.querySelectorAll(".screen");
  screens.forEach(s => s.classList.remove("active"));

  const target = document.getElementById(screenId);
  if (!target) {
    console.error("Screen not found:", screenId);
    return;
  }
  target.classList.add("active");
}


function cleanGame() {
  clearInterval(timer);
  isPaused = false;
  if (pauseBtn) pauseBtn.textContent = "⏸ Pause";


}
function showScorePopup(total, base, bonus) {
  scorePopup.innerHTML = `
    +${total}
    <small>(${base} base + ${bonus} speed)</small>
  `;
  scorePopup.classList.add("show");

  setTimeout(() => {
    scorePopup.classList.remove("show");
  }, 800);
}
function updateStatusBar() {
  livesEl.textContent = lives;
  scoreEl.textContent = score;
  streakEl.textContent = streak;
  levelEl.textContent = currentLevel;
  if (comboEl) comboEl.textContent = "x" + combo;
}


function shuffleOptions(question) {
  // store correct answer value
  const correctValue = question.options[question.answer];

  // clone options
  let arr = [...question.options];

  // Fisher–Yates shuffle (true random)
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  // update question
  question.options = arr;
  question.answer = arr.indexOf(correctValue);
}


/* ===============================
   GAME RESET
================================ */

function resetGameState() {
  score = 0;
  lives = 3;
  streak = 0;
  currentLevel = 1;
  updateStatusBar();
combo = 1;
}

function updateStatusBar() {
  livesEl.textContent = lives;
  scoreEl.textContent = score;
  streakEl.textContent = streak;
  levelEl.textContent = currentLevel;
}

/* ===============================
   QUESTION POOL
================================ */

function buildQuestionPool() {
  const levelData = gameData[currentCategory].levels[currentLevel];
  questionPool = [...levelData.questions];

  for (let i = questionPool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [questionPool[i], questionPool[j]] = [questionPool[j], questionPool[i]];
  }
}

function loadQuestion() {
pausedThisQuestion = false;

  if (questionPool.length === 0) buildQuestionPool();

  currentQuestion = questionPool.pop();
  questionTextEl.textContent = currentQuestion.q;

  optionButtons.forEach((btn, i) => {
    btn.textContent = currentQuestion.options[i];
    btn.disabled = false;
    btn.classList.remove("correct", "wrong");
  });
}

/* ===============================
   TIMER
================================ */

function startTimer() {
  clearInterval(timer);
  timerEl.textContent = timeLeft;
  timerEl.classList.remove("danger");

  timer = setInterval(() => {
    if (!isPaused) {
      timeLeft--;
      timerEl.textContent = timeLeft;

      if (timeLeft <= 5) timerEl.classList.add("danger");

      if (timeLeft <= 0) {
        clearInterval(timer);
        handleWrongAnswer();
      }
    }
  }, 1000);
}

/* ===============================
   GAME FLOW
================================ */

function startLevel() {
  showScreen("gameScreen");

  const levelData = gameData[currentCategory].levels[currentLevel];

  categoryNameEl.textContent = gameData[currentCategory].name;
  levelEl.textContent = currentLevel;

  timeLeft = levelData.time;

  buildQuestionPool();
  loadQuestion();
  startTimer();
}

function checkAnswer(index, btn) {
if (isPaused) return;
  clearInterval(timer);
  optionButtons.forEach(b => b.disabled = true);
if (navigator.vibrate) {
  navigator.vibrate(index === currentQuestion.answer ? 50 : 150);
}

  const basePoints = currentQuestion.points;

  // Time bonus system
  let multiplier = 1;
  if (currentLevel === 2) multiplier = 2;
  if (currentLevel === 3) multiplier = 3;

  let timeBonus = 0;
if (!pausedThisQuestion) {
  timeBonus = Math.floor(timeLeft * multiplier);
}

const totalPoints = (basePoints + timeBonus) * combo;

  if (index === currentQuestion.answer) {
    btn.classList.add("correct");
    if (correctSound) correctSound.play();

    score += totalPoints;
    streak++;

if (streak >= 5) {
  combo = 3;
} else if (streak >= 3) {
  combo = 2;
} else {
  combo = 1;

}

    showScorePopup(
  totalPoints,
  basePoints,
  pausedThisQuestion ? 0 : timeBonus
);

  } else {
    btn.classList.add("wrong");
    optionButtons[currentQuestion.answer].classList.add("correct");
    if (wrongSound) wrongSound.play();

    streak = 0;
combo = 1;

    lives--;
  }

  updateStatusBar();

  // Level Up Logic
  if (score >= currentLevel * 200 && gameData[currentCategory].levels[currentLevel + 1]) {
    currentLevel++;
    if (levelUpSound) levelUpSound.play();
 alert("🎉 ਲੈਵਲ ਅੱਪ! ਤੁਸੀਂ ਹੁਣ ਲੈਵਲ " + currentLevel + " ਤੇ ਹੋ");

  }

  setTimeout(() => {
    if (lives <= 0) endGame(false);
    else nextQuestion();
  }, 800);
}


function nextQuestion() {
  const levelData = gameData[currentCategory].levels[currentLevel];
  timeLeft = levelData.time;
  loadQuestion();
  startTimer();
}

function handleWrongAnswer() {
  lives--;
combo = 1;
if (comboEl) {
  comboEl.classList.remove("combo-boost");
  void comboEl.offsetWidth;
  comboEl.classList.add("combo-boost");
}

  streak = 0;
  updateStatusBar();

  if (lives <= 0) endGame(false);
  else nextQuestion();
}
function endGame(win) {
  clearInterval(timer);
  showScreen("result");

  const resultScreen = document.getElementById("resultScreen");
  resultScreen.classList.remove("win", "lose");
  resultScreen.classList.add(win ? "win" : "lose");

  if (gameOverSound) gameOverSound.play();

  finalScoreEl.textContent = score;
  finalStreakEl.textContent = streak;
  finalLevelEl.textContent = currentLevel;

  if (score > bestScore) {
    bestScore = score;
    localStorage.setItem("punjabiGameBestScore", bestScore);
    if (bestScoreEl) bestScoreEl.textContent = bestScore;
    resultTitleEl.textContent = "🏆 New High Score!";
  } else {
    resultTitleEl.textContent = win ? "🎉 ਵਧਾਈਆਂ!" : "💔 Game Over";
  }
}


/* ===============================
   EVENTS
================================ */

if (startGameBtn) {
  startGameBtn.addEventListener("click", () => {
    if (clickSound) clickSound.play();
    showScreen("categoryScreen");
  });
}

document.querySelectorAll(".category-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (clickSound) clickSound.play();
    currentCategory = btn.dataset.category;
    resetGameState();
    startLevel();
  });
});

optionButtons.forEach((btn, i) => {
  btn.addEventListener("click", () => checkAnswer(i, btn));
});

if (pauseBtn) {
  pauseBtn.addEventListener("click", () => {
    isPaused = !isPaused;
    pausedThisQuestion = true;   // anti-cheat flag

    // Disable or enable answer buttons
    optionButtons.forEach(btn => {
      btn.disabled = isPaused;
    });

    pauseBtn.textContent = isPaused ? "▶ Resume" : "⏸ Pause";
  });
}



if (exitGameBtn) {
  exitGameBtn.addEventListener("click", () => showScreen("categoryScreen"));
}

if (playAgainBtn) {
  playAgainBtn.addEventListener("click", () => {
    resetGameState();
    startLevel();
  });
}

if (backToCategoryBtn) {
  backToCategoryBtn.addEventListener("click", () => {
    if (clickSound) clickSound.play();
    showScreen("categoryScreen");
  });
}

if (backToHomeFromResultBtn) {
  backToHomeFromResultBtn.addEventListener("click", () => {
    if (clickSound) clickSound.play();
    showScreen("homeScreen");
  });
}

if (backToHomeBtn) {
  backToHomeBtn.addEventListener("click", () => {
    if (clickSound) clickSound.play();
    showScreen("homeScreen");
  });
}



if (backToHomeFromResultBtn) {
  backToHomeFromResultBtn.addEventListener("click", () => showScreen("homeScreen"));
}
});
if (backToHomeBtn) {
  backToHomeBtn.addEventListener("click", () => {
    if (clickSound) clickSound.play();
    showScreen("homeScreen");
  });
}
