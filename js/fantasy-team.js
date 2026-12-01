function initializeHistoricalFantasyTeam() {
    const battersContainer = document.getElementById('fantasy-batters-groups');
    const pitchersContainer = document.getElementById('fantasy-pitchers-groups');
    const fieldMarkers = document.getElementById('fantasy-field-markers');
    const battingOrderControls = document.getElementById('fantasy-batting-order-controls');
    const progress = document.getElementById('fantasy-team-progress');
    const saveStatus = document.getElementById('fantasy-team-save-status');
    const candidateCount = document.getElementById('fantasy-team-player-count');
    const copyButton = document.getElementById('fantasy-team-copy');
    const clearButton = document.getElementById('fantasy-team-clear');
    const lineupTabs = [...document.querySelectorAll('#fantasy-lineup-tabs [role="tab"]')];
    const lineupLabel = document.getElementById('fantasy-lineup-label');
    const tabs = [
        document.getElementById('fantasy-batters-tab'),
        document.getElementById('fantasy-pitchers-tab')
    ];
    const panels = [
        document.getElementById('fantasy-batters-panel'),
        document.getElementById('fantasy-pitchers-panel')
    ];
    if (!battersContainer || !pitchersContainer || !fieldMarkers || !battingOrderControls || !progress || !saveStatus || !candidateCount || !copyButton || !clearButton
        || tabs.some(tab => !tab) || panels.some(panel => !panel) || lineupTabs.length !== 3 || !lineupLabel) return;
    const groupContainers = [battersContainer, pitchersContainer];
    let activeLineup = 1;
    let draggedLineupItem = null;

    const storageKey = 'cpbl-historical-fantasy-team-v1';
    const collator = new Intl.Collator('zh-Hant-TW');
    const playerNameAliases = { '陽岱剛': '陽岱鋼' };
    const candidateOptions = Object.fromEntries(
        Object.entries(fantasyAwardedPlayerGroups).map(([key, names]) => [key, [...new Set(names)].sort(collator.compare)])
    );
    candidateOptions.batter = [...candidateOptions.catcher, ...candidateOptions.infield, ...candidateOptions.outfield].sort(collator.compare);
    Object.entries(candidateOptions).forEach(([groupKey, names]) => {
        const datalist = document.createElement('datalist');
        datalist.id = `fantasy-player-options-${groupKey}`;
        names.forEach(playerName => {
            const option = document.createElement('option');
            option.value = playerName;
            datalist.appendChild(option);
        });
        document.getElementById('historical-fantasy-team-page').appendChild(datalist);
    });
    const groups = [
        {
            title: '野手守位',
            positions: [
                { key: 'catcher', label: '捕手', candidateGroup: 'catcher', fieldLabel: 'C', fieldX: 50, fieldY: 80, count: 3 },
                { key: 'first-base', label: '一壘手', candidateGroup: 'infield', fieldLabel: '1B', fieldX: 63, fieldY: 68, count: 3 },
                { key: 'second-base', label: '二壘手', candidateGroup: 'infield', fieldLabel: '2B', fieldX: 60, fieldY: 49, count: 3 },
                { key: 'third-base', label: '三壘手', candidateGroup: 'infield', fieldLabel: '3B', fieldX: 37, fieldY: 68, count: 3 },
                { key: 'shortstop', label: '游擊手', candidateGroup: 'infield', fieldLabel: 'SS', fieldX: 40, fieldY: 49, count: 3 },
                { key: 'left-field', label: '左外野手', candidateGroup: 'outfield', fieldLabel: 'LF', fieldX: 23, fieldY: 38, count: 3 },
                { key: 'center-field', label: '中外野手', candidateGroup: 'outfield', fieldLabel: 'CF', fieldX: 50, fieldY: 23, count: 3 },
                { key: 'right-field', label: '右外野手', candidateGroup: 'outfield', fieldLabel: 'RF', fieldX: 77, fieldY: 38, count: 3 },
                { key: 'designated-hitter', label: '指定打擊', candidateGroup: 'batter', fieldLabel: 'DH', fieldX: 80, fieldY: 74, count: 3 }
            ]
        },
        {
            title: '投手群',
            positions: [
                { key: 'starting-pitcher', label: '先發投手', candidateGroup: 'pitcher', count: 5 },
                { key: 'middle-relief', label: '中繼投手', candidateGroup: 'pitcher', count: 3 },
                { key: 'closer', label: '後援投手', candidateGroup: 'pitcher', count: 3 }
            ]
        }
    ];
    const positionsByKey = Object.fromEntries(groups.flatMap(group => group.positions.map(position => [position.key, position])));

    function readSavedTeam() {
        try {
            const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
            return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
        } catch {
            return {};
        }
    }

    function updateProgress() {
        const saved = readSavedTeam();
        let filled = 0;
        let total = 0;
        groups.forEach(group => group.positions.forEach(position => {
            for (let rank = 1; rank <= position.count; rank += 1) {
                total += 1;
                const name = saved[`fantasy-${position.key}-${rank}`];
                if (name && candidateOptions[position.candidateGroup].includes(name)) filled += 1;
            }
        }));
        progress.textContent = `目前填寫 ${filled} / ${total} 個名額`;
    }

    function getLineupPlayers(saved, lineupIndex) {
        return groups[0].positions
            .map((position, sourceIndex) => {
                const name = saved[`fantasy-${position.key}-${lineupIndex}`];
                if (!name || !candidateOptions[position.candidateGroup].includes(name)) return null;
                const storedOrder = Number(saved[`fantasy-${position.key}-${lineupIndex}-batting-order`]);
                return { position, name, sourceIndex, storedOrder: storedOrder >= 1 && storedOrder <= 9 ? storedOrder : null };
            })
            .filter(Boolean)
            .sort((a, b) => {
                if (a.storedOrder && b.storedOrder) return a.storedOrder - b.storedOrder || a.sourceIndex - b.sourceIndex;
                if (a.storedOrder) return -1;
                if (b.storedOrder) return 1;
                return a.sourceIndex - b.sourceIndex;
            })
            .map((player, index) => ({ ...player, order: index + 1 }));
    }

    function buildPositionCard(position, saved) {
        const card = document.createElement('article');
        card.className = 'fantasy-position-card';
        const heading = document.createElement('h5');
        heading.textContent = position.label;
        const list = document.createElement('ol');
        list.className = 'fantasy-player-slots';

        for (let rank = 1; rank <= position.count; rank += 1) {
            const item = document.createElement('li');
            const label = document.createElement('label');
            const input = document.createElement('input');
            const inputId = `fantasy-${position.key}-${rank}`;
            const savedName = typeof saved[inputId] === 'string' ? saved[inputId] : '';
            input.id = inputId;
            input.type = 'search';
            input.setAttribute('list', `fantasy-player-options-${position.candidateGroup}`);
            input.dataset.position = position.key;
            input.dataset.rank = String(rank);
            input.setAttribute('aria-label', `${position.label}第 ${rank} 名球員`);
            input.setAttribute('aria-autocomplete', 'list');
            input.placeholder = '搜尋或選擇球員';
            label.htmlFor = inputId;
            label.textContent = `第 ${rank} 名`;
            input.value = savedName;
            item.append(label, input);
            list.appendChild(item);
        }

        card.append(heading, list);
        return card;
    }

    function buildGroup(group, saved) {
        const section = document.createElement('section');
        section.className = 'fantasy-team-group';
        const heading = document.createElement('h4');
        heading.textContent = group.title;
        const cards = document.createElement('div');
        cards.className = 'fantasy-position-grid';
        group.positions.forEach(position => cards.appendChild(buildPositionCard(position, saved)));
        section.append(heading, cards);
        return section;
    }

    function buildFieldMarker(position, saved, lineupIndex) {
        const marker = document.createElement('button');
        marker.type = 'button';
        marker.className = 'fantasy-field-marker';
        marker.dataset.position = position.key;
        marker.style.left = `${position.fieldX}%`;
        marker.style.top = `${position.fieldY}%`;
        const lineupPlayer = getLineupPlayers(saved, lineupIndex).find(player => player.position.key === position.key);
        const name = lineupPlayer?.name || '';
        const order = lineupPlayer?.order;
        marker.setAttribute('aria-label', `${lineupTabs[lineupIndex - 1].textContent}${position.label}：${name || '尚未填寫'}${order ? `，第 ${order} 棒` : ''}，點選前往填寫`);
        const abbreviation = document.createElement('strong');
        abbreviation.className = 'fantasy-field-abbreviation';
        abbreviation.textContent = position.fieldLabel;
        const player = document.createElement('span');
        player.className = 'fantasy-field-player';
        player.textContent = `${order ? `${order}棒・` : ''}${name || '尚未填寫'}`;
        marker.append(abbreviation, player);
        marker.addEventListener('click', () => {
            document.getElementById(`fantasy-${position.key}-${lineupIndex}`)?.focus();
        });
        return marker;
    }

    function buildBattingOrderPanel(saved, lineupIndex) {
        const heading = document.createElement('h5');
        heading.className = 'fantasy-batting-order-title';
        heading.textContent = `${lineupTabs[lineupIndex - 1].textContent}棒次`;
        const hint = document.createElement('p');
        hint.className = 'fantasy-batting-order-hint';
        hint.textContent = '拖曳球員調整棒次；也可聚焦後用上下鍵排序。';
        const list = document.createElement('ol');
        list.className = 'fantasy-batting-order-list';
        list.setAttribute('aria-label', `${lineupTabs[lineupIndex - 1].textContent}棒次排序清單`);
        const lineupPlayers = getLineupPlayers(saved, lineupIndex);
        lineupPlayers.forEach((lineupPlayer, index) => {
            const { position, name } = lineupPlayer;
            const item = document.createElement('li');
            item.className = 'fantasy-batting-order-item';
            item.draggable = true;
            item.tabIndex = 0;
            item.dataset.position = position.key;
            item.setAttribute('aria-label', `第 ${index + 1} 棒，${position.label}，${name}；可拖曳調整順序`);
            const orderNumber = document.createElement('span');
            orderNumber.className = 'fantasy-batting-order-number';
            orderNumber.textContent = String(index + 1);
            const label = document.createElement('span');
            label.className = 'fantasy-batting-order-position';
            label.textContent = position.fieldLabel;
            const player = document.createElement('span');
            player.className = 'fantasy-batting-order-player';
            player.dataset.playerPosition = position.key;
            player.textContent = name;
            const handle = document.createElement('span');
            handle.className = 'fantasy-batting-order-handle';
            handle.setAttribute('aria-hidden', 'true');
            handle.textContent = '⠿';
            item.append(orderNumber, label, player, handle);
            list.appendChild(item);
        });
        if (!lineupPlayers.length) {
            const empty = document.createElement('p');
            empty.className = 'fantasy-batting-order-empty';
            empty.textContent = '先從下方守位名單選擇球員，再拖曳排列棒次。';
            battingOrderControls.replaceChildren(heading, hint, empty);
            return;
        }
        battingOrderControls.replaceChildren(heading, hint, list);
    }

    function renderFieldboard(saved = readSavedTeam()) {
        lineupTabs.forEach((tab, index) => {
            const selected = index + 1 === activeLineup;
            tab.setAttribute('aria-selected', String(selected));
            tab.tabIndex = selected ? 0 : -1;
        });
        lineupLabel.textContent = lineupTabs[activeLineup - 1].textContent;
        fieldMarkers.replaceChildren(...groups[0].positions.map(position => buildFieldMarker(position, saved, activeLineup)));
        buildBattingOrderPanel(saved, activeLineup);
    }

    function render() {
        const saved = readSavedTeam();
        let removedIneligibleSelections = false;
        groups.forEach(group => group.positions.forEach(position => {
            for (let rank = 1; rank <= position.count; rank += 1) {
                const key = `fantasy-${position.key}-${rank}`;
                const savedName = saved[key];
                if (savedName && !(candidateOptions[position.candidateGroup] || []).includes(savedName)) {
                    delete saved[key];
                    delete saved[`${key}-batting-order`];
                    removedIneligibleSelections = true;
                }
                const orderKey = `${key}-batting-order`;
                if (saved[orderKey] && (!/^[1-9]$/.test(saved[orderKey]) || !candidateOptions[position.candidateGroup].includes(savedName))) {
                    delete saved[orderKey];
                    removedIneligibleSelections = true;
                }
            }
        }));
        if (removedIneligibleSelections) {
            try {
                localStorage.setItem(storageKey, JSON.stringify(saved));
                saveStatus.textContent = '已移除不符合守位類別的舊選擇，名單已更新。';
            } catch {
                saveStatus.textContent = '已更新可選球員；瀏覽器儲存空間無法同步清理舊選擇。';
            }
        }
        groupContainers.forEach((groupContainer, index) => {
            groupContainer.replaceChildren(buildGroup(groups[index], saved));
        });
        renderFieldboard(saved);
        updateProgress();
    }

    function collectSelections() {
        const saved = readSavedTeam();
        const selections = {};
        groups.forEach(group => group.positions.forEach(position => {
            for (let rank = 1; rank <= position.count; rank += 1) {
                const playerId = `fantasy-${position.key}-${rank}`;
                const orderId = `${playerId}-batting-order`;
                if (candidateOptions[position.candidateGroup].includes(saved[playerId])) {
                    selections[playerId] = saved[playerId];
                    if (/^[1-9]$/.test(saved[orderId] || '')) selections[orderId] = saved[orderId];
                }
            }
        }));
        [...document.querySelectorAll('#historical-fantasy-team-page input[data-position]')].forEach(input => {
            const position = positionsByKey[input.dataset.position];
            if (position && candidateOptions[position.candidateGroup].includes(input.value)) selections[input.id] = input.value;
            else delete selections[input.id];
        });
        groups[0].positions.forEach(position => {
            for (let rank = 1; rank <= position.count; rank += 1) {
                const playerId = `fantasy-${position.key}-${rank}`;
                if (!selections[playerId]) delete selections[`${playerId}-batting-order`];
            }
        });
        return selections;
    }

    function formatBallot() {
        const lines = ['中職歷史夢幻隊'];
        const selections = collectSelections();
        groups.forEach(group => {
            lines.push('', `【${group.title}】`);
            group.positions.forEach(position => {
                lines.push(`${position.label}：`);
                for (let rank = 1; rank <= position.count; rank += 1) {
                    const inputId = `fantasy-${position.key}-${rank}`;
                    const order = position.fieldLabel
                        ? getLineupPlayers(selections, rank).find(lineupPlayer => lineupPlayer.position.key === position.key)?.order
                        : null;
                    const player = selections[inputId] || '（未填）';
                    lines.push(`  ${rank}. ${player}${position.fieldLabel && order ? `（第 ${order} 棒）` : ''}`);
                }
            });
        });
        return lines.join('\n');
    }

    function handleInput(event) {
        const control = event.target;
        if (!(control instanceof HTMLInputElement) || !control.dataset.position) return;
        const position = positionsByKey[control.dataset.position];
        if (!position) return;
        const changedLineup = Number(control.dataset.rank);
        let statusMessage = '已自動儲存於這個瀏覽器。';
        const candidates = candidateOptions[position.candidateGroup];
        const playerName = playerNameAliases[control.value] || control.value;
        if (playerName !== control.value) control.value = playerName;
        if (event.type === 'input' && playerName && !candidates.includes(playerName)) {
            saveStatus.textContent = '搜尋中，請從下拉清單選擇球員。';
            if (changedLineup === activeLineup) updateFieldMarker(position, activeLineup);
            return;
        }
        if (event.type === 'change' && playerName && !candidates.includes(playerName)) {
            control.value = '';
            statusMessage = '請從下拉清單選擇名單中的球員。';
        }
        try {
            localStorage.setItem(storageKey, JSON.stringify(collectSelections()));
            saveStatus.textContent = statusMessage;
        } catch {
            saveStatus.textContent = '無法使用瀏覽器儲存空間；目前填寫內容仍保留在頁面中。';
        }
        if (position.fieldLabel && (candidates.includes(control.value) || event.type === 'change')) {
            const orderedSelections = saveLineupOrder(changedLineup);
            if (changedLineup === activeLineup) renderFieldboard(orderedSelections);
        } else if (changedLineup === activeLineup) {
            updateFieldMarker(position, activeLineup);
        }
        updateProgress();
    }

    function saveLineupOrder(lineupIndex, draggedPositionKeys = null) {
        const selections = collectSelections();
        const available = getLineupPlayers(selections, lineupIndex);
        const byKey = new Map(available.map(player => [player.position.key, player]));
        let ordered = available;
        if (draggedPositionKeys) {
            const draggedOrder = draggedPositionKeys.map(key => byKey.get(key)).filter(Boolean);
            const included = new Set(draggedOrder.map(player => player.position.key));
            ordered = [...draggedOrder, ...available.filter(player => !included.has(player.position.key))];
        }
        groups[0].positions.forEach(position => delete selections[`fantasy-${position.key}-${lineupIndex}-batting-order`]);
        ordered.forEach((player, index) => {
            selections[`fantasy-${player.position.key}-${lineupIndex}-batting-order`] = String(index + 1);
        });
        try {
            localStorage.setItem(storageKey, JSON.stringify(selections));
            saveStatus.textContent = '棒次已自動儲存；拖曳球員可調整順序。';
        } catch {
            saveStatus.textContent = '無法使用瀏覽器儲存空間；棒次目前只保留在頁面中。';
        }
        return selections;
    }

    function updateFieldMarker(position, lineupIndex) {
        const marker = fieldMarkers.querySelector(`[data-position="${position.key}"]`);
        const input = document.getElementById(`fantasy-${position.key}-${lineupIndex}`);
        const name = input && candidateOptions[position.candidateGroup].includes(input.value) ? input.value : '';
        const lineupPlayer = getLineupPlayers(readSavedTeam(), lineupIndex).find(player => player.position.key === position.key);
        const battingOrder = lineupPlayer?.order;
        const panelPlayer = battingOrderControls.querySelector(`[data-player-position="${position.key}"]`);
        if (panelPlayer) panelPlayer.textContent = name || '尚未選擇';
        if (!marker) return;
        marker.querySelector('.fantasy-field-player').textContent = `${battingOrder ? `${battingOrder}棒・` : ''}${name || '尚未填寫'}`;
        marker.setAttribute('aria-label', `${lineupTabs[lineupIndex - 1].textContent}${position.label}：${name || '尚未填寫'}${battingOrder ? `，第 ${battingOrder} 棒` : ''}，點選前往填寫`);
    }

    groupContainers.forEach(groupContainer => {
        groupContainer.addEventListener('input', handleInput);
        groupContainer.addEventListener('change', handleInput);
    });
    battingOrderControls.addEventListener('dragstart', event => {
        const item = event.target.closest('.fantasy-batting-order-item');
        if (!item) return;
        draggedLineupItem = item;
        item.classList.add('is-dragging');
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', item.dataset.position);
    });
    battingOrderControls.addEventListener('dragover', event => {
        const target = event.target.closest('.fantasy-batting-order-item');
        if (!draggedLineupItem || !target || draggedLineupItem === target) return;
        event.preventDefault();
        const bounds = target.getBoundingClientRect();
        const insertAfter = event.clientY > bounds.top + bounds.height / 2;
        target.parentElement.insertBefore(draggedLineupItem, insertAfter ? target.nextSibling : target);
    });
    battingOrderControls.addEventListener('drop', event => {
        if (!draggedLineupItem) return;
        event.preventDefault();
        const list = battingOrderControls.querySelector('.fantasy-batting-order-list');
        const orderedKeys = [...list.querySelectorAll('.fantasy-batting-order-item')].map(item => item.dataset.position);
        const selections = saveLineupOrder(activeLineup, orderedKeys);
        draggedLineupItem.classList.remove('is-dragging');
        draggedLineupItem = null;
        renderFieldboard(selections);
        updateProgress();
    });
    battingOrderControls.addEventListener('dragend', () => {
        draggedLineupItem?.classList.remove('is-dragging');
        draggedLineupItem = null;
    });
    battingOrderControls.addEventListener('keydown', event => {
        const item = event.target.closest('.fantasy-batting-order-item');
        if (!item || (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')) return;
        const sibling = event.key === 'ArrowUp' ? item.previousElementSibling : item.nextElementSibling;
        if (!sibling) return;
        event.preventDefault();
        if (event.key === 'ArrowUp') item.parentElement.insertBefore(item, sibling);
        else item.parentElement.insertBefore(sibling, item);
        const positionKey = item.dataset.position;
        const list = battingOrderControls.querySelector('.fantasy-batting-order-list');
        const orderedKeys = [...list.querySelectorAll('.fantasy-batting-order-item')].map(row => row.dataset.position);
        const selections = saveLineupOrder(activeLineup, orderedKeys);
        renderFieldboard(selections);
        updateProgress();
        battingOrderControls.querySelector(`[data-position="${positionKey}"]`)?.focus();
    });

    function selectTab(index, moveFocus = false) {
        tabs.forEach((tab, tabIndex) => {
            const selected = tabIndex === index;
            tab.setAttribute('aria-selected', String(selected));
            tab.tabIndex = selected ? 0 : -1;
            panels[tabIndex].hidden = !selected;
        });
        if (moveFocus) tabs[index].focus();
    }

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => selectTab(index));
        tab.addEventListener('keydown', event => {
            let nextIndex = null;
            if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % tabs.length;
            if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index + tabs.length - 1) % tabs.length;
            if (event.key === 'Home') nextIndex = 0;
            if (event.key === 'End') nextIndex = tabs.length - 1;
            if (nextIndex === null) return;
            event.preventDefault();
            selectTab(nextIndex, true);
        });
    });

    function selectLineup(index, moveFocus = false) {
        activeLineup = index + 1;
        render();
        if (moveFocus) lineupTabs[index].focus();
    }

    lineupTabs.forEach((tab, index) => {
        tab.addEventListener('click', () => selectLineup(index));
        tab.addEventListener('keydown', event => {
            let nextIndex = null;
            if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % lineupTabs.length;
            if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index + lineupTabs.length - 1) % lineupTabs.length;
            if (event.key === 'Home') nextIndex = 0;
            if (event.key === 'End') nextIndex = lineupTabs.length - 1;
            if (nextIndex === null) return;
            event.preventDefault();
            selectLineup(nextIndex, true);
        });
    });

    copyButton.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(formatBallot());
            saveStatus.textContent = '夢幻隊名單已複製。';
        } catch {
            saveStatus.textContent = '目前瀏覽器無法存取剪貼簿，請確認網站使用安全連線後再試。';
        }
    });

    clearButton.addEventListener('click', () => {
        if (!Object.keys(collectSelections()).length) {
            saveStatus.textContent = '目前沒有已填寫的球員名單。';
            return;
        }
        if (!window.confirm('要清除所有已填寫的球員名單嗎？')) return;
        try {
            localStorage.removeItem(storageKey);
            render();
            saveStatus.textContent = '已清除夢幻隊名單。';
        } catch {
            document.querySelectorAll('#historical-fantasy-team-page input[data-position]').forEach(input => { input.value = ''; });
            renderFieldboard({});
            groups[0].positions.forEach(position => {
                const marker = fieldMarkers.querySelector(`[data-position="${position.key}"]`);
                if (!marker) return;
                marker.querySelector('.fantasy-field-player').textContent = '尚未填寫';
                marker.setAttribute('aria-label', `${lineupTabs[activeLineup - 1].textContent}${position.label}：尚未填寫，點選前往填寫`);
            });
            updateProgress();
            saveStatus.textContent = '名單已從畫面清除，但瀏覽器儲存失敗；重新整理後可能恢復。';
        }
    });

    candidateCount.textContent = `內野 ${candidateOptions.infield.length}・外野 ${candidateOptions.outfield.length}・捕手 ${candidateOptions.catcher.length}・投手 ${candidateOptions.pitcher.length}（已排除洋將）`;
    render();
}
