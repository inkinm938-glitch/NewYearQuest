// === ИГРА 4: СОБЕРИ УЮТНЫЙ ДОМИК (ПАЗЛ 3x3) ===
window.startGame4 = function(area, onWin) {
    const styleId = 'game4-styles';
    if (!document.getElementById(styleId)) {
        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = [
            '.g4-wrap { display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 10px; font-family: inherit; user-select: none; }',
            '.g4-header { text-align: center; color: #4a6fa5; }',
            '.g4-header p { margin: 4px 0 0; font-size: 14px; color: #6b7c93; }',
            '.g4-stats { display: flex; gap: 16px; align-items: center; background: #f0f7ff; padding: 6px 16px; border-radius: 20px; font-size: 14px; color: #3b5998; border: 1px solid #d0e3ff; }',
            '.g4-board { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; width: min(86vw, 312px); height: min(86vw, 312px); background: #d8e8f8; padding: 6px; border-radius: 16px; box-shadow: 0 8px 20px rgba(100, 149, 237, 0.18); border: 2px solid #ffffff; }',
            '.g4-tile { position: relative; width: 100%; height: 100%; border-radius: 10px; cursor: pointer; background-repeat: no-repeat; background-size: 300% 300%; transition: transform 0.2s ease, box-shadow 0.2s ease; box-shadow: 0 2px 5px rgba(0,0,0,0.08); }',
            '.g4-tile:hover { transform: scale(0.97); }',
            '.g4-tile.selected { outline: 3px solid #ff7eb3; transform: scale(0.93); box-shadow: 0 0 12px rgba(255, 126, 179, 0.6); z-index: 2; }',
            '.g4-tile.correct-flash { animation: g4Pulse 0.4s ease; }',
            '@keyframes g4Pulse { 0% { transform: scale(1); } 50% { transform: scale(1.04); } 100% { transform: scale(1); } }',
            '.g4-controls { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }',
            '.g4-btn { background: linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%); border: none; border-radius: 20px; padding: 8px 16px; color: #2c4a70; font-weight: 600; font-size: 13px; cursor: pointer; box-shadow: 0 3px 8px rgba(161, 196, 253, 0.4); transition: transform 0.15s; }',
            '.g4-btn:active { transform: scale(0.95); }',
            '.g4-btn-hint { background: linear-gradient(135deg, #ffd1ff 0%, #fad0c4 100%); color: #6d3b5b; }',
            '.g4-preview-overlay { position: fixed; inset: 0; background: rgba(30, 45, 70, 0.65); display: flex; align-items: center; justify-content: center; z-index: 9999; backdrop-filter: blur(3px); }',
            '.g4-preview-box { background: #fff; padding: 16px; border-radius: 20px; text-align: center; max-width: 90vw; box-shadow: 0 10px 30px rgba(0,0,0,0.25); }',
            '.g4-preview-img { width: min(75vw, 280px); height: min(75vw, 280px); border-radius: 12px; display: block; margin: 10px auto 12px; }'
        ].join('\n');
        document.head.appendChild(style);
    }
    function createHouseDataUrl() {
        const svgNS = 'http://' + 'www.w3' + '.org/2000/svg';
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('xmlns', svgNS);
        svg.setAttribute('viewBox', '0 0 300 300');

        function addEl(tag, attrs, parent) {
            const el = document.createElementNS(svgNS, tag);
            for (const k in attrs) el.setAttribute(k, attrs[k]);
            (parent || svg).appendChild(el);
            return el;
        }

        const defs = addEl('defs', {});
        const sky = addEl('linearGradient', { id: 'g4sky', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
        addEl('stop', { offset: '0%', 'stop-color': '#89b4fa' }, sky);
        addEl('stop', { offset: '100%', 'stop-color': '#e0f2fe' }, sky);

        const roof = addEl('linearGradient', { id: 'g4roof', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
        addEl('stop', { offset: '0%', 'stop-color': '#f472b6' }, roof);
        addEl('stop', { offset: '100%', 'stop-color': '#db2777' }, roof);

        const wall = addEl('linearGradient', { id: 'g4wall', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
        addEl('stop', { offset: '0%', 'stop-color': '#fffbeb' }, wall);
        addEl('stop', { offset: '100%', 'stop-color': '#fef3c7' }, wall);

        addEl('rect', { width: '300', height: '300', fill: 'url(#g4sky)' });
        addEl('circle', { cx: '55', cy: '55', r: '22', fill: '#fef08a', opacity: '0.9' });
        addEl('circle', { cx: '63', cy: '50', r: '19', fill: '#89b4fa' });

        [[110, 35, 3], [245, 45, 4], [265, 95, 2.5], [30, 115, 3]].forEach(s => {
            addEl('circle', { cx: s[0], cy: s[1], r: s[2], fill: '#ffffff', opacity: '0.85' });
        });

        addEl('polygon', { points: '45,145 20,210 70,210', fill: '#34d399' });
        addEl('polygon', { points: '45,120 25,175 65,175', fill: '#6ee7b7' });
        addEl('polygon', { points: '255,150 230,215 280,215', fill: '#34d399' });
        addEl('polygon', { points: '255,125 235,180 275,180', fill: '#6ee7b7' });

        addEl('ellipse', { cx: '150', cy: '275', rx: '180', ry: '65', fill: '#ffffff' });
        addEl('ellipse', { cx: '70', cy: '285', rx: '110', ry: '45', fill: '#f0f9ff' });

        addEl('rect', { x: '195', y: '75', width: '24', height: '45', rx: '4', fill: '#be185d' });
        addEl('circle', { cx: '207', cy: '60', r: '7', fill: '#ffffff', opacity: '0.75' });
        addEl('circle', { cx: '215', cy: '45', r: '9', fill: '#ffffff', opacity: '0.55' });
        addEl('circle', { cx: '208', cy: '30', r: '6', fill: '#ffffff', opacity: '0.4' });

        addEl('rect', { x: '75', y: '140', width: '150', height: '110', rx: '8', fill: 'url(#g4wall)', stroke: '#f59e0b', 'stroke-width': '3' });
        [168, 196, 224].forEach(y => addEl('line', { x1: '75', y1: y, x2: '225', y2: y, stroke: '#fde68a', 'stroke-width': '2' }));

        addEl('polygon', { points: '150,65 55,148 245,148', fill: 'url(#g4roof)', stroke: '#9d174d', 'stroke-width': '3', 'stroke-linejoin': 'round' });
        addEl('path', { d: 'M55,148 Q150,65 245,148 Q235,158 220,146 Q200,158 185,144 Q165,156 150,142 Q135,156 115,144 Q100,158 80,146 Q65,158 55,148 Z', fill: '#ffffff' });

        addEl('circle', { cx: '150', cy: '115', r: '15', fill: '#fef08a', stroke: '#9d174d', 'stroke-width': '3' });
        addEl('line', { x1: '150', y1: '100', x2: '150', y2: '130', stroke: '#9d174d', 'stroke-width': '2' });
        addEl('line', { x1: '135', y1: '115', x2: '165', y2: '115', stroke: '#9d174d', 'stroke-width': '2' });

        addEl('rect', { x: '132', y: '185', width: '36', height: '65', rx: '18', fill: '#f472b6', stroke: '#9d174d', 'stroke-width': '3' });
        addEl('circle', { cx: '160', cy: '220', r: '3', fill: '#fef08a' });
        addEl('circle', { cx: '150', cy: '205', r: '8', fill: 'none', stroke: '#10b981', 'stroke-width': '4' });
        addEl('circle', { cx: '150', cy: '197', r: '2.5', fill: '#ef4444' });

        [[90, 105], [180, 195]].forEach(w => {
            addEl('rect', { x: w[0], y: '180', width: '30', height: '32', rx: '5', fill: '#fde047', stroke: '#d97706', 'stroke-width': '3' });
            addEl('line', { x1: w[1], y1: '180', x2: w[1], y2: '212', stroke: '#d97706', 'stroke-width': '2' });
            addEl('line', { x1: w[0], y1: '196', x2: w[0] + 30, y2: '196', stroke: '#d97706', 'stroke-width': '2' });
        });

        [[85, 153, '#f43f5e'], [110, 155, '#38bdf8'], [135, 153, '#facc15'], [165, 153, '#34d399'], [190, 155, '#f43f5e'], [215, 153, '#38bdf8']].forEach(l => {
            addEl('circle', { cx: l[0], cy: l[1], r: '4', fill: l[2] });
        });

        addEl('polygon', { points: '135,250 165,250 185,300 115,300', fill: '#e2e8f0' });

        const xml = new XMLSerializer().serializeToString(svg);
        return 'data:image/svg+xml;utf8,' + encodeURIComponent(xml);
    }
    const imgDataUrl = createHouseDataUrl();
    let order = Array.from({ length: 9 }, (_, i) => i);
    let selectedIdx = null;
    let moves = 0;
    let isSolved = false;

    function shuffleBoard() {
        do {
            for (let i = order.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                const tmp = order[i];
                order[i] = order[j];
                order[j] = tmp;
            }
        } while (order.every((val, idx) => val === idx));
        selectedIdx = null;
        moves = 0;
        isSolved = false;
    }

    function countCorrect() {
        return order.filter((val, idx) => val === idx).length;
    }

    function render() {
        area.textContent = '';

        const wrap = document.createElement('div');
        wrap.className = 'g4-wrap';

        const header = document.createElement('div');
        header.className = 'g4-header';
        const title = document.createElement('strong');
        title.textContent = '🏠 Собери уютный зимний домик';
        const desc = document.createElement('p');
        desc.textContent = 'Нажимай на два кусочка, чтобы поменять их местами';
        header.appendChild(title);
        header.appendChild(desc);

        const stats = document.createElement('div');
        stats.className = 'g4-stats';
        const sMoves = document.createElement('span');
        sMoves.textContent = 'Ходов: ' + moves;
        const sReady = document.createElement('span');
        sReady.textContent = 'Собрано: ' + countCorrect() + '/9';
        stats.appendChild(sMoves);
        stats.appendChild(sReady);

        const board = document.createElement('div');
        board.className = 'g4-board';

        order.forEach((pieceId, currentPos) => {
            const tile = document.createElement('div');
            tile.className = 'g4-tile';
            if (selectedIdx === currentPos) tile.classList.add('selected');

            const origRow = Math.floor(pieceId / 3);
            const origCol = pieceId % 3;
            tile.style.backgroundImage = 'url("' + imgDataUrl + '")';
            tile.style.backgroundPosition = (origCol * 50) + '% ' + (origRow * 50) + '%';

            tile.addEventListener('click', () => handleTileClick(currentPos));
            board.appendChild(tile);
        });

        const controls = document.createElement('div');
        controls.className = 'g4-controls';

        const hintBtn = document.createElement('button');
        hintBtn.className = 'g4-btn g4-btn-hint';
        hintBtn.textContent = '👀 Подсказка';
        hintBtn.addEventListener('click', showHint);

        const shuffleBtn = document.createElement('button');
        shuffleBtn.className = 'g4-btn';
        shuffleBtn.textContent = '🔄 Перемешать';
        shuffleBtn.addEventListener('click', () => {
            if (isSolved) return;
            shuffleBoard();
            render();
        });

        controls.appendChild(hintBtn);
        controls.appendChild(shuffleBtn);

        wrap.appendChild(header);
        wrap.appendChild(stats);
        wrap.appendChild(board);
        wrap.appendChild(controls);
        area.appendChild(wrap);
    }

    function handleTileClick(pos) {
        if (isSolved) return;

        if (selectedIdx === null) {
            selectedIdx = pos;
            render();
        } else if (selectedIdx === pos) {
            selectedIdx = null;
            render();
        } else {
            const tmp = order[selectedIdx];
            order[selectedIdx] = order[pos];
            order[pos] = tmp;
            selectedIdx = null;
            moves++;
            render();

            if (countCorrect() === 9) {
                isSolved = true;
                document.querySelectorAll('.g4-tile').forEach(t => t.classList.add('correct-flash'));
                setTimeout(() => {
                    if (typeof onWin === 'function') onWin();
                }, 650);
            }
        }
    }

    function showHint() {
        const overlay = document.createElement('div');
        overlay.className = 'g4-preview-overlay';

        const box = document.createElement('div');
        box.className = 'g4-preview-box';

        const label = document.createElement('strong');
        label.style.color = '#4a6fa5';
        label.textContent = 'Вот как должен выглядеть домик:';

        const img = document.createElement('img');
        img.className = 'g4-preview-img';
        img.src = imgDataUrl;

        const closeBtn = document.createElement('button');
        closeBtn.className = 'g4-btn';
        closeBtn.textContent = 'Понятно, закрыть';
        closeBtn.addEventListener('click', () => overlay.remove());

        box.appendChild(label);
        box.appendChild(img);
        box.appendChild(closeBtn);
        overlay.appendChild(box);

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) overlay.remove();
        });

        document.body.appendChild(overlay);
    }

    shuffleBoard();
    render();
};
