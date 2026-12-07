function initializeTeamProfileDialog() {
    const dialog = document.getElementById('team-profile-dialog');
    const closeButton = document.getElementById('team-profile-close');
    if (!dialog || !closeButton) return;

    document.querySelectorAll('.team-profile-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => dialog.showModal());
    });
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
}

function initializeChampionGameDialog() {
    const tableBody = document.getElementById('team-history-body');
    const dialog = document.getElementById('champion-game-dialog');
    const closeButton = document.getElementById('champion-game-close');
    if (!tableBody || !dialog || !closeButton) return;

    tableBody.addEventListener('click', event => {
        if (!(event.target instanceof Element)) return;
        const trigger = event.target.closest('.champion-mark-trigger');
        if (!trigger) return;

        dialog.showModal();
        requestAnimationFrame(() => {
            const title = dialog.querySelector('#champion-game-title');
            if (!dialog.open || !title) return;
            const dialogBounds = dialog.getBoundingClientRect();
            const titleBounds = title.getBoundingClientRect();
            launchChampionshipConfetti({
                x: titleBounds.left + titleBounds.width / 2 - dialogBounds.left,
                y: titleBounds.top + titleBounds.height / 2 - dialogBounds.top
            }, trigger.closest('.team-cell')?.dataset.team, false, dialog);
        });
    });
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
}

function getTaiwanSeriesLogoKey(teamName, year) {
    if (teamName === '統一獅' || teamName === '統一7-ELEVEn獅') {
        if (year <= 1990) return '統一獅1';
        if (year <= 1992) return '統一獅2';
        if (year <= 2003) return '統一獅3';
        if (year <= 2006) return '統一獅4';
        if (year <= 2008) return '統一獅5';
        return '統一7-ELEVEn獅';
    }
    if (teamName === '味全龍' && year <= 1999) return '味全龍1';
    if (teamName === 'Lamigo桃猿' && year >= 2017) return 'Lamigo桃猿1';
    if (teamName === 'La New熊' || teamName === 'LaNew熊') return 'LaNew 熊';
    if (teamName === '樂天桃猿') return 'Rakuten Monkeys';
    return teamName;
}

function createTaiwanSeriesTeamPanel(teamName, wins, label, year) {
    const panel = document.createElement('div');
    panel.className = `taiwan-series-team ${label === '冠軍' || label === '年度總冠軍' ? 'is-champion' : 'is-runner-up'}`;
    const logoKey = getTaiwanSeriesLogoKey(teamName, year);
    const logoPath = teamLogos[logoKey] || teamLogos[teamName];
    if (logoPath) {
        const logo = document.createElement('img');
        logo.className = 'taiwan-series-team-logo';
        logo.src = logoPath;
        logo.alt = `${teamName}隊徽`;
        logo.onerror = () => logo.remove();
        panel.appendChild(logo);
    }
    const name = document.createElement('strong');
    name.className = 'taiwan-series-team-name';
    name.textContent = teamName;
    const result = document.createElement('span');
    result.className = 'taiwan-series-team-result';
    result.textContent = wins === null ? label : `${wins} 勝・${label}`;
    panel.append(name, result);
    return panel;
}

