
const quizStore = [
  {
    q: "Which device is mainly used to input text into a computer?",
    a: ["Monitor", "Mouse", "Keyboard", "Printer"],
    correct: 2
  },
  {
    q: "Which one is a web browser?",
    a: ["Windows", "Linux", "Google Chrome", "Android"],
    correct: 2
  },
  {
    q: "Which language is primarily used for styling web pages?",
    a: ["HTML", "Java", "CSS", "Python"],
    correct: 2
  },
  {
    q: "What does CPU stand for?",
    a: [
      "Central Processing Unit",
      "Computer Power Unit",
      "Central Program Utility",
      "Control Processing User"
    ],
    correct: 0
  }
];

/* DOM Elements */
const btnStart = document.querySelector("#startQuizBtn");
const txtQuestion = document.querySelector("#quizQuestion");
const boxOptions = document.querySelector("#optionList");
const txtTimer = document.querySelector("#timeRemaining");

/* Quiz State */
let index = 0;
let score = 0;
let secondsLeft = 30;
let timerRef = null;

/* Start Event */
btnStart.addEventListener("click", startQuiz);

/* Start Quiz */
function startQuiz() {
  btnStart.style.display = "none";
  loadQuestion();
  startTimer();
}

/* Load Question */
function loadQuestion() {
  boxOptions.innerHTML = "";

  const currentQ = quizStore[index];
  txtQuestion.textContent = currentQ.q;

  currentQ.a.forEach((optionText, optionIndex) => {
    const optionBtn = document.createElement("button");
    optionBtn.textContent = optionText;

    optionBtn.addEventListener("click", () => checkAnswer(optionIndex));
    boxOptions.appendChild(optionBtn);
  });
}

/* Check Answer */
function checkAnswer(selectedIndex) {
  if (selectedIndex === quizStore[index].correct) {
    score++;
  }

  index++;

  index < quizStore.length ? loadQuestion() : finishQuiz();
}

/* Timer */
function startTimer() {
  txtTimer.textContent = secondsLeft;

  timerRef = setInterval(() => {
    secondsLeft--;
    txtTimer.textContent = secondsLeft;

    if (secondsLeft <= 0) {
      finishQuiz();
    }
  }, 1000);
}

/* Finish Quiz */
function finishQuiz() {
  clearInterval(timerRef);

  const percentage = Math.round((score / quizStore.length) * 100);

  document.querySelector(".question-area").innerHTML = `
    <h2>Quiz Completed 🎯</h2>
    <p>Total Questions: ${quizStore.length}</p>
    <p>Correct Answers: ${score}</p>
    <p>Your Score: <strong>${percentage}%</strong></p>
  `;
}
