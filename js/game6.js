// === ИГРА 6: РАСКРАСКА ПО НОМЕРАМ СТРОГО ПО КОНТУРАМ «КОЗОЧКА» ===
window.startGame6 = function(area, onWin) {
    const IMG_FILE = 'goat1.png';

    const styleId = 'game6-styles';
    if (!document.getElementById(styleId)) {
        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = Array.of(
            '.g6-wrap { display: flex; flex-direction: column; align-items: center; gap: 9px; padding: 6px; font-family: inherit; user-select: none; }',
            '.g6-header { text-align: center; color: #4a6fa5; }',
            '.g6-header p { margin: 2px 0 0; font-size: 12px; color: #6b7c93; }',
            '.g6-stats { background: #f0f7ff; padding: 4px 14px; border-radius: 20px; font-size: 13px; color: #3b5998; border: 1px solid #d0e3ff; }',
            '.g6-board { position: relative; width: min(88vw, 320px); aspect-ratio: 3 / 4; background: #ffffff; border-radius: 18px; border: 3px solid #dbeafe; box-shadow: 0 10px 25px rgba(100, 149, 237, 0.2); overflow: hidden; }',
            '.g6-canvas { width: 100%; height: 100%; display: block; cursor: pointer; }',
            '.g6-numbers-layer { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }',
            '.g6-badge { position: absolute; transform: translate(-50%, -50%); width: 19px; height: 19px; border-radius: 50%; background: rgba(255, 255, 255, 0.94); border: 1.5px solid #475569; color: #1e293b; font-size: 10px; font-weight: 800; display: flex; align-items: center; justify-content: center; box-shadow: 0 1px 4px rgba(0,0,0,0.22); pointer-events: auto; cursor: pointer; transition: transform 0.15s; }',
            '.g6-badge.hint-b { background: #fef08a; border-color: #ec4899; transform: translate(-50%, -50%) scale(1.18); }',
            '.g6-badge.shake { animation: g6Shake 0.28s ease; background: #fecdd3; border-color: #e11d48; }',
            '@keyframes g6Shake { 0%, 100% { transform: translate(-50%, -50%); } 30% { transform: translate(-62%, -50%); } 70% { transform: translate(-38%, -50%); } }',
            '.g6-palette { display: flex; flex-wrap: wrap; justify-content: center; gap: 5px; max-width: 360px; }',
            '.g6-swatch { display: flex; align-items: center; gap: 4px; padding: 4px 9px; border-radius: 15px; border: 2px solid #e2e8f0; background: #ffffff; cursor: pointer; font-size: 11.5px; font-weight: 700; color: #334155; transition: transform 0.15s; }',
            '.g6-swatch.active { border-color: #ec4899; transform: scale(1.08); box-shadow: 0 3px 10px rgba(236, 72, 153, 0.35); }',
            '.g6-swatch.done { opacity: 0.35; }',
            '.g6-dot { width: 14px; height: 14px; border-radius: 50%; border: 1px solid rgba(0,0,0,0.2); }'
        ).join('\n');
        document.head.appendChild(style);
    }

        const palette = Array.of(
        { num: 1, name: 'Рожки/Копытца', hex: '#fdba74' },
        { num: 2, name: 'Цветочки', hex: '#f472b6' },
        { num: 3, name: 'Серединки/Пояс', hex: '#fde047' },
        { num: 4, name: 'Козочка', hex: '#fef3c7' },
        { num: 5, name: 'Платье/Рукава', hex: '#c4b5fd' },
        { num: 6, name: 'Фартук/Воротник', hex: '#93c5fd' },
        { num: 7, name: 'Стебелёк/Лист', hex: '#6ee7b7' }
    );

    const zones = Array.of(
        { px: 38, py: 5, num: 1 },  // Левый рог (верх)
        { px: 40, py: 9, num: 1 },  // Левый рог (низ)
        { px: 61, py: 5, num: 1 },  // Правый рог (верх)
        { px: 59, py: 9, num: 1 },  // Правый рог (низ)
        { px: 60, py: 11, num: 3 }, // Серединка цветка на голове
        { px: 64, py: 12, num: 2 }, // Лепестки цветка на голове
        { px: 46, py: 12, num: 4 }, // Чёлка
        { px: 32, py: 14, num: 4 }, // Левое ушко
        { px: 68, py: 14, num: 4 }, // Правое ушко
        { px: 50, py: 23, num: 4 }, // Мордочка
        { px: 18, py: 27, num: 3 }, // Серединка цветка в руке
        { px: 18, py: 24, num: 2 }, // Лепестки цветка в руке
        { px: 23, py: 34, num: 7 }, // Листик на стебельке
        { px: 47, py: 35, num: 6 }, // Воротничок (левый)
        { px: 53, py: 35, num: 6 }, // Воротничок (правый)
        { px: 36, py: 39, num: 5 }, // Левый рукав
        { px: 63, py: 39, num: 5 }, // Правый рукав
        { px: 29, py: 41, num: 4 }, // Левая ручка
        { px: 66, py: 50, num: 4 }, // Правая ручка
        { px: 50, py: 42, num: 6 }, // Верх фартука
        { px: 50, py: 48, num: 3 }, // Поясок
        { px: 50, py: 63, num: 6 }, // Основной фартук
        { px: 50, py: 76, num: 3 }, // Полоска внизу фартука
        { px: 31, py: 66, num: 5 }, // Левая часть юбки
        { px: 69, py: 66, num: 5 }, // Правая часть юбки
        { px: 50, py: 85, num: 5 }, // Нижняя оборка платья
        { px: 44, py: 91, num: 4 }, // Левая ножка
        { px: 56, py: 91, num: 4 }, // Правая ножка
        { px: 44, py: 96, num: 1 }, // Левое копытце
        { px: 56, py: 96, num: 1 }  // Правое копытце
    );


    const state = zones.map(z => ({ zone: z, filled: false }));
    let activeNum = 1;
    let isWon = false;

    function hexToRgb(hex) {
        const clean = hex.replace('#', '');
        const num = parseInt(clean, 16);
        return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
    }

    function getHex(num) {
        const f = palette.find(p => p.num === num);
        return f ? f.hex : '#ffffff';
    }

    function countDone() {
        return state.filter(s => s.filled).length;
    }

    function isColorDone(num) {
        return state.every(s => s.zone.num !== num || s.filled);
    }

    function fillByContour(canvas, startX, startY, fillHex) {
        const ctx = canvas.getContext('2d');
        const w = canvas.width;
        const h = canvas.height;
        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;

        let sx = startX;
        let sy = startY;
        const checkPos = (sy * w + sx) * 4;
        if (data.at(checkPos) < 190) {
            let found = false;
            for (let dy = -6; dy <= 6 && !found; dy++) {
                for (let dx = -6; dx <= 6 && !found; dx++) {
                    const nx = sx + dx;
                    const ny = sy + dy;
                    if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
                        const np = (ny * w + nx) * 4;
                        if (data.at(np) > 210) {
                            sx = nx;
                            sy = ny;
                            found = true;
                        }
                    }
                }
            }
        }

        const rgb = hexToRgb(fillHex);
        const visited = new Uint8Array(w * h);
        const stack = new Int32Array(w * h * 2);
        let ptr = 0;
        stack.set(Array.of(sx, sy), ptr);
        ptr += 2;

        while (ptr > 0) {
            ptr -= 2;
            const x = stack.at(ptr);
            const y = stack.at(ptr + 1);
            const idx = y * w + x;

            if (visited.at(idx)) continue;
            visited.set(Array.of(1), idx);

            const p = idx * 4;
            const r = data.at(p);
            const g = data.at(p + 1);
            const b = data.at(p + 2);

            if (r < 195 && g < 195 && b < 195) continue;

            data.set(Array.of(rgb.r, rgb.g, rgb.b, 255), p);

            if (x > 1) { stack.set(Array.of(x - 1, y), ptr); ptr += 2; }
            if (x < w - 2) { stack.set(Array.of(x + 1, y), ptr); ptr += 2; }
            if (y > 1) { stack.set(Array.of(x, y - 1), ptr); ptr += 2; }
            if (y < h - 2) { stack.set(Array.of(x, y + 1), ptr); ptr += 2; }
        }

        ctx.putImageData(imgData, 0, 0);
    }

    area.textContent = '';

    const wrap = document.createElement('div');
    wrap.className = 'g6-wrap';

    const header = document.createElement('div');
    header.className = 'g6-header';
    const title = document.createElement('strong');
    title.textContent = '🐐 Раскрась козочку по номерам!';
    const desc = document.createElement('p');
    desc.textContent = 'Выбери цвет внизу и нажимай на цифры внутри контуров';
    header.appendChild(title);
    header.appendChild(desc);

    const stats = document.createElement('div');
    stats.className = 'g6-stats';

    const board = document.createElement('div');
    board.className = 'g6-board';

    const canvas = document.createElement('canvas');
    canvas.className = 'g6-canvas';
    canvas.width = 450;
    canvas.height = 600;

    const numLayer = document.createElement('div');
    numLayer.className = 'g6-numbers-layer';

    board.appendChild(canvas);
    board.appendChild(numLayer);

    const palWrap = document.createElement('div');
    palWrap.className = 'g6-palette';

    function updateUI() {
        stats.textContent = 'Раскрашено: ' + countDone() + ' / ' + state.length;
        numLayer.textContent = '';

        state.forEach((item, idx) => {
            if (item.filled) return;
            const z = item.zone;
            const badge = document.createElement('div');
            badge.id = 'g6-b-' + idx;
            badge.className = z.num === activeNum ? 'g6-badge hint-b' : 'g6-badge';
            badge.style.left = z.px + '%';
            badge.style.top = z.py + '%';
            badge.textContent = String(z.num);

            badge.addEventListener('click', () => {
                if (isWon) return;
                if (z.num === activeNum) {
                    const cx = Math.floor((z.px / 100) * canvas.width);
                    const cy = Math.floor((z.py / 100) * canvas.height);
                    try {
                        fillByContour(canvas, cx, cy, getHex(z.num));
                    } catch (err) {
                        desc.textContent = '⚠️ Запусти сайт через кнопку Go Live в VS Code!';
                        desc.style.color = '#e11d48';
                        return;
                    }
                    item.filled = true;
                    if (isColorDone(activeNum)) {
                        const next = palette.find(p => !isColorDone(p.num));
                        if (next) activeNum = next.num;
                    }
                    updateUI();

                    if (countDone() === state.length) {
                        isWon = true;
                        setTimeout(() => {
                            if (typeof onWin === 'function') onWin();
                        }, 800);
                    }
                } else {
                    badge.classList.remove('shake');
                    void badge.offsetWidth;
                    badge.classList.add('shake');
                }
            });

            numLayer.appendChild(badge);
        });

        palWrap.textContent = '';
        palette.forEach(p => {
            const btn = document.createElement('div');
            btn.className = 'g6-swatch';
            if (p.num === activeNum) btn.classList.add('active');
            if (isColorDone(p.num)) btn.classList.add('done');

            const dot = document.createElement('span');
            dot.className = 'g6-dot';
            dot.style.backgroundColor = p.hex;

            const txt = document.createElement('span');
            txt.textContent = p.num + ' · ' + p.name;

            btn.appendChild(dot);
            btn.appendChild(txt);
            btn.addEventListener('click', () => {
                activeNum = p.num;
                updateUI();
            });
            palWrap.appendChild(btn);
        });
    }

    const img = new Image();
    img.onload = function() {
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        const w = canvas.width;
        const h = canvas.height;
        const src = ctx.getImageData(0, 0, w, h);
        const out = ctx.createImageData(w, h);
        const s = src.data;
        const d = out.data;

        for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
                let isDark = false;
                for (let dy = -1; dy <= 1 && !isDark; dy++) {
                    for (let dx = -1; dx <= 1 && !isDark; dx++) {
                        const nx = x + dx;
                        const ny = y + dy;
                        if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
                            const np = (ny * w + nx) * 4;
                            if (s.at(np) < 225) isDark = true;
                        }
                    }
                }
                const p = (y * w + x) * 4;
                const val = isDark ? 30 : 255;
                d.set(Array.of(val, val, val, 255), p);
            }
        }
        ctx.putImageData(out, 0, 0);
        updateUI();
    };
    img.onerror = function() {
        desc.textContent = '⚠️ Файл ' + IMG_FILE + ' не найден рядом с index.html!';
        desc.style.color = '#e11d48';
    };
    img.src = IMG_FILE;

    wrap.appendChild(header);
    wrap.appendChild(stats);
    wrap.appendChild(board);
    wrap.appendChild(palWrap);
    area.appendChild(wrap);
};

