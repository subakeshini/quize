const questions = [
  {
    question: "What is the capital of France?",
    options: ["Paris", "London", "Berlin", "Rome"],
    answer: "Paris"
  },
  {
    question: "Which language runs in the browser?",
    options: ["Python", "Java", "C++", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "2 + 2 = ?",
    options: ["3", "4", "22", "5"],
    answer: "4"
  }
];

let currentQuestionIndex = parseInt(sessionStorage.getItem('currentQuestionIndex')) || 0;
let answers = JSON.parse(sessionStorage.getItem('answers')) || [];

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('nextBtn');
const resultEl = document.getElementById('result');
const scoreList = document.getElementById('scoreList');
const resetBtn = document.getElementById('resetBtn');

function loadQuestion() {
  if (currentQuestionIndex >= questions.length) {
    showResult();
    return;
  }

  const q = questions[currentQuestionIndex];
  questionEl.textContent = `Q${currentQuestionIndex + 1}: ${q.question}`;
  optionsEl.innerHTML = "";

  q.options.forEach(option => {
    const optionBtn = document.createElement('button');
    optionBtn.textContent = option;
    optionBtn.classList.add('option');
    optionBtn.addEventListener('click', () => {
      answers[currentQuestionIndex] = option;
      sessionStorage.setItem('answers', JSON.stringify(answers));
    });

    // Highlight selected answer (if already selected)
    if (answers[currentQuestionIndex] === option) {
      optionBtn.style.backgroundColor = '#d3ffd3';
    }

    optionsEl.appendChild(optionBtn);
  });
}

function showResult() {
  let score = 0;
  answers.forEach((ans, idx) => {
    if (ans === questions[idx].answer) score++;
  });

  const username = prompt("Enter your name for the leaderboard:") || "Anonymous";

  const leaderboard = JSON.parse(localStorage.getItem('leaderboard')) || [];
  leaderboard.push({ name: username, score });
  localStorage.setItem('leaderboard', JSON.stringify(leaderboard));

  resultEl.style.display = 'block';
  resultEl.textContent = `You scored ${score}/${questions.length}`;

  questionEl.style.display = 'none';
  optionsEl.style.display = 'none';
  nextBtn.style.display = 'none';

  renderLeaderboard();
}

function renderLeaderboard() {
  const leaderboard = JSON.parse(localStorage.getItem('leaderboard')) || [];
  scoreList.innerHTML = '';

  leaderboard.forEach(entry => {
    const li = document.createElement('li');
    li.textContent = `${entry.name}: ${entry.score}`;
    scoreList.appendChild(li);
  });
}

nextBtn.addEventListener('click', () => {
  if (typeof answers[currentQuestionIndex] === 'undefined') {
    alert("Please select an answer before continuing.");
    return;
  }

  currentQuestionIndex++;
  sessionStorage.setItem('currentQuestionIndex', currentQuestionIndex);
  loadQuestion();
});

resetBtn.addEventListener('click', () => {
  sessionStorage.clear();
  localStorage.removeItem('leaderboard');
  location.reload();
});

// Initial load
loadQuestion();
renderLeaderboard();
