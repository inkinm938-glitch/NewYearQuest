// === НАСТРОЙКИ КВЕСТА (ПРОВЕРЬ ДАТУ ЗДЕСЬ!) ===
const SECRET_DATE = "08.08.2025"; // <-- ВПИШИ СЮДА ВАШЕ ЧИСЛО (например "15" или "15.09")
const LEVEL_7_PASSWORD = "3941007";

// === ДАННЫЕ УРОВНЕЙ И ПОДАРКОВ ===
const levelsData = [
  { id: 1, title: "Уровень 1", subtitle: "Модный стилист", gift: "Косметический набор 💄✨" },
  { id: 2, title: "Уровень 2", subtitle: "Сладкий ловкач", gift: "Печенья с предсказаниями 🥠" },
  { id: 3, title: "Уровень 3", subtitle: "Зимняя память", gift: "Красивый календарь 📅" },
  { id: 4, title: "Уровень 4", subtitle: "Уютный домик", gift: "Румбокс своими руками 🏠" },
  { id: 5, title: "Уровень 5", subtitle: "Пара к паре", gift: "Тёплые милые носочки 🧦" },
  { id: 6, title: "Уровень 6", subtitle: "Арт-челлендж", gift: "ГЛАВНЫЙ ПРИЗ: Стилус для планшета 🖊️🎨" },
  { id: 7, title: "Уровень 7 (Секрет)", subtitle: "Финал по паролю", gift: "Самое тёплое новогоднее послание ❤️🎄" }
];

// === АВТОСОХРАНЕНИЕ ===
let unlockedLevel = Number(localStorage.getItem('ny_quest_unlocked')) || 1;
let isGatePassed = localStorage.getItem('ny_quest_gate') === 'true';

function saveProgress(level) {
  if (level > unlockedLevel && level <= levelsData.length) {
    unlockedLevel = level;
    localStorage.setItem('ny_quest_unlocked', unlockedLevel);
  }
}

// === ЗАПУСК СНЕЖИНОК ===
function startSnow() {
  const container = document.getElementById('snow-container');
  container.classList.remove('hidden');
  if (container.children.length > 0) return; // Уже запущены

  const symbols = ['❄️', '❅', '❆', '•'];
  for (let i = 0; i < 35; i++) {
    const flake = document.createElement('div');
    flake.className = 'snowflake';
    flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    flake.style.left = Math.random() * 100 + 'vw';
    flake.style.fontSize = (Math.random() * 14 + 10) + 'px';
    flake.style.opacity = Math.random() * 0.7 + 0.3;
    flake.style.animationDuration = (Math.random() * 5 + 5) + 's';
    flake.style.animationDelay = (Math.random() * 5) + 's';
    container.appendChild(flake);
  }
}

// === ПРЕОБРАЖЕНИЕ САЙТА В НОВОГОДНИЙ ===
function activateNewYearTheme() {
  document.body.classList.remove('gray-mode');
  document.getElementById('gate-screen').classList.add('hidden');
  document.getElementById('welcome-screen').classList.remove('hidden');
  startSnow();
}

// === ОТРИСОВКА КАРТЫ УРОВНЕЙ ===
function renderLevels() {
  const grid = document.getElementById('levels-grid');
  grid.innerHTML = '';

  levelsData.forEach((level) => {
    const isLocked = level.id > unlockedLevel;
    const isCompleted = level.id < unlockedLevel;

    const card = document.createElement('div');
    card.className = `level-card ${isLocked ? 'locked' : 'unlocked'} ${isCompleted ? 'completed' : ''}`;

    let icon = '🔓';
    if (isLocked) icon = '🔒';
    if (isCompleted) icon = '✅';
    if (level.id === 7 && !isLocked && !isCompleted) icon = '🔐';

    card.innerHTML = `
      <div class="level-status">${icon}</div>
      <h3>${level.title}</h3>
      <p>${isLocked ? 'Закрыто' : level.subtitle}</p>
    `;

    if (!isLocked) {
      card.addEventListener('click', () => {
        if (level.id === 7) {
          openPasswordModal();
        } else {
          openLevel(level.id);
        }
      });
    }

    grid.appendChild(card);
  });
}

