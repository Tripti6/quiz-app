
const questionBank = [
  {
    quesText: "Which city serves as the capital of France?",
    optionList: ["Madrid", "Paris", "Lisbon", "Vienna"],
    correctOption: "Paris"
  },
  {
    quesText: "Mars is commonly referred to as which planet?",
    optionList: ["Gas Giant", "Blue Planet", "Red Planet", "Ice Planet"],
    correctOption: "Red Planet"
  },
  {
    quesText: "Which symbol is used to represent Gold in chemistry?",
    optionList: ["Fe", "Cu", "Au", "Ag"],
    correctOption: "Au"
  }
];

// DOM Elements
const startQuizBtn = document.querySelector("#startQuizBtn");
const questionBox = document.querySelector("#quizQuestion");
const optionsBox = document.querySelector("#optionList");
const timerBox = document.querySelector("#timeRemaining");

// Quiz State
let quesIndex = 0;
let rightAnswers = 0;
let totalTime = 30;
let timerId;

// Start Quiz
startQuizBtn.addEventListener("click", startQuiz);

function startQuiz() {
  startQuizBtn.style.display = "none";
  loadNextQuestion();
  startTimer();
}

// Load Question
function loadNextQuestion() {
  const currentQ = questionBank[quesIndex];
  questionBox.textContent = currentQ.quesText;
  optionsBox.innerHTML = "";

  currentQ.optionList.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.addEventListener("click", () => checkUserAnswer(opt));
    optionsBox.appendChild(btn);
  });
}

// Check Answer
function checkUserAnswer(selectedOpt) {
  if (selectedOpt === questionBank[quesIndex].correctOption) {
    rightAnswers++;
  }

  quesIndex++;

  quesIndex < questionBank.length
    ? loadNextQuestion()
    : endQuiz();
}

// Timer
function startTimer() {
  timerBox.textContent = totalTime;

  timerId = setInterval(() => {
    totalTime--;
    timerBox.textContent = totalTime;

    if (totalTime <= 0) {
      endQuiz();
    }
  }, 1000);
}

// End Quiz
function endQuiz() {
  clearInterval(timerId);

  const scorePercent = Math.round(
    (rightAnswers / questionBank.length) * 100
  );

  document.querySelector(".question-area").innerHTML = `
    <h2>Quiz Finished ✅</h2>
    <p>Correct Answers: ${rightAnswers}</p>
    <p>Your Score: ${scorePercent}%</p>
  `;
}