function initializeTaiwanSeriesDialog() {
    const tableBody = document.getElementById('team-history-body');
    const dialog = document.getElementById('taiwan-series-dialog');
    const content = document.getElementById('taiwan-series-content');
    const closeButton = document.getElementById('taiwan-series-close');
    if (!tableBody || !dialog || !content || !closeButton) return;

    tableBody.addEventListener('click', event => {
        if (!(event.target instanceof Element)) return;
        const trigger = event.target.closest('.champion-series-trigger');
        if (!trigger) return;
        const year = Number(trigger.dataset.year);
        const series = taiwanSeriesData[year];
        if (!series) return;

        content.replaceChildren();
        const kicker = document.createElement('p');
        kicker.className = 'section-kicker';
        kicker.textContent = 'TAIWAN SERIES · CHAMPIONSHIP';
        const season = document.createElement('p');
        season.className = 'team-profile-season';
        season.textContent = `中華職棒 ${year - 1989} 年｜台灣大賽`;
        const title = document.createElement('h3');
        title.id = 'taiwan-series-title';
        title.textContent = `${year} 年台灣大賽`;
        content.append(kicker, season, title);

        if (series.noSeries) {
            const champion = createTaiwanSeriesTeamPanel(series.champion, null, '年度總冠軍', year);
            champion.classList.add('taiwan-series-auto-champion');
            const note = document.createElement('p');
            note.className = 'team-profile-summary taiwan-series-no-series';
            note.textContent = `${series.noSeries}因此沒有總冠軍賽 MVP 或優秀球員獎項。`;
            content.append(champion, note);
        } else {
            const matchup = document.createElement('div');
            matchup.className = 'taiwan-series-matchup';
            matchup.setAttribute('aria-label', '台灣大賽系列賽勝場比數');
            matchup.append(
                createTaiwanSeriesTeamPanel(series.champion, series.score[0], '冠軍', year)
            );
            const separator = document.createElement('span');
            separator.className = 'taiwan-series-versus';
            separator.textContent = '—';
            separator.setAttribute('aria-hidden', 'true');
            matchup.append(separator, createTaiwanSeriesTeamPanel(series.runnerUp, series.score[1], '亞軍', year));
            content.appendChild(matchup);

            if (series.byeWins) {
                const byeNote = document.createElement('p');
                byeNote.className = 'taiwan-series-bye-note';
                byeNote.textContent = `冠軍隊含 ${series.byeWins} 場保送勝。`;
                content.appendChild(byeNote);
            }
            if (series.games) {
                const gameSequence = document.createElement('p');
                gameSequence.className = 'taiwan-series-game-sequence';
                gameSequence.textContent = `冠軍隊逐戰結果（○勝、●敗、☆保送勝）：${series.games}`;
                content.appendChild(gameSequence);
            }

            const mvpSection = document.createElement('section');
            mvpSection.className = 'taiwan-series-mvp';
            const mvpLabel = document.createElement('span');
            mvpLabel.textContent = '總冠軍賽 MVP';
            const mvpName = document.createElement('strong');
            mvpName.textContent = series.mvp || '未記錄';
            mvpSection.append(mvpLabel, mvpName);
            content.appendChild(mvpSection);

            const awards = document.createElement('section');
            awards.className = 'taiwan-series-awards';
            const awardsHeading = document.createElement('h4');
            awardsHeading.textContent = '優秀球員';
            const awardCards = document.createElement('div');
            awardCards.className = 'taiwan-series-award-cards';
            [
                ['勝隊優秀球員', series.champion, series.outstanding?.[0] || series.noOutstanding || '未記錄'],
                ['敗隊優秀球員', series.runnerUp, series.outstanding?.[1] || series.noOutstanding || '未記錄']
            ].forEach(([label, teamName, player]) => {
                const card = document.createElement('div');
                card.className = 'taiwan-series-award-card';
                const team = document.createElement('span');
                team.textContent = `${label}｜${teamName}`;
                const playerName = document.createElement('strong');
                playerName.textContent = player;
                card.append(team, playerName);
                awardCards.appendChild(card);
            });
            awards.append(awardsHeading, awardCards);
            content.appendChild(awards);
        }

        const sources = document.createElement('nav');
        sources.className = 'team-profile-sources';
        sources.setAttribute('aria-label', '台灣大賽資料來源');
        const sourceLabel = document.createElement('span');
        sourceLabel.textContent = '資料來源';
        const sourceLink = document.createElement('a');
        sourceLink.href = taiwanSeriesSource.url;
        sourceLink.target = '_blank';
        sourceLink.rel = 'noopener noreferrer';
        sourceLink.textContent = `${taiwanSeriesSource.label} ↗`;
        sources.append(sourceLabel, sourceLink);
        content.appendChild(sources);
        dialog.showModal();
        requestAnimationFrame(() => {
            if (!dialog.open) return;
            const dialogBounds = dialog.getBoundingClientRect();
            const titleBounds = title.getBoundingClientRect();
            launchChampionshipConfetti({
                x: titleBounds.left + titleBounds.width / 2 - dialogBounds.left,
                y: titleBounds.top + titleBounds.height / 2 - dialogBounds.top
            }, series.champion, true, dialog);
        });
    });
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
}

