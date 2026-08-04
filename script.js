// ===== NAVBAR & HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Add shadow to navbar on scroll
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
  } else {
    navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
  }
});

// ===== TOAST NOTIFICATION =====
function showToast(message) {
  const toast = document.getElementById('questToast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== XP SYSTEM =====
let userXP = 0;
function addXP(amount) {
  userXP += amount;
  showToast(`🎉 +${amount} XP earned! Total XP: ${userXP}`);
}

// ===== QUESTS =====
document.querySelectorAll('.quest-card .btn-small').forEach(btn => {
  btn.addEventListener('click', () => {
    const quest = btn.getAttribute('data-quest');
    addXP(10);
    btn.textContent = '✅ In Progress';
    btn.disabled = true;
    btn.style.opacity = '0.7';
  });
});

// ===== DAILY CHALLENGE =====
const challenges = [
  { icon: '🚲', title: 'Ride a bike or walk instead of using a car', desc: 'Skip the car for one trip today and cut your carbon footprint.' },
  { icon: '🚿', title: 'Take a shorter shower today', desc: 'Reduce your water usage by taking a 5-minute shower.' },
  { icon: '💡', title: 'Turn off lights when not in use', desc: 'Save energy by switching off lights in empty rooms.' },
  { icon: '♻️', title: 'Sort your waste for recycling', desc: 'Separate recyclables from general waste today.' },
  { icon: '🌳', title: 'Plant a tree or a plant', desc: 'Add some green to your surroundings and help the planet.' },
  { icon: '🥤', title: 'Use a reusable water bottle', desc: 'Avoid single-use plastic bottles for the whole day.' },
  { icon: '📵', title: 'Unplug unused electronics', desc: 'Save standby power by unplugging chargers and devices.' },
  { icon: '🍃', title: 'Eat one plant-based meal', desc: 'Swap a meat dish for a plant-based option today.' }
];

// Date-based challenge (changes daily)
function getTodaysChallenge() {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
  return challenges[dayOfYear % challenges.length];
}

let currentChallengeIndex = 0;
let challengeStreak = 0;

// Load streak from localStorage
if (localStorage.getItem('ecoStreak')) {
  challengeStreak = parseInt(localStorage.getItem('ecoStreak'));
}

function loadChallenge() {
  const challenge = challenges[currentChallengeIndex];
  document.getElementById('challengeIcon').textContent = challenge.icon;
  document.getElementById('challengeTitle').textContent = challenge.title;
  document.getElementById('challengeDesc').textContent = challenge.desc;
  document.getElementById('challengeDate').textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  document.getElementById('streakCount').textContent = `${challengeStreak} days`;
}

// Initialize with today's challenge
loadChallenge();

// Complete challenge
document.getElementById('completeChallenge').addEventListener('click', () => {
  challengeStreak++;
  localStorage.setItem('ecoStreak', challengeStreak);
  document.getElementById('streakCount').textContent = `${challengeStreak} days`;
  addXP(50);
  currentChallengeIndex = (currentChallengeIndex + 1) % challenges.length;
  loadChallenge();
});

// Skip challenge
document.getElementById('skipChallenge').addEventListener('click', () => {
  currentChallengeIndex = (currentChallengeIndex + 1) % challenges.length;
  loadChallenge();
});

// ===== QUIZ =====
const quizQuestions = [
  {
    question: 'Which gas is the main greenhouse gas emitted by human activities?',
    options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Hydrogen'],
    answer: 1
  },
  {
    question: 'What does the "3 Rs" stand for in waste management?',
    options: ['Reduce, Reuse, Recycle', 'Read, Run, Repeat', 'Remove, Repair, Return', 'Reserve, Recycle, Reduce'],
    answer: 0
  },
  {
    question: 'Which of these is a renewable energy source?',
    options: ['Coal', 'Natural Gas', 'Solar Power', 'Oil'],
    answer: 2
  },
  {
    question: 'Approximately what percentage of the Earth is covered by water?',
    options: ['50%', '61%', '71%', '85%'],
    answer: 2
  },
  {
    question: 'What is the process of planting trees to restore a forest called?',
    options: ['Deforestation', 'Afforestation', 'Urbanization', 'Irrigation'],
    answer: 1
  },
  {
    question: 'Which of these materials is biodegradable?',
    options: ['Plastic Bag', 'Glass Bottle', 'Banana Peel', 'Aluminum Can'],
    answer: 2
  },
  {
    question: 'What is the main cause of the ozone layer depletion?',
    options: ['CFCs', 'CO2', 'Methane', 'Nitrous Oxide'],
    answer: 0
  },
  {
    question: 'Which animal is currently at risk of extinction due to habitat loss?',
    options: ['Pigeon', 'Giant Panda', 'House Sparrow', 'Common Rat'],
    answer: 1
  },
  {
    question: 'What percentage of the world uses renewable energy for electricity?',
    options: ['About 10%', 'About 30%', 'About 50%', 'About 70%'],
    answer: 1
  },
  {
    question: 'Which of the following helps reduce air pollution?',
    options: ['Burning plastic', 'Using public transport', 'Using more cars', 'Deforestation'],
    answer: 1
  }
];

let currentQuestion = 0;
let quizScore = 0;
let answered = false;

function loadQuestion() {
  const q = quizQuestions[currentQuestion];
  document.getElementById('quizQuestion').textContent = q.question;
  document.getElementById('quizQCount').textContent = `${currentQuestion + 1} / ${quizQuestions.length}`;
  document.getElementById('quizProgressBar').style.width = `${((currentQuestion) / quizQuestions.length) * 100}%`;
  document.getElementById('quizFeedback').style.display = 'none';
  document.getElementById('quizFeedback').className = 'quiz-feedback';

  const optionsContainer = document.getElementById('quizOptions');
  optionsContainer.innerHTML = '';
  answered = false;

  q.options.forEach((option, index) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.textContent = option;
    btn.addEventListener('click', () => handleAnswer(index));
    optionsContainer.appendChild(btn);
  });
}

function handleAnswer(index) {
  if (answered) return;
  answered = true;

  const q = quizQuestions[currentQuestion];
  const options = document.querySelectorAll('.quiz-option');
  const feedback = document.getElementById('quizFeedback');

  if (index === q.answer) {
    options[index].classList.add('correct');
    quizScore++;
    document.getElementById('quizScore').textContent = quizScore;
    feedback.className = 'quiz-feedback correct';
    feedback.textContent = '✅ Correct! +10 XP';
    addXP(10);
  } else {
    options[index].classList.add('wrong');
    options[q.answer].classList.add('correct');
    feedback.className = 'quiz-feedback wrong';
    feedback.textContent = '❌ Not quite. The correct answer was highlighted.';
  }

  feedback.style.display = 'block';

  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion < quizQuestions.length) {
      loadQuestion();
    } else {
      showQuizResult();
    }
  }, 1500);
}