// === ПРОВЕРКА ПАРОЛЯ ДЛЯ 7 УРОВНЯ ===
function openPasswordModal() {
  document.getElementById('level7-pass-input').value = '';
  document.getElementById('pass-error').classList.add('hidden');
  document.getElementById('password-modal').classList.remove('hidden');
}

// === ЗАПУСК МИНИ-ИГРЫ ===
function openLevel(levelId) {
  const modal = document.getElementById('game-modal');
  const title = document.getElementById('game-title');
  const area = document.getElementById('game-area');

  title.textContent = `Уровень ${levelId}`;
  area.innerHTML = '';

  // Проверяем, подключен ли файл конкретной игры (создадим их на Этапе 3)
  const gameFunctionName = `startGame${levelId}`;
  if (typeof window[gameFunctionName] === 'function') {
    window[gameFunctionName](area, () => completeLevel(levelId));
  } else {
    // Временная кнопка-заглушка для проверки
    area.innerHTML = `
      <p class="subtitle">Мини-игра №${levelId} скоро появится здесь!</p>
      <button class="main-btn" onclick="completeLevel(${levelId})">Тест: Пройти уровень 🎉</button>
    `;
  }

  modal.classList.remove('hidden');
}

// === ПОБЕДА НА УРОВНЕ ===
function completeLevel(levelId) {
  document.getElementById('game-modal').classList.add('hidden');
  saveProgress(levelId + 1);
  renderLevels();

  const currentLevel = levelsData.find(l => l.id === levelId);
  document.getElementById('reward-text').textContent = currentLevel.gift;
  document.getElementById('reward-modal').classList.remove('hidden');
}

// === ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ ===
document.addEventListener('DOMContentLoaded', () => {
  // Если 3 вопроса уже были пройдены ранее — сразу включаем праздник
  if (isGatePassed) {
    activateNewYearTheme();
  }

  // Переключение знака + на - в вопросе №2
  const mathSignBtn = document.getElementById('math-sign');
  mathSignBtn.addEventListener('click', () => {
    mathSignBtn.textContent = mathSignBtn.textContent === '+' ? '-' : '+';
  });

  // Проверка 3 вопросов
  document.getElementById('unlock-site-btn').addEventListener('click', () => {
    const q1 = document.getElementById('q1-input').value.trim();
    const q2 = document.getElementById('q2-input').value.trim();
    const q3 = document.getElementById('q3-input').value.trim();
    const sign = mathSignBtn.textContent;
    const errorEl = document.getElementById('gate-error');

    if (q1 !== SECRET_DATE) {
      errorEl.textContent = 'Ошибка в 1-м вопросе! Вспомни нашу дату 😉';
      errorEl.classList.remove('hidden');
      return;
    }

    if (sign !== '-' || q2 !== '0') {
      errorEl.textContent = 'Ошибка во 2-м примере! Попробуй нажать на знак + 😉';
      errorEl.classList.remove('hidden');
      return;
    }

    if (q3 !== '67') {
      errorEl.textContent = 'Ошибка в 3-м вопросе! Подсказка: таблица Менделеева 🧪';
      errorEl.classList.remove('hidden');
      return;
    }

    // Все ответы верны!
    errorEl.classList.add('hidden');
    localStorage.setItem('ny_quest_gate', 'true');
    activateNewYearTheme();
  });

  // Переход с приветствия на карту уровней
  document.getElementById('start-btn').addEventListener('click', () => {
    document.getElementById('welcome-screen').classList.add('hidden');
    document.getElementById('map-screen').classList.remove('hidden');
    renderLevels();
  });

  // Проверка пароля 7 уровня
  document.getElementById('submit-pass-btn').addEventListener('click', () => {
    const val = document.getElementById('level7-pass-input').value.trim();
    if (val === LEVEL_7_PASSWORD) {
      document.getElementById('password-modal').classList.add('hidden');
      openLevel(7);
    } else {
      document.getElementById('pass-error').classList.remove('hidden');
    }
  });

  document.getElementById('close-pass-btn').addEventListener('click', () => {
    document.getElementById('password-modal').classList.add('hidden');
  });

  document.getElementById('close-game-btn').addEventListener('click', () => {
    document.getElementById('game-modal').classList.add('hidden');
  });

  document.getElementById('close-reward-btn').addEventListener('click', () => {
    document.getElementById('reward-modal').classList.add('hidden');
  });
});