function initializeTmlChampionshipSeriesDialog() {
    const tableBody = document.getElementById('team-history-body');
    const dialog = document.getElementById('tml-championship-series-dialog');
    const content = document.getElementById('tml-championship-series-content');
    const closeButton = document.getElementById('tml-championship-series-close');
    if (!tableBody || !dialog || !content || !closeButton) return;

    tableBody.addEventListener('click', event => {
        if (!(event.target instanceof Element)) return;
        const trigger = event.target.closest('.tml-championship-series-trigger');
        if (!trigger) return;
        const year = Number(trigger.dataset.year);
        const series = tmlChampionshipSeriesData[year];
        if (!series) return;

        content.replaceChildren();
        const kicker = document.createElement('p');
        kicker.className = 'section-kicker';
        kicker.textContent = 'TAIWAN MAJOR LEAGUE · CHAMPIONSHIP';
        const season = document.createElement('p');
        season.className = 'team-profile-season';
        season.textContent = `台灣大聯盟 ${year - 1996} 年｜總冠軍賽`;
        const title = document.createElement('h3');
        title.id = 'tml-championship-series-title';
        title.textContent = `${year} 年台灣大聯盟總冠軍賽`;
        content.append(kicker, season, title);

        const matchup = document.createElement('div');
        matchup.className = 'taiwan-series-matchup';
        matchup.setAttribute('aria-label', '台灣大聯盟總冠軍賽系列賽勝場比數');
        matchup.append(createTaiwanSeriesTeamPanel(series.champion, series.score[0], '冠軍', year));
        const separator = document.createElement('span');
        separator.className = 'taiwan-series-versus';
        separator.textContent = '—';
        separator.setAttribute('aria-hidden', 'true');
        matchup.append(separator, createTaiwanSeriesTeamPanel(series.runnerUp, series.score[1], '亞軍', year));
        content.appendChild(matchup);

        const gameSequence = document.createElement('p');
        gameSequence.className = 'taiwan-series-game-sequence';
        gameSequence.textContent = `冠軍隊逐戰結果（○勝、●敗）：${series.games}`;
        content.appendChild(gameSequence);

        const mvpSection = document.createElement('section');
        mvpSection.className = 'taiwan-series-mvp';
        const mvpLabel = document.createElement('span');
        mvpLabel.textContent = '總冠軍賽 MVP';
        const mvpName = document.createElement('strong');
        mvpName.textContent = series.mvp;
        mvpSection.append(mvpLabel, mvpName);
        content.appendChild(mvpSection);

        const awards = document.createElement('section');
        awards.className = 'taiwan-series-awards';
        const awardsHeading = document.createElement('h4');
        awardsHeading.textContent = '優秀球員';
        const awardCards = document.createElement('div');
        awardCards.className = 'taiwan-series-award-cards';
        [
            ['勝隊優秀球員', series.champion, series.outstanding?.[0] || series.noOutstanding],
            ['敗隊優秀球員', series.runnerUp, series.outstanding?.[1] || series.noOutstanding]
        ].forEach(([label, teamName, player]) => {
            const card = document.createElement('div');
            card.className = 'taiwan-series-award-card';
            const team = document.createElement('span');
            team.textContent = `${label}｜${teamName}`;
            const playerName = document.createElement('strong');
            playerName.textContent = player;
            card.append(team, playerName);
            awardCards.appendChild(card);
        });
        awards.append(awardsHeading, awardCards);
        content.appendChild(awards);

        const sources = document.createElement('nav');
        sources.className = 'team-profile-sources';
        sources.setAttribute('aria-label', '台灣大聯盟總冠軍賽資料來源');
        const sourceLabel = document.createElement('span');
        sourceLabel.textContent = '資料來源';
        const sourceLink = document.createElement('a');
        sourceLink.href = tmlChampionshipSeriesSource.url;
        sourceLink.target = '_blank';
        sourceLink.rel = 'noopener noreferrer';
        sourceLink.textContent = `${tmlChampionshipSeriesSource.label} ↗`;
        sources.append(sourceLabel, sourceLink);
        content.appendChild(sources);

        dialog.showModal();
        requestAnimationFrame(() => {
            if (!dialog.open) return;
            const dialogBounds = dialog.getBoundingClientRect();
            const titleBounds = title.getBoundingClientRect();
            launchChampionshipConfetti({
                x: titleBounds.left + titleBounds.width / 2 - dialogBounds.left,
                y: titleBounds.top + titleBounds.height / 2 - dialogBounds.top
            }, series.champion, true, dialog);
        });
    });
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
}

function createChallengeSeriesTeamPanel(teamName, record, status, year, isWinner) {
    const panel = document.createElement('div');
    panel.className = `taiwan-series-team ${isWinner ? 'is-champion' : 'is-runner-up'}`;
    const logoKey = getTaiwanSeriesLogoKey(teamName, year);
    const logoPath = teamLogos[logoKey] || teamLogos[teamName];
    if (logoPath) {
        const logo = document.createElement('img');
        logo.className = 'taiwan-series-team-logo';
        logo.src = logoPath;
        logo.alt = `${getTeamDisplayName(teamName)}隊徽`;
        logo.onerror = () => logo.remove();
        panel.appendChild(logo);
    }
    const name = document.createElement('strong');
    name.className = 'taiwan-series-team-name';
    name.textContent = getTeamDisplayName(teamName);
    const result = document.createElement('span');
    result.className = 'taiwan-series-team-result';
    result.textContent = `${record[0]} 勝・${record[1]} 敗`;
    const statusLabel = document.createElement('span');
    statusLabel.className = 'challenge-series-team-status';
    statusLabel.textContent = status;
    panel.append(name, result, statusLabel);
    return panel;
}

