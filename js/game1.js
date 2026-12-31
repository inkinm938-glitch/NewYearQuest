// === ИГРА 1: ЗИМНЯЯ ОДЕВАЛКА ===
window.startGame1 = function (container, onWin) {
  if (!document.getElementById('game1-styles')) {
    const style = document.createElement('style');
    style.id = 'game1-styles';
    style.textContent = `
      .g1-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 15px;
        width: 100%;
      }
      .g1-hint {
        font-size: 15px;
        color: #5a6b82;
        text-align: center;
        margin: 0;
      }
      .g1-stage {
        position: relative;
        width: 210px;
        height: 270px;
        background: linear-gradient(180deg, #e8f4fc 0%, #fff0f5 100%);
        border: 3px solid #ffffff;
        border-radius: 24px;
        box-shadow: 0 8px 20px rgba(130, 160, 195, 0.25);
        overflow: hidden;
        display: flex;
        justify-content: center;
        align-items: center;
      }
      .g1-stage svg {
        width: 100%;
        height: 100%;
      }
      .g1-controls {
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: 100%;
        max-width: 380px;
      }
      .g1-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        background: rgba(255, 255, 255, 0.85);
        padding: 8px 12px;
        border-radius: 14px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.04);
      }
      .g1-label {
        font-size: 14px;
        font-weight: 600;
        color: #4a5a70;
      }
      .g1-options {
        display: flex;
        gap: 6px;
      }
      .g1-opt-btn {
        border: 2px solid #e1ebf5;
        background: #ffffff;
        border-radius: 10px;
        padding: 5px 10px;
        font-size: 13px;
        cursor: pointer;
        transition: all 0.2s;
        color: #3d4d63;
      }
      .g1-opt-btn.active {
        border-color: #ff8fb1;
        background: #fff0f5;
        font-weight: bold;
        transform: scale(1.05);
      }
      .g1-finish-btn {
        margin-top: 5px;
        padding: 12px 24px;
        font-size: 16px;
        font-weight: bold;
        color: #ffffff;
        background: linear-gradient(135deg, #ff8fb1, #ff6b9d);
        border: none;
        border-radius: 16px;
        cursor: pointer;
        box-shadow: 0 5px 15px rgba(255, 107, 157, 0.35);
        transition: transform 0.2s;
      }
      .g1-finish-btn:hover {
        transform: translateY(-2px);
      }
    `;
    document.head.appendChild(style);
  }

  const hairOptions = [
    { name: 'Русые', color: '#8d6e63', back: '#6d4c41' },
    { name: 'Блонд', color: '#f3d27a', back: '#d9b454' },
    { name: 'Рыжие', color: '#d86c44', back: '#b5522d' }
  ];

  const outfitOptions = [
    { name: 'Свитер', type: 'sweater' },
    { name: 'Шубка', type: 'coat' },
    { name: 'Платье', type: 'dress' }
  ];

  const hatOptions = [
    { name: 'Без шапки', type: 'none' },
    { name: 'Шапочка', type: 'beanie' },
    { name: 'Ушки', type: 'earmuffs' }
  ];

  const accOptions = [
    { name: 'Нет', type: 'none' },
    { name: 'Шарфик', type: 'scarf' },
    { name: 'Румянец ✨', type: 'blush' }
  ];

  let state = { hair: 0, outfit: 0, hat: 1, acc: 1 };

  container.innerHTML = `
    <div class="g1-wrap">
      <p class="g1-hint">Собери самый уютный зимний образ и нажми «Готово» ✨</p>
      
      <div class="g1-stage" id="g1-avatar"></div>

      <div class="g1-controls">
        <div class="g1-row">
          <span class="g1-label">💇‍♀️ Волосы:</span>
          <div class="g1-options" id="g1-hair-opts"></div>
        </div>
        <div class="g1-row">
          <span class="g1-label">🧥 Наряд:</span>
          <div class="g1-options" id="g1-outfit-opts"></div>
        </div>
        <div class="g1-row">
          <span class="g1-label">🧶 На голову:</span>
          <div class="g1-options" id="g1-hat-opts"></div>
        </div>
        <div class="g1-row">
          <span class="g1-label">🧣 Детали:</span>
          <div class="g1-options" id="g1-acc-opts"></div>
        </div>
      </div>

      <button class="g1-finish-btn" id="g1-done">Готово! Образ собран 💖</button>
    </div>
  `;

  function renderAvatar() {
    const h = hairOptions[state.hair];
    const o = outfitOptions[state.outfit];
    const hat = hatOptions[state.hat];
    const acc = accOptions[state.acc];

    // Разные фасоны одежды
    let outfitSVG = '';
    if (o.type === 'sweater') {
      // Уютный розовый вязаный свитер с воротником и сердечком
      outfitSVG = `
        <path d="M52 265 L62 162 C66 150, 144 150, 148 162 L158 265 Z" fill="#ff9ebb" />
        <rect x="85" y="144" width="40" height="16" rx="8" fill="#ff7aa2" />
        <path d="M62 185 Q105 198 148 185" fill="none" stroke="#ffffff" stroke-width="4" stroke-dasharray="6 5" />
        <path d="M105 225 C105 225, 92 214, 92 206 C92 200, 99 198, 105 204 C111 198, 118 200, 118 206 C118 214, 105 225, 105 225 Z" fill="#ffffff" />
      `;
    } else if (o.type === 'coat') {
      // Пышная голубая зимняя шубка с меховой опушкой и помпонами
      outfitSVG = `
        <path d="M42 265 L56 160 C60 148, 150 148, 154 160 L168 265 Z" fill="#8ecae6" />
        <line x1="105" y1="155" x2="105" y2="265" stroke="#5fa8d3" stroke-width="3" />
        <path d="M64 154 C78 174, 132 174, 146 154" fill="none" stroke="#ffffff" stroke-width="14" stroke-linecap="round" />
        <circle cx="96" cy="186" r="5" fill="#ffffff" />
        <circle cx="114" cy="186" r="5" fill="#ffffff" />
        <line x1="96" y1="168" x2="96" y2="186" stroke="#ffffff" stroke-width="2" />
        <line x1="114" y1="168" x2="114" y2="186" stroke="#ffffff" stroke-width="2" />
      `;
    } else if (o.type === 'dress') {
      // Праздничное сиреневое платье с пышной юбкой, белым воротничком и бантом
      outfitSVG = `
        <path d="M38 265 L68 202 L72 158 C78 150, 132 150, 138 158 L142 202 L172 265 Z" fill="#cdb4db" />
        <path d="M74 155 Q90 172 105 158 Q120 172 136 155" fill="#ffffff" />
        <rect x="70" y="198" width="70" height="10" rx="4" fill="#ff8fb1" />
        <polygon points="105,203 93,195 93,211" fill="#ff5c8d" />
        <polygon points="105,203 117,195 117,211" fill="#ff5c8d" />
        <circle cx="105" cy="203" r="4" fill="#ffffff" />
      `;
    }

    let hatSVG = '';
    if (hat.type === 'beanie') {
      hatSVG = `
        <path d="M62 82 C62 42, 148 42, 148 82 Z" fill="#ff759f" />
        <rect x="58" y="75" width="94" height="16" rx="8" fill="#ffffff" />
        <circle cx="105" cy="40" r="13" fill="#ffffff" />
      `;
    } else if (hat.type === 'earmuffs') {
      hatSVG = `
        <path d="M62 95 C62 45, 148 45, 148 95" fill="none" stroke="#ff8fb1" stroke-width="6" />
        <circle cx="58" cy="102" r="15" fill="#ffffff" stroke="#ff8fb1" stroke-width="2"/>
        <circle cx="152" cy="102" r="15" fill="#ffffff" stroke="#ff8fb1" stroke-width="2"/>
      `;
    }

    let accSVG = '';
    if (acc.type === 'scarf') {
      accSVG = `
        <rect x="75" y="142" width="60" height="16" rx="8" fill="#ff759f" />
        <rect x="112" y="152" width="16" height="42" rx="6" fill="#ff5c8d" />
      `;
    } else if (acc.type === 'blush') {
      accSVG = `
        <ellipse cx="83" cy="112" rx="8" ry="4" fill="#ff8fa3" opacity="0.7" />
        <ellipse cx="127" cy="112" rx="8" ry="4" fill="#ff8fa3" opacity="0.7" />
        <text x="148" y="70" font-size="18">✨</text>
        <text x="45" y="135" font-size="16">❄️</text>
      `;
    }

    document.getElementById('g1-avatar').innerHTML = `
      <svg viewBox="0 0 210 270">
        <!-- Задние волосы -->
        <rect x="60" y="75" width="90" height="115" rx="40" fill="${h.back}" />
        
        <!-- Шея -->
        <rect x="95" y="132" width="20" height="24" rx="8" fill="#ffe0bd" />

        <!-- Одежда -->
        ${outfitSVG}
        
        <!-- Лицо -->
        <circle cx="105" cy="102" r="38" fill="#ffe0bd" />
        
        <!-- Глаза и улыбка -->
        <circle cx="91" cy="100" r="4.5" fill="#3d312e" />
        <circle cx="92.5" cy="98.5" r="1.5" fill="#ffffff" />
        <circle cx="119" cy="100" r="4.5" fill="#3d312e" />
        <circle cx="120.5" cy="98.5" r="1.5" fill="#ffffff" />
        <path d="M97 115 Q105 123 113 115" fill="none" stroke="#d47272" stroke-width="3" stroke-linecap="round" />

        <!-- Чёлка -->
        <path d="M66 95 C66 58, 144 58, 144 95 C132 76, 115 78, 105 88 C95 78, 78 76, 66 95 Z" fill="${h.color}" />

        <!-- Головной убор -->
        ${hatSVG}

        <!-- Аксессуар -->
        ${accSVG}
      </svg>
    `;
  }

  function renderButtons(containerId, list, key) {
    const el = document.getElementById(containerId);
    el.innerHTML = '';
    list.forEach((item, index) => {
      const btn = document.createElement('button');
      btn.className = 'g1-opt-btn' + (state[key] === index ? ' active' : '');
      btn.textContent = item.name;
      btn.onclick = () => {
        state[key] = index;
        renderButtons(containerId, list, key);
        renderAvatar();
      };
      el.appendChild(btn);
    });
  }

  renderButtons('g1-hair-opts', hairOptions, 'hair');
  renderButtons('g1-outfit-opts', outfitOptions, 'outfit');
  renderButtons('g1-hat-opts', hatOptions, 'hat');
  renderButtons('g1-acc-opts', accOptions, 'acc');
  renderAvatar();

  document.getElementById('g1-done').onclick = () => {
    if (typeof onWin === 'function') {
      onWin();
    }
  };
};
