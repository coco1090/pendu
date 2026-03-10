const questions = [
  { q: "Quelle est la capitale de l'Espagne ?", answers: ["Madrid", "Barcelone", "Séville", "Valence"], correct: 0 },
  { q: "En quelle année a eu lieu la Révolution française ?", answers: ["1789", "1799", "1776", "1804"], correct: 0 },
  { q: "Quel est le plus grand océan du monde ?", answers: ["Pacifique", "Atlantique", "Indien", "Arctique"], correct: 0 },
  { q: "Qui a peint la Joconde ?", answers: ["Léonard de Vinci", "Picasso", "Van Gogh", "Monet"], correct: 0 },
  { q: "Combien de continents y a-t-il sur Terre ?", answers: ["7", "5", "6", "8"], correct: 0 },
  { q: "Quel est l'élément chimique de symbole 'O' ?", answers: ["Oxygène", "Or", "Osmium", "Ozone"], correct: 0 },
  { q: "Quelle planète est surnommée la planète rouge ?", answers: ["Mars", "Vénus", "Jupiter", "Saturne"], correct: 0 },
  { q: "Combien de touches a un piano standard ?", answers: ["88", "76", "61", "100"], correct: 0 },
  { q: "Quel pays a inventé les pâtes ?", answers: ["Chine", "Italie", "Grèce", "France"], correct: 0 },
  { q: "Quelle est la vitesse de la lumière ?", answers: ["300 000 km/s", "150 000 km/s", "500 000 km/s", "200 000 km/s"], correct: 0 }
];

let currentQuestion = 0;
let score = 0;

const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const currentQEl = document.getElementById('current-q');
const scoreEl = document.getElementById('score');
const progressEl = document.getElementById('progress');

const finalScoreEl = document.getElementById('final-score');
const resultTextEl = document.getElementById('result-text');
const resultMessageEl = document.getElementById('result-message');

startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', () => {
  currentQuestion = 0;
  score = 0;
  startQuiz();
});

function startQuiz() {
  welcomeScreen.classList.remove('active');
  resultScreen.classList.remove('active');
  quizScreen.classList.add('active');
  loadQuestion();
}

function loadQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.q;
  currentQEl.textContent = currentQuestion + 1;
  scoreEl.textContent = score;
  progressEl.style.width = ((currentQuestion + 1) / questions.length * 100) + '%';

  answersEl.innerHTML = '';
  q.answers.forEach((answer, index) => {
    const btn = document.createElement('button');
    btn.className = 'answer-btn';
    btn.textContent = answer;
    btn.addEventListener('click', () => selectAnswer(index));
    answersEl.appendChild(btn);
  });
}

function selectAnswer(index) {
  const q = questions[currentQuestion];
  const buttons = document.querySelectorAll('.answer-btn');

  buttons.forEach(btn => btn.style.pointerEvents = 'none');

  if (index === q.correct) {
    buttons[index].classList.add('correct');
    score++;
    scoreEl.textContent = score;
  } else {
    buttons[index].classList.add('wrong');
    buttons[q.correct].classList.add('correct');
  }

  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
      loadQuestion();
    } else {
      showResults();
    }
  }, 1500);
}

function showResults() {
  quizScreen.classList.remove('active');
  resultScreen.classList.add('active');

  finalScoreEl.textContent = `${score}/10`;

  if (score === 10) {
    resultTextEl.textContent = '🏆 Parfait !';
    resultMessageEl.textContent = 'Score impeccable ! Vous êtes un expert !';
  } else if (score >= 7) {
    resultTextEl.textContent = '🎉 Excellent !';
    resultMessageEl.textContent = 'Très bon score, félicitations !';
  } else if (score >= 5) {
    resultTextEl.textContent = '👍 Bien joué !';
    resultMessageEl.textContent = 'Pas mal, mais vous pouvez faire mieux !';
  } else {
    resultTextEl.textContent = '💪 À améliorer';
    resultMessageEl.textContent = 'Réessayez pour améliorer votre score !';
  }
}

console.log('✅ Quiz chargé');
