const questions = [
  {
    category: "science",
    question: "What is the chemical symbol for gold?",  
    options: ["Au", "Ag", "Gd", "Go"],
    answer: 0
  },
  {
    category: "geography",
    question: "What is the capital of Australia?",
    options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],  
    answer: 2
  },
  {
    category: "history",
    question: "In which year did the Titanic sink?",
    options: ["1910", "1912", "1915", "1918"],
    answer: 1  
  },
  {
    category: "pop culture",
    question: "Which artist painted the Mona Lisa?",
    options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"],
    answer: 2
  },  
  {
    category: "science",
    question: "How many planets are in our solar system?",
    options: ["7", "8", "9", "10"],
    answer: 1
  },
  {  
    category: "literature",
    question: "Who wrote Romeo and Juliet?",
    options: ["Charles Dickens", "Jane Austen", "William Shakespeare", "Mark Twain"],
    answer: 2
  },
  {
    category: "geography",  
    question: "Which ocean is the largest by surface area?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    answer: 3
  },
  {
    category: "science",
    question: "What is the hardest natural substance on Earth?",  
    options: ["Gold", "Iron", "Diamond", "Quartz"],
    answer: 2
  },
  {
    category: "history",
    question: "Who was the first president of the United States?",
    options: ["Thomas Jefferson", "Abraham Lincoln", "George Washington", "John Adams"],  
    answer: 2
  },
  {
    category: "technology",
    question: "What does CPU stand for?",
    options: ["Central Processing Unit", "Computer Personal Unit", "Central Processor Utility", "Central Peripheral Unit"],
    answer: 0  
  }
];
let currentQuestionIndex = 0;
let score = 0;
let answered = false;
const questionCategory = document.getElementById("question-category");
const questionNumber = document.getElementById("question-number");  
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options-list");
const nextBtn = document.getElementById("next-btn");
const quizCard = document.getElementById("quiz-card");
const resultsCard = document.getElementById("results-card");
const finalScore = document.getElementById("final-score");
const totalQuestions = document.getElementById("total-questions");  
const restartBtn = document.getElementById("restart-btn");
const themeToggle = document.getElementById("theme-toggle");
function loadQuestion() {
  answered = false;
  nextBtn.disabled = true;
  const current = questions[currentQuestionIndex];
  questionCategory.textContent = current.category;  
  questionNumber.textContent = (currentQuestionIndex + 1) + " / " + questions.length;
  questionText.textContent = current.question;
  optionsList.innerHTML = "";
  current.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";  
    btn.textContent = option;
    btn.addEventListener("click", () => selectOption(index, btn));
    optionsList.appendChild(btn);
  });
}
function selectOption(index, btn) {
  if (answered) {  
    return;
  }
  answered = true;
  const current = questions[currentQuestionIndex];
  const buttons = optionsList.querySelectorAll("button");
  buttons.forEach((b, i) => {
    if (i === current.answer) {  
      b.classList.add("correct");
    } else if (i === index) {
      b.classList.add("incorrect");
    }
    b.disabled = true;
  });
  if (index === current.answer) {  
    score++;
  }
  nextBtn.disabled = false;
}
nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {  
    loadQuestion();
  } else {
    showResults();
  }
});
function showResults() {
  quizCard.classList.add("hidden");  
  resultsCard.classList.remove("hidden");
  finalScore.textContent = score;
  totalQuestions.textContent = questions.length;
}
restartBtn.addEventListener(
  "click",
  () => {  
    currentQuestionIndex = 0;
    score = 0;
    resultsCard.classList.add("hidden");
    quizCard.classList.remove("hidden");
    loadQuestion();
  }
);  
themeToggle.addEventListener("click", () => {
  const root = document.documentElement;
  const currentTheme = root.getAttribute("data-theme");
  if (currentTheme === "dark") {
    root.setAttribute("data-theme", "light");
  } else {
    root.setAttribute("data-theme", "dark");  
  }
});
totalQuestions.textContent = questions.length;
loadQuestion();