function initializeChallengeSeriesDialog() {
    const tableBody = document.getElementById('team-history-body');
    const dialog = document.getElementById('challenge-series-dialog');
    const content = document.getElementById('challenge-series-content');
    const closeButton = document.getElementById('challenge-series-close');
    if (!tableBody || !dialog || !content || !closeButton) return;

    tableBody.addEventListener('click', event => {
        if (!(event.target instanceof Element)) return;
        const trigger = event.target.closest('.challenge-series-trigger');
        if (!trigger) return;
        const year = Number(trigger.dataset.year);
        const series = challengeSeriesResults[year];
        if (!series?.score) return;

        content.replaceChildren();
        const kicker = document.createElement('p');
        kicker.className = 'section-kicker';
        kicker.textContent = 'PLAYOFF SERIES · CHALLENGE';
        const season = document.createElement('p');
        season.className = 'team-profile-season';
        season.textContent = `中華職棒 ${year - 1989} 年｜季後挑戰賽`;
        const title = document.createElement('h3');
        title.id = 'challenge-series-title';
        title.textContent = `${year} 年季後挑戰賽`;
        content.append(kicker, season, title);

        const matchup = document.createElement('div');
        matchup.className = 'taiwan-series-matchup';
        matchup.setAttribute('aria-label', '季後挑戰賽系列賽勝敗');
        matchup.append(
            createChallengeSeriesTeamPanel(
                series.winner,
                series.score,
                '晉級台灣大賽',
                year,
                true
            )
        );
        const separator = document.createElement('span');
        separator.className = 'taiwan-series-versus';
        separator.textContent = '—';
        separator.setAttribute('aria-hidden', 'true');
        matchup.append(separator, createChallengeSeriesTeamPanel(
            series.loser,
            [series.score[1], series.score[0]],
            '止步季後挑戰賽',
            year,
            false
        ));
        content.appendChild(matchup);

        if (series.games) {
            const sequence = document.createElement('p');
            sequence.className = 'taiwan-series-game-sequence';
            sequence.textContent = `晉級隊逐戰結果（○勝、●敗、☆保送勝、★保送敗）：${series.games}`;
            content.appendChild(sequence);
        }
        if (series.byeWins || series.byeLosses) {
            const byeNote = document.createElement('p');
            byeNote.className = 'taiwan-series-bye-note';
            byeNote.textContent = series.byeWins
                ? `晉級隊含 ${series.byeWins} 場保送勝。`
                : `晉級隊因對手保送勝 ${series.byeLosses} 場。`;
            content.appendChild(byeNote);
        }

        const qualificationSection = document.createElement('section');
        qualificationSection.className = 'challenge-series-qualification';
        const qualificationHeading = document.createElement('h4');
        qualificationHeading.textContent = '兩隊參賽資格';
        const qualificationGrid = document.createElement('div');
        qualificationGrid.className = 'challenge-series-qualification-grid';
        [
            [series.winner, series.winnerQualification],
            [series.loser, series.loserQualification]
        ].forEach(([teamName, reason]) => {
            const card = document.createElement('article');
            card.className = 'challenge-series-qualification-card';
            const team = document.createElement('strong');
            team.textContent = getTeamDisplayName(teamName);
            const detail = document.createElement('p');
            detail.textContent = reason;
            card.append(team, detail);
            qualificationGrid.appendChild(card);
        });
        qualificationSection.append(qualificationHeading, qualificationGrid);
        content.appendChild(qualificationSection);

        dialog.showModal();
    });
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
}

let championshipConfettiCanvas = null;
let championshipConfettiFrame = null;
let championshipConfettiResizeHandler = null;

function getChampionshipConfettiColors(teamName) {
    const name = String(teamName || '');
    if (/統一/.test(name)) return ['#f36c21', '#ff8a36', '#ffb45e', '#e85d04'];
    if (/Rakuten|樂天/.test(name)) return ['#7b1534', '#a02142', '#c24b5e', '#e5b0b4'];
    if (/Lami(?:n)?go/i.test(name)) return ['#1769aa', '#3f91d2', '#80c5ed', '#c3e4f5'];
    if (/中信兄弟|兄弟象/.test(name)) return ['#d4a900', '#f5c400', '#ffdf52', '#fff0a6'];
    if (/味全龍/.test(name)) return ['#a80e27', '#c8102e', '#e63946', '#f26b7a'];
    if (/興農/.test(name)) return ['#286b32', '#3f8f42', '#70ad59', '#b2d58a'];
    if (/義大犀牛/.test(name)) return ['#542477', '#7135a0', '#9a68bd', '#cfb6df'];
    if (/La\s?New|Lawnew/i.test(name)) return ['#12452b', '#1d6038', '#397d4c', '#79a982'];
    return ['#d4a72c', '#c83d46', '#f5e7b2', '#3478b5', '#438257'];
}

