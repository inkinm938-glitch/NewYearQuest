window.startGame7 = function(area, onWin) {
  area.innerHTML = '';

  const styleId = 'game7-styles';
  if (!document.getElementById(styleId)) {
    const st = document.createElement('style');
    st.id = styleId;
    st.textContent = `
      .g7-wrap {
        max-width: 500px;
        margin: 0 auto;
        text-align: center;
      }
      .g7-title {
        color: #4a6fa5;
        font-size: 20px;
        font-weight: 700;
        margin-bottom: 6px;
      }
      .g7-sub {
        color: #6b7c93;
        font-size: 14px;
        margin-bottom: 14px;
      }
      .g7-sky {
        position: relative;
        width: 100%;
        height: 350px;
        border-radius: 22px;
        background: radial-gradient(circle at 50% 35%, #2b3a67 0%, #151e3d 70%, #0d1326 100%);
        box-shadow: 0 12px 28px rgba(21, 30, 61, 0.25);
        overflow: hidden;
      }
      .g7-line {
        position: absolute;
        height: 3px;
        background: linear-gradient(90deg, #ff9a9e, #ffd166);
        box-shadow: 0 0 8px #ffb3c6;
        transform-origin: 0 50%;
        border-radius: 2px;
        pointer-events: none;
        z-index: 1;
      }
      .g7-star {
        position: absolute;
        width: 36px;
        height: 36px;
        margin-left: -18px;
        margin-top: -18px;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.45);
        background: rgba(255, 255, 255, 0.15);
        color: #ffffff;
        font-size: 15px;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        z-index: 2;
        transition: transform 0.25s ease, background 0.3s ease;
      }
      .g7-star.next {
        border-color: #ffd166;
        box-shadow: 0 0 16px rgba(255, 209, 102, 0.9);
        animation: g7Pulse 1.3s infinite;
      }
      .g7-star.active {
        background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);
        border-color: #ffffff;
        color: #7a2848;
        box-shadow: 0 0 20px rgba(255, 154, 158, 0.95);
        transform: scale(1.1);
      }
      @keyframes g7Pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.15); }
      }
      .g7-note {
        margin-top: 14px;
        min-height: 76px;
        padding: 14px 16px;
        border-radius: 18px;
        background: linear-gradient(135deg, #fff5f8 0%, #f0f7ff 100%);
        border: 1px solid #ffd6e5;
        color: #3d4856;
        font-size: 15px;
        line-height: 1.45;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .g7-story {
        position: fixed;
        inset: 0;
        background: rgba(13, 19, 38, 0.96);
        z-index: 9999;
        display: none;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 20px;
        cursor: pointer;
        user-select: none;
      }
      .g7-story-top {
        color: #ffd6e5;
        font-size: 15px;
        font-weight: 600;
        margin-bottom: 12px;
      }
      .g7-story-img {
        max-width: 94vw;
        max-height: 72vh;
        border-radius: 20px;
        border: 3px solid rgba(255, 255, 255, 0.85);
        box-shadow: 0 12px 35px rgba(255, 154, 158, 0.35);
        object-fit: contain;
        transition: opacity 0.25s ease;
      }
      .g7-story-hint {
        margin-top: 14px;
        color: #ffffff;
        background: rgba(255, 117, 140, 0.35);
        border: 1px solid rgba(255, 179, 198, 0.6);
        padding: 8px 18px;
        border-radius: 20px;
        font-size: 14px;
      }
    `;
    document.head.appendChild(st);
  }
  const wishes = Array.of(
    'Звезда 1: Спасибо тебе за то, что делаешь каждый мой день теплее и светлее.',
    'Звезда 2: Твоя улыбка — самое красивое, что я видел в уходящем году.',
    'Звезда 3: Рядом с тобой даже обычный зимний вечер превращается в праздник.',
    'Звезда 4: Я восхищаюсь твоей добротой, нежностью и тем, какая ты настоящая.',
    'Звезда 5: Пусть в новом году исполнится каждая твоя самая заветная мечта.',
    'Звезда 6: Я всегда буду рядом, чтобы поддерживать, обнимать и радовать тебя.',
    'Звезда 7: С Новым годом, любимая! Смотри наши лучшие моменты ❤️'
  );

  const coords = Array.of(
    { x: 50, y: 34 },
    { x: 32, y: 20 },
    { x: 18, y: 38 },
    { x: 50, y: 80 },
    { x: 82, y: 38 },
    { x: 68, y: 20 },
    { x: 59, y: 27 }
  );

  const wrap = document.createElement('div');
  wrap.className = 'g7-wrap';

  const title = document.createElement('div');
  title.className = 'g7-title';
  title.textContent = 'Созвездие наших моментов';

  const sub = document.createElement('div');
  sub.className = 'g7-sub';
  sub.textContent = 'Нажимай на мигающие звёздочки по порядку (от 1 до 7)';

  const sky = document.createElement('div');
  sky.className = 'g7-sky';

  const noteBox = document.createElement('div');
  noteBox.className = 'g7-note';
  noteBox.textContent = 'Зажги первую звезду, чтобы прочитать первое послание ✨';

    const story = document.createElement('div');
  story.className = 'g7-story';

  const storyTop = document.createElement('div');
  storyTop.className = 'g7-story-top';

  const storyImg = document.createElement('img');
  storyImg.className = 'g7-story-img';

  const storyControls = document.createElement('div');
  storyControls.style.display = 'flex';
  storyControls.style.alignItems = 'center';
  storyControls.style.justifyContent = 'center';
  storyControls.style.gap = '10px';
  storyControls.style.marginTop = '14px';
  storyControls.style.flexWrap = 'wrap';

  const prevBtn = document.createElement('button');
  prevBtn.type = 'button';
  prevBtn.className = 'g7-story-hint';
  prevBtn.style.marginTop = '0';
  prevBtn.style.cursor = 'pointer';
  prevBtn.textContent = '← Назад';

  const storyHint = document.createElement('div');
  storyHint.className = 'g7-story-hint';
  storyHint.style.marginTop = '0';
  storyHint.textContent = 'Нажми на экран, чтобы листать дальше ❤️';

  storyControls.appendChild(prevBtn);
  storyControls.appendChild(storyHint);

  story.appendChild(storyTop);
  story.appendChild(storyImg);
  story.appendChild(storyControls);
  document.body.appendChild(story);

  let photoFiles = new Array();
  let photoIdx = 0;

  fetch('photos/list.json')
    .then(function(r) { return r.json(); })
    .then(function(data) {
      if (Array.isArray(data)) {
        photoFiles = data;
      } else if (typeof data === 'string') {
        photoFiles = Array.of(data);
      }
    })
    .catch(function() {});

  function showPhoto(index) {
    if (photoFiles.length === 0) {
      story.remove();
      if (typeof onWin === 'function') onWin();
      return;
    }
    storyImg.style.opacity = '0.3';
    storyImg.src = 'photos/' + encodeURIComponent(photoFiles.at(index));
    storyTop.textContent = 'Воспоминание ' + (index + 1) + ' из ' + photoFiles.length + ' ❤️';
    storyImg.onload = function() {
      storyImg.style.opacity = '1';
    };
    prevBtn.style.display = index > 0 ? 'inline-block' : 'none';
    if (index >= photoFiles.length - 1) {
      storyHint.textContent = 'Нажми справа, чтобы открыть главный подарок 🎁';
    } else {
      storyHint.textContent = 'Слева — назад, справа — дальше ❤️';
    }
  }

  prevBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    if (photoIdx > 0) {
      photoIdx = photoIdx - 1;
      showPhoto(photoIdx);
    }
  });

  story.addEventListener('click', function(e) {
    const clickX = e.clientX;
    const screenW = window.innerWidth;
    if (clickX < screenW * 0.32) {
      if (photoIdx > 0) {
        photoIdx = photoIdx - 1;
        showPhoto(photoIdx);
      }
      return;
    }
    if (photoIdx < photoFiles.length - 1) {
      photoIdx = photoIdx + 1;
      showPhoto(photoIdx);
    } else {
      story.remove();
      if (typeof onWin === 'function') {
        onWin();
      }
    }
  });

  let currentStep = 0;
  const starButtons = new Array();

  function drawLine(p1, p2) {
    const w = sky.clientWidth || 340;
    const h = sky.clientHeight || 350;
    const x1 = (p1.x / 100) * w;
    const y1 = (p1.y / 100) * h;
    const x2 = (p2.x / 100) * w;
    const y2 = (p2.y / 100) * h;

    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);

    const line = document.createElement('div');
    line.className = 'g7-line';
    line.style.left = x1 + 'px';
    line.style.top = y1 + 'px';
    line.style.width = len + 'px';
    line.style.transform = 'rotate(' + angle + 'deg)';
    sky.appendChild(line);
  }

  for (let i = 0; i < coords.length; i++) {
    const pos = coords.at(i);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = i === 0 ? 'g7-star next' : 'g7-star';
    btn.style.left = pos.x + '%';
    btn.style.top = pos.y + '%';
    btn.textContent = String(i + 1);

    btn.addEventListener('click', function() {
      if (i !== currentStep) return;

      btn.classList.remove('next');
      btn.classList.add('active');
      noteBox.textContent = wishes.at(i);

      if (i > 0) {
        drawLine(coords.at(i - 1), pos);
      }

      currentStep = currentStep + 1;

      if (currentStep < coords.length) {
        starButtons.at(currentStep).classList.add('next');
      } else {
        drawLine(pos, coords.at(0));
        setTimeout(function() {
          story.style.display = 'flex';
          showPhoto(0);
        }, 1000);
      }
    });

    starButtons.push(btn);
    sky.appendChild(btn);
  }

  wrap.appendChild(title);
  wrap.appendChild(sub);
  wrap.appendChild(sky);
  wrap.appendChild(noteBox);
  area.appendChild(wrap);
};
