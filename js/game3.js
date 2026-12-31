// === ИГРА 3: ЗИМНЕЕ МЕМОРИ (НАЙДИ ПАРУ) ===
window.startGame3 = function (container, onWin) {
  if (!document.getElementById('game3-styles')) {
    const style = document.createElement('style');
    style.id = 'game3-styles';
    style.textContent = `
      .g3-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        width: 100%;
        user-select: none;
      }
      .g3-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        max-width: 340px;
        font-size: 15px;
        font-weight: 600;
        color: #4a5a70;
      }
      .g3-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px;
        width: 100%;
        max-width: 340px;
      }
      .g3-card {
        aspect-ratio: 1 / 1;
        background: linear-gradient(135deg, #a8d8f8, #f7c5d8);
        border: 3px solid #ffffff;
        border-radius: 16px;
        box-shadow: 0 5px 12px rgba(130, 160, 195, 0.22);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 30px;
        cursor: pointer;
        transition: transform 0.25s, background 0.25s, box-shadow 0.25s;
        position: relative;
      }
      .g3-card:hover:not(.flipped):not(.matched) {
        transform: translateY(-2px);
      }
      .g3-card.flipped,
      .g3-card.matched {
        background: #ffffff;
        transform: scale(1.02);
      }
      .g3-card.matched {
        background: #fff0f5;
        border-color: #ff8fb1;
        cursor: default;
      }
      .g3-card-back {
        font-size: 22px;
        color: #ffffff;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
      }
      .g3-hint {
        font-size: 13px;
        color: #6c7d94;
        margin: 0;
        text-align: center;
      }
    `;
    document.head.appendChild(style);
  }

  const icons = ['🎄', '⛄', '☕', '🧤', '🦌', '🎁', '🔮', '💖'];
  // Создаём 8 пар (16 карточек) и перемешиваем
  let deck = [...icons, ...icons]
    .map((icon) => ({ icon, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map((item) => item.icon);

  let flipped = [];
  let matchedCount = 0;
  let moves = 0;
  let lockBoard = false;

  container.innerHTML = `
    <div class="g3-wrap">
      <div class="g3-top">
        <span>Найди все пары ❄️</span>
        <span id="g3-stats">Пары: 0 / 8 | Ходы: 0</span>
      </div>
      <div class="g3-grid" id="g3-grid"></div>
      <p class="g3-hint">Нажимай на карточки, чтобы открывать одинаковые картинки</p>
    </div>
  `;

  const gridEl = document.getElementById('g3-grid');
  const statsEl = document.getElementById('g3-stats');

  function updateStats() {
    statsEl.textContent = `Пары: ${matchedCount} / 8 | Ходы: ${moves}`;
  }

  deck.forEach((icon, index) => {
    const card = document.createElement('div');
    card.className = 'g3-card';
    card.dataset.index = index;
    card.dataset.icon = icon;
    card.innerHTML = `<span class="g3-card-back">❄️</span>`;

    card.onclick = () => {
      if (lockBoard) return;
      if (card.classList.contains('flipped') || card.classList.contains('matched')) return;

      // Открываем карточку
      card.classList.add('flipped');
      card.textContent = icon;
      flipped.push(card);

      if (flipped.length === 2) {
        moves++;
        updateStats();
        lockBoard = true;

        const [first, second] = flipped;
        if (first.dataset.icon === second.dataset.icon) {
          // Найдена пара!
          setTimeout(() => {
            first.classList.add('matched');
            second.classList.add('matched');
            flipped = [];
            lockBoard = false;
            matchedCount++;
            updateStats();

            if (matchedCount === icons.length) {
              setTimeout(() => {
                if (typeof onWin === 'function') onWin();
              }, 500);
            }
          }, 350);
        } else {
          // Не совпали — закрываем обратно
          setTimeout(() => {
            first.classList.remove('flipped');
            second.classList.remove('flipped');
            first.innerHTML = `<span class="g3-card-back">❄️</span>`;
            second.innerHTML = `<span class="g3-card-back">❄️</span>`;
            flipped = [];
            lockBoard = false;
          }, 750);
        }
      }
    };

    gridEl.appendChild(card);
  });
};
