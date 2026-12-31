window.startGame2 = function(area, onWin) {
  area.innerHTML = '';

  const styleId = 'game2-styles';
  if (!document.getElementById(styleId)) {
    const st = document.createElement('style');
    st.id = styleId;
    st.textContent = `
      .g2-wrap {
        max-width: 480px;
        margin: 0 auto;
        text-align: center;
        user-select: none;
      }
      .g2-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
        padding: 8px 14px;
        border-radius: 14px;
        background: #f0f7ff;
        color: #4a6fa5;
        font-weight: 700;
        font-size: 15px;
      }
      .g2-hint {
        font-size: 13px;
        color: #6b7c93;
        margin-bottom: 10px;
      }
      .g2-field {
        position: relative;
        width: 100%;
        height: 390px;
        border-radius: 20px;
        background: linear-gradient(180deg, #dff1ff 0%, #fff5f8 100%);
        border: 2px solid #ffd6e5;
        overflow: hidden;
        touch-action: none;
      }
      .g2-basket {
        position: absolute;
        bottom: 12px;
        width: 74px;
        height: 44px;
        margin-left: -37px;
        border-radius: 10px 10px 22px 22px;
        background: linear-gradient(135deg, #ff9a9e 0%, #ff758c 100%);
        border: 2px solid #ffffff;
        box-shadow: 0 6px 14px rgba(255, 117, 140, 0.35);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24px;
        left: 50%;
        transition: background 0.15s ease;
      }
      .g2-basket.hit {
        background: #4a4e69;
      }
      .g2-item {
        position: absolute;
        width: 36px;
        height: 36px;
        margin-left: -18px;
        font-size: 28px;
        line-height: 36px;
        text-align: center;
        pointer-events: none;
      }
      .g2-float {
        position: absolute;
        font-size: 15px;
        font-weight: 800;
        pointer-events: none;
        animation: g2Up 0.7s ease forwards;
      }
      @keyframes g2Up {
        0% { opacity: 1; transform: translateY(0); }
        100% { opacity: 0; transform: translateY(-28px); }
      }
      .g2-lose {
        position: absolute;
        inset: 0;
        background: rgba(255, 245, 248, 0.94);
        display: none;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 20px;
        z-index: 5;
      }
      .g2-lose-title {
        color: #d90429;
        font-size: 20px;
        font-weight: 700;
        margin-bottom: 8px;
      }
      .g2-lose-sub {
        color: #5c6b73;
        font-size: 14px;
        margin-bottom: 16px;
      }
      .g2-retry {
        padding: 11px 24px;
        border: none;
        border-radius: 25px;
        background: linear-gradient(135deg, #ff758c 0%, #ff7eb3 100%);
        color: #ffffff;
        font-size: 15px;
        font-weight: 700;
        cursor: pointer;
      }
    `;
    document.head.appendChild(st);
  }
  const targetScore = 35;
  let score = 0;
  let lives = 3;
  let basketX = 50;
  let gameOver = false;
  const items = new Array();

  const wrap = document.createElement('div');
  wrap.className = 'g2-wrap';

  const top = document.createElement('div');
  top.className = 'g2-top';

  const scoreLabel = document.createElement('span');
  scoreLabel.textContent = 'Печенья: 0 / ' + targetScore;

  const livesLabel = document.createElement('span');
  livesLabel.textContent = '❤️❤️❤️';

  top.appendChild(scoreLabel);
  top.appendChild(livesLabel);

  const hint = document.createElement('div');
  hint.className = 'g2-hint';
  hint.textContent = 'Лови все печенья 🥠 и уворачивайся от угольков 🪨 (3 жизни)';

  const field = document.createElement('div');
  field.className = 'g2-field';

  const basket = document.createElement('div');
  basket.className = 'g2-basket';
  basket.textContent = '🧺';
  field.appendChild(basket);

  const loseBox = document.createElement('div');
  loseBox.className = 'g2-lose';

  const loseTitle = document.createElement('div');
  loseTitle.className = 'g2-lose-title';
  loseTitle.textContent = 'Ой, жизни закончились!';

  const loseSub = document.createElement('div');
  loseSub.className = 'g2-lose-sub';
  loseSub.textContent = 'Не роняй печенья и берегись угольков 🪨';

  const retryBtn = document.createElement('button');
  retryBtn.type = 'button';
  retryBtn.className = 'g2-retry';
  retryBtn.textContent = 'Сыграть ещё раз 🔄';
  retryBtn.addEventListener('click', function() {
    window.startGame2(area, onWin);
  });

  loseBox.appendChild(loseTitle);
  loseBox.appendChild(loseSub);
  loseBox.appendChild(retryBtn);
  field.appendChild(loseBox);

  wrap.appendChild(top);
  wrap.appendChild(hint);
  wrap.appendChild(field);
  area.appendChild(wrap);

  function updateLives() {
    let hearts = '';
    for (let h = 0; h < 3; h++) {
      hearts = hearts + (h < lives ? '❤️' : '🤍');
    }
    livesLabel.textContent = hearts;
  }

  function loseLife(xPct, label) {
    lives = lives - 1;
    updateLives();
    basket.classList.add('hit');
    setTimeout(function() { basket.classList.remove('hit'); }, 220);
    showFloat(xPct, label, '#d90429');

    if (lives <= 0) {
      gameOver = true;
      loseBox.style.display = 'flex';
    }
  }

  function moveBasket(clientX) {
    const rect = field.getBoundingClientRect();
    let pct = ((clientX - rect.left) / rect.width) * 100;
    if (pct < 10) pct = 10;
    if (pct > 90) pct = 90;
    basketX = pct;
    basket.style.left = basketX + '%';
  }

  field.addEventListener('mousemove', function(e) {
    moveBasket(e.clientX);
  });

  field.addEventListener('touchmove', function(e) {
    if (e.touches && e.touches.length > 0) {
      moveBasket(e.touches.item(0).clientX);
    }
  }, { passive: true });

  field.addEventListener('touchstart', function(e) {
    if (e.touches && e.touches.length > 0) {
      moveBasket(e.touches.item(0).clientX);
    }
  }, { passive: true });

  function showFloat(xPct, text, color) {
    const fl = document.createElement('div');
    fl.className = 'g2-float';
    fl.style.left = xPct + '%';
    fl.style.bottom = '58px';
    fl.style.color = color;
    fl.textContent = text;
    field.appendChild(fl);
    setTimeout(function() { fl.remove(); }, 700);
  }

  function spawnItem() {
    if (gameOver || !document.body.contains(field)) return;

    const isBad = Math.random() < Math.min(0.35, 0.16 + (score / targetScore) * 0.19);
    const el = document.createElement('div');
    el.className = 'g2-item';
    el.textContent = isBad ? '🪨' : '🥠';

    const x = 10 + Math.random() * 80;
    el.style.left = x + '%';
    el.style.top = '-36px';
    field.appendChild(el);

    const mult = 1 + (score / targetScore) * 1.3;
    const speed = (2.2 + Math.random() * 1.0) * mult;

    items.push({ el: el, x: x, y: -36, speed: speed, isBad: isBad });

    const nextDelay = Math.max(420, 880 - score * 12);
    setTimeout(spawnItem, nextDelay);
  }

  function loop() {
    if (gameOver || !document.body.contains(field)) return;

    const fieldH = field.clientHeight || 390;
    const catchTop = fieldH - 64;
    const catchBottom = fieldH - 12;

    for (let i = items.length - 1; i >= 0; i--) {
      const it = items.at(i);
      it.y = it.y + it.speed;
      it.el.style.top = it.y + 'px';

      if (it.y >= catchTop && it.y <= catchBottom && Math.abs(it.x - basketX) < 13) {
        it.el.remove();
        items.splice(i, 1);

        if (it.isBad) {
          loseLife(it.x, '-1 ❤️ 🪨');
        } else {
          score = score + 1;
          scoreLabel.textContent = 'Печенья: ' + score + ' / ' + targetScore;
          showFloat(it.x, '+1 🥠', '#2b9348');

          if (score >= targetScore) {
            gameOver = true;
            setTimeout(function() {
              if (typeof onWin === 'function') onWin();
            }, 300);
            return;
          }
        }
        continue;
      }

      if (it.y > fieldH + 10) {
        it.el.remove();
        items.splice(i, 1);
        if (!it.isBad) {
          loseLife(it.x, 'Упало! -1 ❤️');
        }
      }
    }

    requestAnimationFrame(loop);
  }

  spawnItem();
  requestAnimationFrame(loop);
};