function showQuizResult() {
  document.getElementById('quizQuestion').style.display = 'none';
  document.getElementById('quizOptions').style.display = 'none';
  document.getElementById('quizFeedback').style.display = 'none';
  document.getElementById('quizProgressBar').style.width = '100%';

  const result = document.getElementById('quizResult');
  result.style.display = 'block';
  document.getElementById('finalScore').textContent = quizScore;

  const message = document.getElementById('resultMessage');
  if (quizScore === 10) {
    message.textContent = '🏆 Perfect score! You are an Eco Champion!';
  } else if (quizScore >= 7) {
    message.textContent = '🌟 Great job! You know your eco facts!';
  } else if (quizScore >= 4) {
    message.textContent = '👍 Good effort! Keep learning to level up!';
  } else {
    message.textContent = '🌱 Keep going! Review the quests and try again!';
  }

  // Bonus XP for completing quiz
  addXP(quizScore * 5);
}

// Restart quiz
document.getElementById('restartQuiz').addEventListener('click', () => {
  currentQuestion = 0;
  quizScore = 0;
  document.getElementById('quizScore').textContent = '0';

  document.getElementById('quizQuestion').style.display = 'block';
  document.getElementById('quizOptions').style.display = 'grid';
  document.getElementById('quizResult').style.display = 'none';

  loadQuestion();
});

// Initialize quiz
loadQuestion();

// ===== CARBON FOOTPRINT CALCULATOR =====
document.getElementById('calcCarbon').addEventListener('click', () => {
  const meat = parseInt(document.getElementById('meat').value) || 0;
  const carKm = parseInt(document.getElementById('carKm').value) || 0;
  const flights = parseInt(document.getElementById('flights').value) || 0;
  const electricity = parseInt(document.getElementById('electricity').value) || 0;

  // Rough annual carbon footprint estimates (kg CO2/year)
  const meatFootprint = meat * 52 * 3.5;       // ~3.5 kg CO2 per meat meal
  const carFootprint = carKm * 52 * 0.17;      // ~0.17 kg CO2 per km
  const flightFootprint = flights * 400;       // ~400 kg CO2 per flight
  const electricityFootprint = electricity * 12 * 0.5; // ~0.5 kg CO2 per kWh

  const totalKg = meatFootprint + carFootprint + flightFootprint + electricityFootprint;
  const totalTonnes = (totalKg / 1000).toFixed(2);

  const result = document.getElementById('carbonResult');

  let level, levelClass, tips;
  if (totalTonnes < 2) {
    level = 'Low';
    levelClass = 'low';
    tips = 'Excellent! You have a small carbon footprint. Keep it up!';
  } else if (totalTonnes < 5) {
    level = 'Medium';
    levelClass = 'medium';
    tips = 'Not bad! Try reducing your footprint with these tips.';
  } else {
    level = 'High';
    levelClass = 'high';
    tips = 'Your footprint is high. Here are ways to reduce it.';
  }

  result.innerHTML = `
    <div class="carbon-number">${totalTonnes} <span style="font-size:1.2rem">tonnes</span></div>
    <div class="carbon-unit">CO₂ per year</div>
    <span class="carbon-pill ${levelClass}">${level} Footprint</span>
    <ul class="carbon-tips">
      <li>Eat more plant-based meals to reduce meat emissions.</li>
      <li>Walk, bike, or use public transport instead of driving.</li>
      <li>Reduce flights and use video conferencing when possible.</li>
      <li>Switch to energy-efficient appliances and LED lights.</li>
    </ul>
    <p style="margin-top:12px; font-size:0.85rem; color:#6b7280;">${tips}</p>
  `;

  // Award XP for calculating
  addXP(15);
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const institution = document.getElementById('institution').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !institution || !message) {
    alert('Please fill in all the fields.');
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  formSuccess.classList.add('show');
  contactForm.reset();

  setTimeout(() => {
    formSuccess.classList.remove('show');
  }, 5000);
});

// ===== SMOOTH ANIMATION ON SCROLL (reveal) =====
const revealElements = document.querySelectorAll('.quest-card, .badge-card, .school-card, .leader-item');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