function launchChampionshipConfetti(origin, teamName, useLongStreamers = false, container = document.body) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (championshipConfettiFrame !== null) cancelAnimationFrame(championshipConfettiFrame);
    if (championshipConfettiResizeHandler) window.removeEventListener('resize', championshipConfettiResizeHandler);
    championshipConfettiCanvas?.remove();

    const canvas = document.createElement('canvas');
    canvas.className = 'championship-confetti-canvas';
    const isDialogCanvas = container instanceof HTMLDialogElement;
    if (isDialogCanvas) canvas.classList.add('championship-confetti-canvas-dialog');
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);
    championshipConfettiCanvas = canvas;

    const context = canvas.getContext('2d');
    if (!context) {
        canvas.remove();
        championshipConfettiCanvas = null;
        return;
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    let horizontalScale = 1;
    let verticalScale = 1;
    const getCanvasSize = () => isDialogCanvas
        ? { width: container.clientWidth, height: container.clientHeight }
        : { width: window.innerWidth, height: window.innerHeight };
    const resizeCanvas = () => {
        const { width, height } = getCanvasSize();
        horizontalScale = isDialogCanvas ? width / 760 : 1;
        verticalScale = isDialogCanvas ? height / 520 : 1;
        canvas.width = Math.round(width * pixelRatio);
        canvas.height = Math.round(height * pixelRatio);
        if (!isDialogCanvas) {
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
        }
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };
    resizeCanvas();
    championshipConfettiResizeHandler = resizeCanvas;

    const colors = getChampionshipConfettiColors(teamName);
    const particles = Array.from({ length: useLongStreamers ? 30 : 84 }, () => {
        const angle = Math.random() * Math.PI * 2;
        const speed = useLongStreamers ? 1.8 + Math.random() * 4.2 : 2.5 + Math.random() * 6;
        return {
            x: origin.x,
            y: origin.y,
            vx: useLongStreamers
                ? (Math.random() - 0.5) * 4.8
                : Math.cos(angle) * speed * horizontalScale,
            vy: useLongStreamers
                ? -1.4 - Math.random() * 2.2
                : (Math.sin(angle) * speed - (isDialogCanvas ? 1.2 : 2.2)) * verticalScale,
            gravity: isDialogCanvas && !useLongStreamers ? 0.08 * verticalScale : 0.16,
            width: useLongStreamers ? 7 + Math.random() * 3 : 4 + Math.random() * 4,
            height: useLongStreamers ? 0 : 8 + Math.random() * 8,
            trail: useLongStreamers ? Array.from({ length: 30 }, () => ({ x: origin.x, y: origin.y })) : null,
            rotation: Math.random() * Math.PI,
            spin: (Math.random() - 0.5) * 0.24,
            phase: Math.random() * Math.PI * 2,
            color: colors[Math.floor(Math.random() * colors.length)]
        };
    });

    const startedAt = performance.now();
    const draw = now => {
        const elapsed = now - startedAt;
        const { width, height } = getCanvasSize();
        context.clearRect(0, 0, width, height);
        const fade = Math.max(0, 1 - elapsed / 2300);
        particles.forEach(particle => {
            if (useLongStreamers) {
                particle.vx += Math.sin(elapsed / 520 + particle.phase) * 0.003;
                particle.vy += 0.055;
                particle.x += particle.vx + Math.sin(elapsed / 260 + particle.phase) * 0.16;
                particle.y += particle.vy;
                particle.trail.unshift({ x: particle.x, y: particle.y });
                particle.trail.pop();
            } else {
                particle.x += particle.vx + Math.sin(elapsed / 95 + particle.phase) * 0.45 * horizontalScale;
                particle.y += particle.vy;
                particle.vy += particle.gravity;
                particle.vx *= 0.995;
                particle.rotation += particle.spin;
            }

            context.save();
            context.globalAlpha = fade;
            if (useLongStreamers) {
                context.strokeStyle = particle.color;
                context.lineWidth = particle.width;
                context.lineCap = 'butt';
                context.beginPath();
                context.moveTo(particle.trail[0].x, particle.trail[0].y);
                for (let index = 1; index < particle.trail.length; index++) {
                    const point = particle.trail[index];
                    const next = particle.trail[Math.min(index + 1, particle.trail.length - 1)];
                    const midpointX = (point.x + next.x) / 2;
                    const midpointY = (point.y + next.y) / 2;
                    context.quadraticCurveTo(point.x, point.y, midpointX, midpointY);
                }
                const tail = particle.trail[particle.trail.length - 1];
                context.lineTo(tail.x, tail.y);
                context.stroke();
            } else {
                context.translate(particle.x, particle.y);
                context.rotate(particle.rotation);
                context.fillStyle = particle.color;
                context.fillRect(-particle.width / 2, -particle.height / 2, particle.width, particle.height);
            }
            context.restore();
        });

        if (elapsed < 2300) {
            championshipConfettiFrame = requestAnimationFrame(draw);
        } else {
            window.removeEventListener('resize', resizeCanvas);
            championshipConfettiResizeHandler = null;
            canvas.remove();
            championshipConfettiCanvas = null;
            championshipConfettiFrame = null;
        }
    };

    window.addEventListener('resize', resizeCanvas);
    championshipConfettiFrame = requestAnimationFrame(draw);
}

function initializeChampionConfetti() {
    const tableBody = document.getElementById('team-history-body');
    if (!tableBody) return;

    tableBody.addEventListener('click', event => {
        if (!(event.target instanceof Element)) return;
        const trigger = event.target.closest('.champion-mark-confetti-trigger');
        if (!trigger) return;
        if (trigger.classList.contains('champion-mark-trigger') || trigger.classList.contains('champion-series-trigger')) return;
        const bounds = trigger.getBoundingClientRect();
        const teamName = trigger.closest('.team-cell')?.dataset.team;
        const isAnnualChampion = trigger.classList.contains('champion-mark-annual');
        launchChampionshipConfetti(
            { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 },
            teamName,
            isAnnualChampion
        );
    });
}

function hasArchiveTeamProfile(year, teamName) {
    if (teamSeasonProfileData[year]?.teams[teamName]) return true;
    const archive = yearLeagueArchiveData[year];
    const rows = archive?.standings.annual || archive?.standings.singleSeason || [];
    return rows.some(row => row[0] === teamName);
}

function isUnitedLionsTeamName(teamName) {
    return /^(統一獅|統一7-ELEVEn獅)\d*$/.test(teamName);
}

