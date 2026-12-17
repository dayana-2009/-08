// === 01. КАРТА ПРОФЕССИЙ ===
const professionsData = {
  layout: {
    title: "Верстальщик / UI-инженер",
    desc: "Собирает интерфейс по макету: семантика, сетки, адаптив, состояния наведения и фокуса, кросс-браузерность. Отвечает за то, чтобы вёрстка была точной, быстрой и доступной.",
    skills: ["HTML5", "CSS Grid", "Flexbox", "SCSS", "BEM", "a11y", "Figma"],
    entry: "Низкий (1-3 мес.)",
    money: "60–130 тыс. ₽"
  },
  spa: {
    title: "Frontend-разработчик (SPA)",
    desc: "Основная масса вакансий. Строит интерфейсы из компонентов, управляет состоянием, работает с API, роутингом, формами и загрузкой данных. Отвечает за сценарии пользователя целиком.",
    skills: ["React", "Vue", "TypeScript", "Router", "State", "fetch", "Jest"],
    entry: "Средний (6-12 мес.)",
    money: "100–260 тыс. ₽"
  },
  mobile: {
    title: "Мобильный разработчик",
    desc: "Переносит знания JS в мобильную разработку: те же компоненты и состояние, но другие платформы, жесты, офлайн и публикация в сторы.",
    skills: ["React Native", "Expo", "iOS/Android", "Push", "Offline"],
    entry: "Средний (6-12 мес.)",
    money: "110–250 тыс. ₽"
  },
  qa: {
    title: "QA Automation",
    desc: "Автоматизирует проверки интерфейса: пишет e2e-тесты, ловит регрессии, следит за стабильностью релизов. Отличный вход для тех, кто любит детали и системность.",
    skills: ["Playwright", "Cypress", "CI", "Test design", "JS/TS"],
    entry: "Низкий-средний (3-6 мес.)",
    money: "80–200 тыс. ₽"
  },
  lead: {
    title: "Тимлид / Фронтенд-архитектор",
    desc: "Определяет техническую стратегию фронтенда, принимает архитектурные решения, растит команду и отвечает за качество и сроки. Меньше кода, больше влияния.",
    skills: ["Архитектура", "Code review", "Менторство", "DX", "Метрики"],
    entry: "Высокий (4-6 лет)",
    money: "250–450 тыс. ₽"
  }
};

const profTabs = document.getElementById('profTabs');
const profContent = document.getElementById('profContent');

function renderProfession(key) {
  const data = professionsData[key];
  profContent.innerHTML = `
    <h3>${data.title}</h3>
    <p>${data.desc}</p>
    <div class="prof-skills">
      ${data.skills.map(s => `<span>${s}</span>`).join('')}
    </div>
    <div class="prof-meta">
      <div class="prof-meta-item">
        <span>Порог входа</span>
        <b>${data.entry}</b>
      </div>
      <div class="prof-meta-item">
        <span>Вилка (условно)</span>
        <b>${data.money}</b>
      </div>
    </div>
  `;
}

if (profTabs) {
  profTabs.addEventListener('click', (e) => {
    if (e.target.classList.contains('prof-btn')) {
      document.querySelectorAll('.prof-btn').forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');
      renderProfession(e.target.dataset.target);
    }
  });
  renderProfession('layout');
}

// === 03. ГЕНЕРАТОР ИДЕЙ ===
const ideas = [
  { title: "Трекер привычек", desc: "Отметки по дням, статистика, сохранение в localStorage.", tags: ["JS", "LocalStorage", "CSS Grid"] },
  { title: "Поиск с debounce", desc: "Поиск по API с задержкой, обработка пустых состояний и ошибок.", tags: ["Fetch", "API", "Async/Await"] },
  { title: "Канбан-доска", desc: "Перетаскивание карточек между колонками, сохранение состояния.", tags: ["React", "DnD", "State"] },
  { title: "Погодное приложение", desc: "Получение геолокации, запрос к API, переключение единиц измерения.", tags: ["API", "Geolocation", "UI"] }
];

const ideaTitle = document.getElementById('ideaTitle');
const ideaDesc = document.getElementById('ideaDesc');
const ideaTags = document.getElementById('ideaTags');

function generateIdea() {
  const random = ideas[Math.floor(Math.random() * ideas.length)];
  ideaTitle.textContent = random.title;
  ideaDesc.textContent = random.desc;
  ideaTags.innerHTML = random.tags.map(t => `<span>${t}</span>`).join('');
}

if (document.getElementById('newIdeaBtn')) {
  document.getElementById('newIdeaBtn').addEventListener('click', generateIdea);
  generateIdea();
}

// === 05. ЛЕКЦИИ: АККОРДЕОН И ПРОЧИТАНО ===
const LEC_STORAGE = 'lecture8_read_lectures';

function getReadLectures() {
  try {
    const data = JSON.parse(localStorage.getItem(LEC_STORAGE));
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return [];
  }
}

function saveReadLectures(arr) {
  localStorage.setItem(LEC_STORAGE, JSON.stringify(arr));
}

function updateLecUI() {
  const read = getReadLectures();
  const countEl = document.getElementById('lecReadCount');
  if (countEl) countEl.textContent = read.length;

  document.querySelectorAll('.lec-item').forEach(item => {
    const id = +item.dataset.lec;
    const btn = item.querySelector('.lec-read-btn');
    if (!btn) return;
    if (read.includes(id)) {
      btn.classList.add('done');
      btn.textContent = '✓ Лекция прочитана';
    } else {
      btn.classList.remove('done');
      btn.textContent = 'Отметить лекцию прочитанной';
    }
  });

  updateStateUI();
}

window.toggleLec = function(head) {
  const item = head.parentElement;
  item.classList.toggle('active');
};

