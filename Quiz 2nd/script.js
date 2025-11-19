
/* --- DOM references --- */
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-quiz");

const questionText = document.getElementById("question-text");
const answerContainer = document.getElementById("answer-container");

const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-question");
const scoreSpan = document.getElementById("score");

const progressbar = document.getElementById("progress");

const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");

/* ---Data: questions --- */
const quizQuestion = [
  {
    question: "What is the capital city of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false }
    ]
  },

  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false }
    ]
  },

  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false }
    ]
  },

  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true }
    ]
  },

  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
      { text: "Gd", correct: false }
    ]
  },

  {
    question: "Which country invented pizza?",
    answers: [
      { text: "France", correct: false },
      { text: "Italy", correct: true },
      { text: "Greece", correct: false },
      { text: "Spain", correct: false }
    ]
  },

  {
    question: "What gas do plants absorb from the atmosphere?",
    answers: [
      { text: "Oxygen", correct: false },
      { text: "Carbon Dioxide", correct: true },
      { text: "Nitrogen", correct: false },
      { text: "Helium", correct: false }
    ]
  },

  {
    question: "Who painted the Mona Lisa?",
    answers: [
      { text: "Vincent van Gogh", correct: false },
      { text: "Leonardo da Vinci", correct: true },
      { text: "Pablo Picasso", correct: false },
      { text: "Claude Monet", correct: false }
    ]
  },

  {
    question: "How many continents are there on Earth?",
    answers: [
      { text: "5", correct: false },
      { text: "6", correct: false },
      { text: "7", correct: true },
      { text: "8", correct: false }
    ]
  },

  {
    question: "What is the hardest natural substance on Earth?",
    answers: [
      { text: "Gold", correct: false },
      { text: "Iron", correct: false },
      { text: "Diamond", correct: true },
      { text: "Platinum", correct: false }
    ]
  }
];

/* --- State --- */
let currentQuestionIndex = 0;
let score = 0;
let answerDisabled = false;


/* ---UI values--- */
totalQuestionSpan.textContent = quizQuestion.length;
maxScoreSpan.textContent = quizQuestion.length;
scoreSpan.textContent = 0;

/* --- Event Listeners */
startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", restartQuiz)
/* --- Functions */
function startQuiz(){
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = score;

  // switch screens
  startScreen.classList.remove("active");
  resultScreen.classList.remove("active");
  quizScreen.classList.add("active")

  showQuestion();
}

function showQuestion(){
  answerDisabled = false;
  const quiz = quizQuestion[currentQuestionIndex];

  // update questions counters and progress bar
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  const percent = ((currentQuestionIndex + 1) / quizQuestion.length) * 100;
  progressbar.style.width = percent + '%';

  questionText.textContent = quiz.question;

  answerContainer.innerHTML = "";

  quiz.answers.forEach(ans => {
const btn = document.createElement("button");
btn.type = "button";
btn.className = "answer-btn";
btn.textContent = ans.text

// store correctness
btn.dataset.correct = ans.correct;

// accessibility
btn.setAttribute("role", "listitem");

btn.addEventListener("click", selectAnswer);
answerContainer.appendChild(btn);
  });
}


function selectAnswer(e){
  if (answerDisabled) return;
  answerDisabled = true;
  
  const selected = e.currentTarget;
  const isCorrect = selected.dataset.correct === "true";

  // reveal answer are correct
  Array.from(answerContainer.children).forEach(btn => {
    if (btn.dataset.correct === "true") {
      btn.classList.add("correct")
    }
  });

  if (!isCorrect) {
    selected.classList.add("inCorrect");
  } else {
    score++;
    scoreSpan.textContent = score;
  }
  
  // wait 
  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestion.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 900);
}

function showResults(){
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  const percent = Math.round((score / quizQuestion.length) * 100);
  if (percent === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";
  } else if (percent >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percent >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percent >= 40) {
    resultMessage.textContent = "Not bad — try again to improve!";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}

function restartQuiz(){
  resultScreen.classList.remove("active");
  startScreen.classList.add("active");

  progressbar.style.width = "0%";
}