function getArchiveTeamProfile(year, teamName) {
    const archive = yearLeagueArchiveData[year];
    const isSingleSeason = Boolean(archive?.standings.singleSeason);
    const annualRows = archive?.standings.annual || archive?.standings.singleSeason || [];
    const annualIndex = annualRows.findIndex(row => row[0] === teamName);
    if (annualIndex < 0) return null;

    const record = annualRows[annualIndex];
    const halfRows = isSingleSeason ? [null, null] : [archive.standings.first, archive.standings.second];
    const halfNames = ['上半季', '下半季'];
    const halfResults = halfRows.map(rows => {
        if (!rows) return null;
        const index = rows.findIndex(row => row[0] === teamName);
        return index < 0 ? null : { rank: index + 1, row: rows[index] };
    });
    const honors = seasonChampionData[year] || {};
    const distinctions = [];
    if (honors.firstHalf === teamName) distinctions.push('上半季冠軍');
    if (honors.secondHalf === teamName) distinctions.push('下半季冠軍');
    if (honors.singleSeason === teamName) distinctions.push('單一球季冠軍');
    if (honors.annual === teamName) distinctions.push('年度總冠軍');

    const recordText = `${record[2]} 勝・${record[3]} 敗・${record[4]} 和`;
    const rankText = `${isSingleSeason ? '單一球季' : '全年'}第 ${annualIndex + 1} 名`;
    const winRate = record[5];
    const halfSummary = isSingleSeason
        ? rankText
        : halfResults.map((result, index) => result
            ? `${halfNames[index]}第 ${result.rank} 名`
            : `${halfNames[index]}無資料`).join('、');
    const highlights = isSingleSeason
        ? []
        : halfResults.map((result, index) => result
            ? `${halfNames[index]}戰績 ${result.row[2]} 勝・${result.row[3]} 敗・${result.row[4]} 和，排名第 ${result.rank}。`
            : `${halfNames[index]}戰績資料未列。`);
    highlights.push(`${isSingleSeason ? '單一球季' : '全年'}例行賽 ${recordText}，勝率 ${winRate}，${rankText}。`);
    if (distinctions.length) highlights.push(`球季冠軍紀錄：${distinctions.join('、')}。`);
    else highlights.push(`本年度總冠軍為${getTeamDisplayName(honors.annual || '未記錄')}。`);

    let heading = rankText;
    if (honors.annual === teamName) heading = '年度總冠軍';
    else if (honors.singleSeason === teamName) heading = `單一球季冠軍，${rankText}`;
    else if (honors.firstHalf === teamName) heading = `封王上半季，${rankText}`;
    else if (honors.secondHalf === teamName) heading = `封王下半季，${rankText}`;

    return {
        heading,
        record: recordText,
        rank: rankText,
        distinction: distinctions.join('・') || '未取得季冠軍或年度總冠軍',
        annualFocus: teamName === '中信兄弟'
            ? brotherTeamAnnualFocusData[year]
            : isUnitedLionsTeamName(teamName) ? unitedLionsAnnualFocusData[year] : undefined,
        summary: `${getTeamDisplayName(teamName)}本季例行賽取得${recordText}，勝率 ${winRate}、${rankText}${isSingleSeason ? '' : `；${halfSummary}`}。`,
        highlights,
        sources: teamName === '中信兄弟'
            ? [...archive.sources, brotherTeamHistorySource]
            : isUnitedLionsTeamName(teamName)
                ? [...archive.sources, unitedLionsTeamHistorySource]
                : archive.sources
    };
}

function initializeSeasonProfileDialog() {
    const tableBodies = document.querySelectorAll('#team-history-body');
    const dialog = document.getElementById('season-profile-dialog');
    const content = document.getElementById('season-profile-content');
    const closeButton = document.getElementById('season-profile-close');
    if (!tableBodies.length || !dialog || !content || !closeButton) return;

    tableBodies.forEach(tableBody => tableBody.addEventListener('click', event => {
        if (!(event.target instanceof Element)) return;
        const trigger = event.target.closest('.team-season-profile-trigger');
        if (!trigger) return;

        const year = Number(trigger.dataset.year);
        const teamName = trigger.dataset.team;
        const season = teamSeasonProfileData[year];
        const seasonProfile = season?.teams[teamName];
        const archiveProfile = getArchiveTeamProfile(year, teamName);
        if (!seasonProfile && !archiveProfile) return;
        const profile = { ...archiveProfile, ...seasonProfile };
        const hasAnnualFocus = Boolean(profile.annualFocus);

        content.replaceChildren();
        const kicker = document.createElement('p');
        kicker.className = 'section-kicker';
        kicker.textContent = `SEASON ARCHIVE · ${year}`;
        const seasonLine = document.createElement('p');
        seasonLine.className = 'team-profile-season';
        seasonLine.textContent = profile.seasonLabel || `中華職棒 ${year - 1989} 年｜${getTeamDisplayName(teamName)}`;
        if (profile.slogan) {
            const sloganLine = document.createElement('span');
            sloganLine.className = 'team-profile-slogan';
            sloganLine.textContent = `｜${profile.slogan}`;
            seasonLine.append(' ', sloganLine);
        }
        const heading = document.createElement('h3');
        heading.id = 'season-profile-title';
        heading.textContent = profile.heading;
        const summary = document.createElement('p');
        summary.className = 'team-profile-summary';
        summary.textContent = profile.summary;
        const facts = document.createElement('div');
        facts.className = 'team-profile-facts';
        facts.setAttribute('aria-label', `${year} 年球季摘要`);
        [
            ['例行賽戰績', profile.record],
            ['全年排名', profile.rank],
            [hasAnnualFocus ? '年度焦點' : '球季成果', hasAnnualFocus ? profile.annualFocus : profile.distinction]
        ].filter(([, value]) => value !== undefined && value !== null && value !== '').forEach(([label, value]) => {
            const fact = document.createElement('div');
            const strong = document.createElement('strong');
            strong.textContent = value;
            const caption = document.createElement('span');
            caption.textContent = label;
            fact.append(strong, caption);
            facts.appendChild(fact);
        });
        const highlightsSection = document.createElement('section');
        highlightsSection.className = 'team-profile-highlights';
        const highlightsHeading = document.createElement('h4');
        highlightsHeading.textContent = '球季重點';
        const highlights = document.createElement('ul');
        profile.highlights.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            highlights.appendChild(li);
        });
        highlightsSection.append(highlightsHeading, highlights);

        const sourceNav = document.createElement('nav');
        sourceNav.className = 'team-profile-sources';
        sourceNav.setAttribute('aria-label', '資料來源');
        const sourceLabel = document.createElement('span');
        sourceLabel.textContent = '資料來源';
        sourceNav.appendChild(sourceLabel);
        [...new Map([...(season?.sources || []), ...(profile.sources || [])].map(source => [source.url, source])).values()].forEach(source => {
            const link = document.createElement('a');
            link.href = source.url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = source.label;
            sourceNav.appendChild(link);
        });
        content.append(kicker, seasonLine, heading, summary, facts, highlightsSection, sourceNav);
        dialog.showModal();
    }));
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
}