window.toggleLecRead = function(id) {
  let read = getReadLectures();
  if (read.includes(id)) {
    read = read.filter(x => x !== id);
  } else {
    read.push(id);
  }
  saveReadLectures(read);
  updateLecUI();
};

// === 00. СОСТОЯНИЕ / ПРОГРЕСС ===
function updateStateUI() {
  const read = getReadLectures();
  const totalLectures = 7;
  const readCount = read.length;
  const lecPct = totalLectures ? Math.round((readCount / totalLectures) * 100) : 0;

  const planCbs = document.querySelectorAll('.plan-cb');
  const totalPlan = planCbs.length;
  const donePlan = Array.from(planCbs).filter(cb => cb.checked).length;

  const totalItems = totalLectures + totalPlan;
  const doneItems = readCount + donePlan;
  const totalPct = totalItems ? Math.round((doneItems / totalItems) * 100) : 0;

  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

  set('lecturesPercent', lecPct);
  set('lecturesDoneCount', readCount);
  set('totalLecturesCount', totalLectures);
  const lp = document.getElementById('lecturesProgressBar');
  if (lp) lp.style.width = lecPct + '%';

  set('totalPercent', totalPct);
  set('planDoneCount', donePlan);
  set('totalPlanCount', totalPlan);
  const tp = document.getElementById('totalProgressBar');
  if (tp) tp.style.width = totalPct + '%';
}

// === 06. ЛЕГКИЙ ТЕСТ ===
const quizQuestions = [
  {
    q: "Что такое HTML?",
    options: ["Язык программирования", "Язык гипертекстовой разметки", "База данных", "Фреймворк"],
    correct: 1
  },
  {
    q: "Какое свойство CSS меняет цвет текста?",
    options: ["background-color", "font-size", "color", "text-style"],
    correct: 2
  },
  {
    q: "Каким ключевым словом создается константа в JS?",
    options: ["let", "var", "constant", "const"],
    correct: 3
  },
  {
    q: "Какой фреймворк создан компанией Meta (Facebook)?",
    options: ["Angular", "Vue", "React", "Svelte"],
    correct: 2
  },
  {
    q: "Что делает метод fetch() в JavaScript?",
    options: ["Создает анимацию", "Отправляет сетевой запрос", "Меняет цвет фона", "Добавляет класс"],
    correct: 1
  }
];

let currentQ = 0;
let score = 0;
let canAnswer = true;

const quizStart = document.getElementById('quizStart');
const quizQuestion = document.getElementById('quizQuestion');
const quizResult = document.getElementById('quizResult');
const qText = document.getElementById('qText');
const qOptions = document.getElementById('qOptions');
const qCount = document.getElementById('qCount');
const qScore = document.getElementById('qScore');
const qMsg = document.getElementById('qMsg');

window.startQuiz = function() {
  currentQ = 0;
  score = 0;
  quizStart.classList.add('hidden');
  quizResult.classList.add('hidden');
  quizQuestion.classList.remove('hidden');
  renderQuestion();
};

function renderQuestion() {
  canAnswer = true;
  const q = quizQuestions[currentQ];
  qText.textContent = q.q;
  qCount.textContent = `Вопрос ${currentQ + 1} из ${quizQuestions.length}`;
  
  qOptions.innerHTML = '';
  q.options.forEach((opt, index) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(index, btn);
    qOptions.appendChild(btn);
  });
}

function selectAnswer(index, btn) {
  if (!canAnswer) return;
  canAnswer = false;

  const q = quizQuestions[currentQ];
  const allBtns = qOptions.querySelectorAll('.option-btn');

  if (index === q.correct) {
    btn.classList.add('correct');
    score++;
  } else {
    btn.classList.add('wrong');
    allBtns[q.correct].classList.add('correct');
  }

  setTimeout(() => {
    currentQ++;
    if (currentQ < quizQuestions.length) {
      renderQuestion();
    } else {
      showResult();
    }
  }, 1000);
}

function showResult() {
  quizQuestion.classList.add('hidden');
  quizResult.classList.remove('hidden');
  qScore.textContent = score;
  
  if (score === 5) qMsg.textContent = "Идеально! Вы готовы к Junior.";
  else if (score >= 3) qMsg.textContent = "Отличный результат! Хорошая база.";
  else qMsg.textContent = "Есть пробелы. Рекомендуем повторить основы.";
}

window.resetQuiz = function() {
  quizResult.classList.add('hidden');
  quizStart.classList.remove('hidden');
};

// === ПЛАН НА 90 ДНЕЙ (Сохранение) ===
const checkboxes = document.querySelectorAll('.plan-cb');
checkboxes.forEach(cb => {
  if (localStorage.getItem('plan_' + cb.id) === 'true') cb.checked = true;
  cb.addEventListener('change', (e) => {
    localStorage.setItem('plan_' + e.target.id, e.target.checked);
    updateStateUI();
  });
});

// === КНОПКА НАВЕРХ, ПРОГРЕСС-БАР И АКТИВНОЕ МЕНЮ ===
const toTop = document.getElementById('toTop');
if (toTop) {
  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

window.addEventListener('scroll', () => {
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  
  const progress = document.querySelector('.progress');
  if (progress && height > 0) {
    progress.style.width = (winScroll / height) * 100 + '%';
  }

  if (toTop) {
    toTop.classList.toggle('show', winScroll > 400);
  }
  
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');
  
  let current = '';
  sections.forEach(sec => {
    if (winScroll >= sec.offsetTop - 100) current = sec.id;
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
  updateLecUI();
  updateStateUI();
  const firstLec = document.querySelector('.lec-item');
  if (firstLec) firstLec.classList.add('active');
});