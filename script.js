// Quiz questions are stored as JavaScript objects so they are easy to edit.
const questions = [
  {
    category: "WEB DEVELOPMENT",
    question: "Which language is used to structure the content of a web page?",
    options: ["CSS", "HTML", "Python", "SQL"],
    answer: 1
  },
  {
    category: "JAVASCRIPT",
    question: "Which keyword declares a block-scoped variable that can be reassigned?",
    options: ["const", "static", "let", "define"],
    answer: 2
  },
  {
    category: "CSS",
    question: "Which CSS layout system is designed for arranging items in rows and columns?",
    options: ["Grid", "Float", "Inline", "Position"],
    answer: 0
  },
  {
    category: "PROGRAMMING",
    question: "What does DOM stand for in web development?",
    options: ["Data Object Method", "Document Object Model", "Digital Ordinance Model", "Document Oriented Mode"],
    answer: 1
  },
  {
    category: "WEB BASICS",
    question: "Which HTML element is used to create a hyperlink?",
    options: ["<link>", "<href>", "<a>", "<url>"],
    answer: 2
  },
  {
    category: "JAVASCRIPT",
    question: "Which method selects an element using its CSS selector?",
    options: ["getElement()", "querySelector()", "selectCSS()", "findElement()"],
    answer: 1
  },
  {
    category: "WEB STORAGE",
    question: "Which browser storage option keeps data even after the browser is closed?",
    options: ["sessionStorage", "Temporary variables", "localStorage", "Event storage"],
    answer: 2
  },
  {
    category: "ACCESSIBILITY",
    question: "What is the purpose of the alt attribute on an image?",
    options: ["To change image size", "To provide alternative text", "To add a border", "To centre the image"],
    answer: 1
  }
];

const introScreen = document.getElementById("introScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const startButton = document.getElementById("startButton");
const restartButton = document.getElementById("restartButton");
const nextButton = document.getElementById("nextButton");
const questionCounter = document.getElementById("questionCounter");
const progressTrack = document.getElementById("progressTrack");
const progressFill = document.getElementById("progressFill");
const questionCategory = document.getElementById("questionCategory");
const questionText = document.getElementById("questionText");
const optionsList = document.getElementById("optionsList");
const selectionNote = document.getElementById("selectionNote");

let currentQuestion = 0;
let selectedAnswer = null;
let score = 0;

function showScreen(screen) {
  [introScreen, quizScreen, resultScreen].forEach(item => item.classList.add("hidden"));
  screen.classList.remove("hidden");
}

function startQuiz() {
  currentQuestion = 0;
  selectedAnswer = null;
  score = 0;
  showScreen(quizScreen);
  renderQuestion();
}

function renderQuestion() {
  const question = questions[currentQuestion];
  selectedAnswer = null;

  questionCounter.textContent = `QUESTION ${String(currentQuestion + 1).padStart(2, "0")} / ${String(questions.length).padStart(2, "0")}`;
  progressFill.style.width = `${(currentQuestion / questions.length) * 100}%`;
  progressTrack.setAttribute("aria-valuemax", String(questions.length));
  progressTrack.setAttribute("aria-valuenow", String(currentQuestion));
  questionCategory.textContent = question.category;
  questionText.textContent = question.question;
  selectionNote.textContent = "Select an option to unlock the next step.";
  nextButton.disabled = true;
  nextButton.innerHTML = currentQuestion === questions.length - 1
    ? 'Finish quiz <span>✓</span>'
    : 'Next question <span>→</span>';

  optionsList.innerHTML = "";
  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-button";
    button.innerHTML = `<span class="option-key">${String.fromCharCode(65 + index)}</span><span></span>`;
    button.querySelector("span:last-child").textContent = option;
    button.addEventListener("click", () => selectAnswer(index));
    optionsList.appendChild(button);
  });
}

function selectAnswer(index) {
  selectedAnswer = index;
  const buttons = optionsList.querySelectorAll(".option-button");
  buttons.forEach((button, buttonIndex) => {
    button.classList.toggle("selected", buttonIndex === index);
    button.setAttribute("aria-pressed", String(buttonIndex === index));
  });
  nextButton.disabled = false;
  selectionNote.textContent = `Option ${String.fromCharCode(65 + index)} selected. Ready to continue.`;
}

function goToNext() {
  // Do not allow a question to be skipped without an answer.
  if (selectedAnswer === null) {
    selectionNote.textContent = "Please select an answer before continuing.";
    return;
  }

  if (selectedAnswer === questions[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;
  if (currentQuestion < questions.length) {
    renderQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  showScreen(resultScreen);
  const total = questions.length;
  const percentage = Math.round((score / total) * 100);
  const incorrect = total - score;

  document.getElementById("scoreValue").textContent = `${score}/${total}`;
  document.getElementById("correctValue").textContent = score;
  document.getElementById("incorrectValue").textContent = incorrect;
  document.getElementById("percentageValue").textContent = `${percentage}%`;
  document.getElementById("scoreRing").style.setProperty("--score-angle", `${percentage * 3.6}deg`);

  let heading;
  let copy;
  let icon;
  if (percentage >= 80) {
    heading = "Brilliant work!";
    copy = "You've got a strong grasp of these web development basics.";
    icon = "✦";
  } else if (percentage >= 50) {
    heading = "Good effort!";
    copy = "You're making progress. Review what you missed and give it another go.";
    icon = "✧";
  } else {
    heading = "Keep learning!";
    copy = "Every expert starts somewhere. Try again and watch your score improve.";
    icon = "↗";
  }

  document.getElementById("resultHeading").textContent = heading;
  document.getElementById("resultCopy").textContent = copy;
  document.getElementById("resultIcon").textContent = icon;
}

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", startQuiz);
nextButton.addEventListener("click", goToNext);