function initializeYearArchiveDialog() {
    const tableBodies = document.querySelectorAll('#team-history-body');
    const winterTableBody = document.getElementById('winter-league-history-body');
    const dialog = document.getElementById('year-archive-dialog');
    const content = document.getElementById('year-archive-content');
    const closeButton = document.getElementById('year-archive-close');
    if (!tableBodies.length || !dialog || !content || !closeButton) return;

    const renderStandings = (title, rows, note = '') => {
        const section = document.createElement('section');
        section.className = 'year-archive-standings';
        const heading = document.createElement('h4');
        heading.textContent = title;
        const table = document.createElement('table');
        table.innerHTML = '<thead><tr><th>名次</th><th>球隊</th><th>場次</th><th>勝</th><th>敗</th><th>和</th><th>勝率</th></tr></thead>';
        const tbody = document.createElement('tbody');
        rows.forEach((row, index) => {
            const tr = document.createElement('tr');
            [index + 1, ...row].forEach((value, columnIndex) => {
                const td = document.createElement('td');
                td.textContent = columnIndex === 1 ? getTeamDisplayName(value) : String(value);
                tr.appendChild(td);
            });
            tbody.appendChild(tr);
        });
        table.appendChild(tbody);
        section.append(heading, table);
        if (note) {
            const noteText = document.createElement('p');
            noteText.className = 'year-archive-note';
            noteText.textContent = note;
            section.appendChild(noteText);
        }
        return section;
    };

    const renderWinterStandings = (rows, title) => {
        const section = document.createElement('section');
        section.className = 'year-archive-standings';
        const sectionHeading = document.createElement('h4');
        sectionHeading.textContent = title;
        const table = document.createElement('table');
        table.innerHTML = '<thead><tr><th>名次</th><th>球隊</th><th>場次</th><th>勝</th><th>敗</th><th>和</th><th>勝率</th></tr></thead>';
        const tbody = document.createElement('tbody');
        rows.forEach(([rank, team, games, wins, losses, draws, percentage]) => {
            const row = document.createElement('tr');
            [rank, team, games, wins, losses, draws, percentage].forEach((value, columnIndex) => {
                const cell = document.createElement('td');
                cell.textContent = columnIndex === 1 ? getTeamDisplayName(value) : String(value);
                row.appendChild(cell);
            });
            tbody.appendChild(row);
        });
        table.appendChild(tbody);
        section.append(sectionHeading, table);
        return section;
    };

    tableBodies.forEach(tableBody => tableBody.addEventListener('click', event => {
        if (!(event.target instanceof Element)) return;
        const trigger = event.target.closest('.year-archive-trigger');
        if (!trigger) return;
        const year = Number(trigger.dataset.year);
        const archive = yearLeagueArchiveData[year];
        if (!archive) return;

        content.replaceChildren();
        const kicker = document.createElement('p');
        kicker.className = 'section-kicker';
        kicker.textContent = 'SEASON STANDINGS · LEAGUE ARCHIVE';
        const heading = document.createElement('h3');
        heading.id = 'year-archive-title';
        const isSingleSeason = Boolean(archive.standings.singleSeason);
        const tmlStandings = tmlYearStandingsData[year];
        heading.textContent = isSingleSeason
            ? `${year} 年｜${tmlStandings ? '中職、台灣大聯盟' : '單一球季'}戰績`
            : `${year} 年｜${tmlStandings ? '中職與台灣大聯盟' : '上下半季與全年'}戰績`;
        const introTitle = document.createElement('h4');
        introTitle.textContent = tmlStandings ? '中華職棒年度簡介' : '年度聯盟簡介';
        const intro = document.createElement('p');
        intro.className = 'team-profile-summary';
        intro.textContent = archive.overview;
        const slogan = cpblAnnualSloganData[year];
        let sloganSection = null;
        if (slogan) {
            sloganSection = document.createElement('section');
            sloganSection.className = 'year-archive-slogan';
            const sloganLabel = document.createElement('span');
            sloganLabel.textContent = '中職年度口號';
            const sloganText = document.createElement('strong');
            sloganText.textContent = slogan;
            sloganSection.append(sloganLabel, sloganText);
        }
        const standings = document.createElement('div');
        standings.className = `year-archive-grid${tmlStandings ? ' has-tml' : ''}`;
        if (isSingleSeason) {
            standings.append(renderStandings('單一球季', archive.standings.singleSeason));
        } else {
            standings.append(
                renderStandings('上半季', archive.standings.first),
                renderStandings('下半季', archive.standings.second),
                renderStandings('全年', archive.standings.annual)
            );
        }
        if (tmlStandings) {
            standings.append(renderStandings(
                '台灣大聯盟（TML）全年戰績',
                tmlStandings.rows,
                `台灣大賽年度總冠軍：${tmlStandings.champion}`
            ));
        }
        const bulletin = document.createElement('section');
        bulletin.className = 'year-archive-bulletin';
        const bulletinHeading = document.createElement('h4');
        bulletinHeading.textContent = '聯盟布告欄';
        const bulletinList = document.createElement('ul');
        bulletinList.className = 'year-archive-bulletin-list';
        (leagueBulletinData[year] || []).forEach(item => {
            const bulletinItem = document.createElement('li');
            bulletinItem.className = 'year-archive-bulletin-item';
            const title = document.createElement('strong');
            title.textContent = item.title;
            const detail = document.createElement('p');
            detail.textContent = item.detail;
            bulletinItem.append(title, detail);
            bulletinList.appendChild(bulletinItem);
        });
        bulletin.append(bulletinHeading, bulletinList);

        const sources = document.createElement('nav');
        sources.className = 'team-profile-sources';
        sources.setAttribute('aria-label', `${year} 年戰績來源`);
        const label = document.createElement('span');
        label.textContent = slogan ? '戰績、口號來源' : '戰績來源';
        sources.appendChild(label);
        [...archive.sources, ...(tmlStandings ? tmlYearStandingsSources : []), ...(slogan ? [cpblAnnualSloganSource] : [])]
            .forEach(source => {
                const link = document.createElement('a');
                link.href = source.url;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.textContent = `${source.label} ↗`;
                sources.appendChild(link);
            });
        content.append(kicker, heading);
        if (sloganSection) content.appendChild(sloganSection);
        content.append(bulletin, introTitle, intro, standings, sources);
        dialog.showModal();
    }));

    winterTableBody?.addEventListener('click', event => {
        if (!(event.target instanceof Element)) return;
        const trigger = event.target.closest('.year-archive-trigger');
        if (!trigger) return;
        const year = Number(trigger.dataset.year);
        const archive = winterLeagueYearStandingsData[year];
        if (!archive) return;

        content.replaceChildren();
        const kicker = document.createElement('p');
        kicker.className = 'section-kicker';
        kicker.textContent = 'WINTER LEAGUE · SEASON STANDINGS';
        const heading = document.createElement('h3');
        heading.id = 'year-archive-title';
        heading.textContent = `${year} 年｜冬盟戰績`;
        const introTitle = document.createElement('h4');
        introTitle.textContent = archive.completed ? '年度結果' : '賽季進行中';
        const intro = document.createElement('p');
        intro.className = 'team-profile-summary';
        intro.textContent = archive.completed
            ? `年度總冠軍：${archive.champion}；全年戰績第一：${archive.leader}。`
            : `目前例行賽第一：${archive.currentLeader}（暫列）。${archive.note}`;
        const standings = document.createElement('div');
        standings.className = 'year-archive-grid';
        standings.append(renderWinterStandings(
            archive.rows,
            archive.completed ? '例行賽最終戰績' : '目前例行賽戰績'
        ));
        const sources = document.createElement('nav');
        sources.className = 'team-profile-sources';
        sources.setAttribute('aria-label', `${year} 年冬盟戰績來源`);
        const label = document.createElement('span');
        label.textContent = '戰績來源';
        sources.appendChild(label);
        const sourceLinks = [
            ...archive.sources,
            { label: '台灣棒球維基館：亞洲冬季棒球聯盟', url: 'https://twbsball.dils.tku.edu.tw/index.php?title=%E4%BA%9E%E6%B4%B2%E5%86%AC%E5%AD%A3%E6%A3%92%E7%90%83%E8%81%AF%E7%9B%9F' },
            { label: 'CPBL 官方歷年球隊戰績', url: 'https://awb.cpbl.com.tw/standings/history' }
        ].filter((source, index, allSources) => allSources.findIndex(item => item.url === source.url) === index);
        sourceLinks.forEach(source => {
            const link = document.createElement('a');
            link.href = source.url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = `${source.label} ↗`;
            sources.appendChild(link);
        });
        content.append(kicker, heading, introTitle, intro, standings, sources);
        dialog.showModal();
    });
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
}

