// === ИГРА 5: РАССОРТИРУЙ НОСОЧКИ ПО ПАРАМ НА ВРЕМЯ (12 ПАР) ===
window.startGame5 = function(area, onWin) {
    const styleId = 'game5-styles';
    if (!document.getElementById(styleId)) {
        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = Array.of(
            '.g5-wrap { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 8px; font-family: inherit; user-select: none; }',
            '.g5-header { text-align: center; color: #4a6fa5; }',
            '.g5-header p { margin: 3px 0 0; font-size: 13px; color: #6b7c93; }',
            '.g5-stats { display: flex; gap: 16px; align-items: center; background: #f0f7ff; padding: 6px 16px; border-radius: 20px; font-size: 14px; color: #3b5998; border: 1px solid #d0e3ff; }',
            '.g5-timer-warn { color: #e11d48; font-weight: 700; }',
            '.g5-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; width: min(92vw, 340px); background: #eef6ff; padding: 8px; border-radius: 18px; border: 2px solid #ffffff; box-shadow: 0 8px 20px rgba(100, 149, 237, 0.16); }',
            '.g5-card { aspect-ratio: 1 / 1; background: #ffffff; border-radius: 12px; display: flex; align-items: center; justify-content: center; cursor: pointer; border: 2px solid #dbeafe; transition: transform 0.16s, border-color 0.16s, opacity 0.22s; box-shadow: 0 2px 5px rgba(0,0,0,0.05); }',
            '.g5-card:hover { transform: translateY(-2px); }',
            '.g5-card.selected { border-color: #ff7eb3; background: #fff0f6; transform: scale(1.06); box-shadow: 0 0 10px rgba(255, 126, 179, 0.5); }',
            '.g5-card.matched { opacity: 0.22; pointer-events: none; transform: scale(0.88); border-color: #6ee7b7; }',
            '.g5-card.wrong { animation: g5Shake 0.3s ease; border-color: #fb7185; }',
            '@keyframes g5Shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }',
            '.g5-sock-icon { width: 44px; height: 44px; }',
            '.g5-btn { background: linear-gradient(135deg, #ffd1ff 0%, #fad0c4 100%); border: none; border-radius: 20px; padding: 8px 18px; color: #6d3b5b; font-weight: 600; font-size: 13px; cursor: pointer; box-shadow: 0 3px 8px rgba(250, 208, 196, 0.5); }',
            '.g5-msg { font-size: 14px; font-weight: 600; color: #e11d48; text-align: center; min-height: 18px; }'
        ).join('\n');
        document.head.appendChild(style);
    }
    const sockDesigns = Array.of(
        { id: 's1', main: '#f472b6', cuff: '#fbcfe8', stripe: '#ffffff', heel: '#db2777' },
        { id: 's2', main: '#60a5fa', cuff: '#bfdbfe', stripe: '#ffffff', heel: '#2563eb' },
        { id: 's3', main: '#34d399', cuff: '#a7f3d0', stripe: '#ffffff', heel: '#059669' },
        { id: 's4', main: '#fb923c', cuff: '#fed7aa', stripe: '#fff7ed', heel: '#ea580c' },
        { id: 's5', main: '#a78bfa', cuff: '#ddd6fe', stripe: '#ffffff', heel: '#7c3aed' },
        { id: 's6', main: '#fb7185', cuff: '#fecdd3', stripe: '#fff1f2', heel: '#e11d48' },
        { id: 's7', main: '#facc15', cuff: '#fef08a', stripe: '#ffffff', heel: '#ca8a04' },
        { id: 's8', main: '#38bdf8', cuff: '#bae6fd', stripe: '#f472b6', heel: '#0284c7' },
        { id: 's9', main: '#f9a8d4', cuff: '#60a5fa', stripe: '#fef08a', heel: '#ec4899' },
        { id: 's10', main: '#818cf8', cuff: '#c7d2fe', stripe: '#34d399', heel: '#4f46e5' },
        { id: 's11', main: '#2dd4bf', cuff: '#99f6e4', stripe: '#fb7185', heel: '#0d9488' },
        { id: 's12', main: '#e879f9', cuff: '#f5d0fe', stripe: '#ffffff', heel: '#c026d3' }
    );

    function makeSockSvg(design) {
        const svgNS = 'http://' + 'www.w3' + '.org/2000/svg';
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('xmlns', svgNS);
        svg.setAttribute('viewBox', '0 0 64 64');
        svg.setAttribute('class', 'g5-sock-icon');

        function el(tag, attrs) {
            const node = document.createElementNS(svgNS, tag);
            for (const k in attrs) node.setAttribute(k, attrs[k]);
            svg.appendChild(node);
            return node;
        }

        el('path', {
            d: 'M22 10 H40 V34 C40 42 35 47 26 51 L17 54 C12 56 8 52 10 47 C11 43 16 40 22 37 Z',
            fill: design.main,
            stroke: '#475569',
            'stroke-width': '2.4',
            'stroke-linejoin': 'round'
        });
        el('circle', { cx: '34', cy: '38', r: '5', fill: design.heel });
        el('rect', {
            x: '21', y: '8', width: '20', height: '8', rx: '3',
            fill: design.cuff, stroke: '#475569', 'stroke-width': '2.2'
        });
        el('line', {
            x1: '23', y1: '21', x2: '39', y2: '21',
            stroke: design.stripe, 'stroke-width': '3', 'stroke-linecap': 'round'
        });
        el('line', {
            x1: '23', y1: '27', x2: '39', y2: '27',
            stroke: design.stripe, 'stroke-width': '3', 'stroke-linecap': 'round'
        });

        return svg;
    }
    let cards = new Array();
    let selected = new Array();
    let matchedPairs = 0;
    let timeLeft = 55;
    let timerId = null;
    let gameOver = false;

    function stopTimer() {
        if (timerId !== null) {
            clearInterval(timerId);
            timerId = null;
        }
    }

    function initGame() {
        stopTimer();
        cards = new Array();
        sockDesigns.forEach(d => {
            cards.push({ design: d, matched: false });
            cards.push({ design: d, matched: false });
        });
        cards.sort(() => Math.random() - 0.5);
        selected = new Array();
        matchedPairs = 0;
        timeLeft = 55;
        gameOver = false;

        timerId = setInterval(() => {
            if (!document.body.contains(area)) {
                stopTimer();
                return;
            }
            if (gameOver) return;
            timeLeft--;
            updateTimerUI();
            if (timeLeft <= 0) {
                gameOver = true;
                stopTimer();
                render('⏰ Время вышло! Попробуй ещё раз 😊');
            }
        }, 1000);

        render('');
    }

    function updateTimerUI() {
        const tEl = document.getElementById('g5-time');
        if (tEl) {
            tEl.textContent = timeLeft + ' сек';
            if (timeLeft <= 10) tEl.classList.add('g5-timer-warn');
        }
    }

    function render(statusText) {
        area.textContent = '';

        const wrap = document.createElement('div');
        wrap.className = 'g5-wrap';

        const header = document.createElement('div');
        header.className = 'g5-header';
        const title = document.createElement('strong');
        title.textContent = '🧦 Собери все 12 пар носочков!';
        const desc = document.createElement('p');
        desc.textContent = 'Нажимай на два одинаковых носочка, пока не вышло время';
        header.appendChild(title);
        header.appendChild(desc);

        const stats = document.createElement('div');
        stats.className = 'g5-stats';
        const timeSpan = document.createElement('span');
        timeSpan.id = 'g5-time';
        timeSpan.textContent = timeLeft + ' сек';
        if (timeLeft <= 10) timeSpan.classList.add('g5-timer-warn');

        const pairsSpan = document.createElement('span');
        pairsSpan.textContent = 'Пары: ' + matchedPairs + '/12';
        stats.appendChild(timeSpan);
        stats.appendChild(pairsSpan);

        const grid = document.createElement('div');
        grid.className = 'g5-grid';

        cards.forEach((card, idx) => {
            const cell = document.createElement('div');
            cell.className = 'g5-card';
            if (card.matched) cell.classList.add('matched');
            if (selected.indexOf(idx) !== -1) cell.classList.add('selected');

            cell.appendChild(makeSockSvg(card.design));
            cell.addEventListener('click', () => handlePick(idx));
            grid.appendChild(cell);
        });

        const msg = document.createElement('div');
        msg.className = 'g5-msg';
        msg.textContent = statusText || '';

        const restartBtn = document.createElement('button');
        restartBtn.className = 'g5-btn';
        restartBtn.textContent = '🔄 Заново';
        restartBtn.addEventListener('click', initGame);

        wrap.appendChild(header);
        wrap.appendChild(stats);
        wrap.appendChild(grid);
        wrap.appendChild(msg);
        wrap.appendChild(restartBtn);
        area.appendChild(wrap);
    }

    function handlePick(idx) {
        if (gameOver || cards.at(idx).matched) return;

        if (selected.indexOf(idx) !== -1) {
            selected = new Array();
            render('');
            return;
        }

        selected.push(idx);

        if (selected.length === 1) {
            render('');
            return;
        }

        const firstIdx = selected.at(0);
        const secondIdx = selected.at(1);

        if (cards.at(firstIdx).design.id === cards.at(secondIdx).design.id) {
            cards.at(firstIdx).matched = true;
            cards.at(secondIdx).matched = true;
            selected = new Array();
            matchedPairs++;
            render('');

            if (matchedPairs === 12) {
                gameOver = true;
                stopTimer();
                setTimeout(() => {
                    if (typeof onWin === 'function') onWin();
                }, 450);
            }
        } else {
            render('');
            const allCards = area.querySelectorAll('.g5-card');
            if (allCards.item(firstIdx)) allCards.item(firstIdx).classList.add('wrong');
            if (allCards.item(secondIdx)) allCards.item(secondIdx).classList.add('wrong');
            selected = new Array();
            setTimeout(() => {
                if (!gameOver) render('');
            }, 320);
        }
    }

    initGame();
};
