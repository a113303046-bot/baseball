function renderMatchFixingPeopleDialog(year) {
    const dialog = document.getElementById('match-fixing-people-dialog');
    const content = document.getElementById('match-fixing-people-content');
    const event = matchFixingTeamEvents[year];
    if (!dialog || !content || !event) return;

    content.replaceChildren();
    const header = document.createElement('header');
    header.className = 'match-fixing-people-header';
    const kicker = document.createElement('p');
    kicker.className = 'section-kicker';
    kicker.textContent = `CASE FILE · ${year}`;
    const title = document.createElement('h3');
    title.id = 'match-fixing-people-title';
    title.textContent = `${event.name}｜涉案嫌疑與檢方處分`;
    const summary = document.createElement('p');
    summary.className = 'match-fixing-people-summary';
    summary.textContent = event.summary || '';
    header.append(kicker, title, summary);

    const layout = document.createElement('div');
    layout.className = 'match-fixing-people-layout';
    const teamNav = document.createElement('nav');
    teamNav.className = 'match-fixing-people-team-nav';
    teamNav.setAttribute('aria-label', '依球隊切換人員名單');
    const teamPanels = document.createElement('div');
    teamPanels.className = 'match-fixing-people-panels';

    (event.peopleByTeam || []).forEach((teamGroup, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'match-fixing-people-team-button';
        button.id = `match-fixing-people-team-${year}-${index}`;
        button.dataset.teamIndex = String(index);
        button.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
        const teamName = document.createElement('span');
        teamName.className = 'match-fixing-people-team-button-name';
        teamName.textContent = teamGroup.team;
        const namedPeople = new Set((teamGroup.entries || []).flatMap(entry => entry.people || []));
        const personCount = namedPeople.size;
        const countLabel = document.createElement('span');
        countLabel.className = 'match-fixing-people-team-button-count';
        countLabel.textContent = personCount ? `${personCount} 位具名者` : '無可確認名單';
        const indexLabel = document.createElement('span');
        indexLabel.className = 'match-fixing-people-team-button-index';
        indexLabel.textContent = String(index + 1).padStart(2, '0');
        button.append(indexLabel, teamName, countLabel);
        teamNav.appendChild(button);

        const panel = document.createElement('section');
        panel.className = 'match-fixing-people-team-panel';
        panel.id = `match-fixing-people-panel-${year}-${index}`;
        panel.setAttribute('aria-labelledby', button.id);
        panel.setAttribute('aria-live', 'polite');
        if (index !== 0) panel.hidden = true;

        const panelHeading = document.createElement('div');
        panelHeading.className = 'match-fixing-people-panel-heading';
        const panelIndex = document.createElement('span');
        panelIndex.textContent = `TEAM ${String(index + 1).padStart(2, '0')}`;
        const panelTitle = document.createElement('h4');
        panelTitle.textContent = teamGroup.team;
        panelHeading.append(panelIndex, panelTitle);
        panel.appendChild(panelHeading);

        const entries = document.createElement('div');
        entries.className = 'match-fixing-people-entries';
        (teamGroup.entries || []).forEach(entry => {
            const entryBlock = document.createElement('section');
            entryBlock.className = 'match-fixing-people-entry';
            const entryLabel = document.createElement('h5');
            entryLabel.textContent = entry.role ? `${entry.role}名單` : (entry.label || '相關人員');
            entryBlock.appendChild(entryLabel);

            const legalFacts = [
                ['涉案嫌疑', entry.allegation],
                ['檢方偵結處分', entry.prosecutorDisposition],
                ['後續法院結果', entry.courtOutcome]
            ].filter(([, value]) => value);
            if (legalFacts.length) {
                const factsList = document.createElement('dl');
                factsList.className = 'match-fixing-people-facts';
                legalFacts.forEach(([label, value]) => {
                    const fact = document.createElement('div');
                    fact.className = 'match-fixing-people-fact';
                    const factLabel = document.createElement('dt');
                    factLabel.textContent = label;
                    const factValue = document.createElement('dd');
                    factValue.textContent = value;
                    fact.append(factLabel, factValue);
                    factsList.appendChild(fact);
                });
                entryBlock.appendChild(factsList);
            }

            if (entry.people?.length) {
                const peopleList = document.createElement('ul');
                peopleList.className = 'match-fixing-people-list';
                entry.people.forEach(person => {
                    const personItem = document.createElement('li');
                    personItem.textContent = person;
                    peopleList.appendChild(personItem);
                });
                entryBlock.appendChild(peopleList);
            } else if (entry.note) {
                const entryNote = document.createElement('p');
                entryNote.textContent = entry.note;
                entryBlock.appendChild(entryNote);
            }
            entries.appendChild(entryBlock);
        });
        panel.appendChild(entries);

        if (teamGroup.sources?.length) {
            const sources = document.createElement('nav');
            sources.className = 'match-fixing-people-sources';
            sources.setAttribute('aria-label', `${teamGroup.team}資料來源`);
            const sourcesLabel = document.createElement('span');
            sourcesLabel.textContent = '資料來源';
            sources.appendChild(sourcesLabel);
            teamGroup.sources.forEach(source => {
                const sourceLink = document.createElement('a');
                sourceLink.href = source.url;
                sourceLink.target = '_blank';
                sourceLink.rel = 'noopener noreferrer';
                sourceLink.textContent = `${source.label} ↗`;
                sources.appendChild(sourceLink);
            });
            panel.appendChild(sources);
        }
        teamPanels.appendChild(panel);
    });

    teamNav.addEventListener('click', eventClick => {
        if (!(eventClick.target instanceof Element)) return;
        const button = eventClick.target.closest('.match-fixing-people-team-button');
        if (!button) return;
        teamNav.querySelectorAll('.match-fixing-people-team-button').forEach(teamButton => {
            teamButton.setAttribute('aria-pressed', teamButton === button ? 'true' : 'false');
        });
        teamPanels.querySelectorAll('.match-fixing-people-team-panel').forEach((panel, panelIndex) => {
            panel.hidden = panelIndex !== Number(button.dataset.teamIndex);
        });
    });

    const note = document.createElement('p');
    note.className = 'match-fixing-people-note';
    note.textContent = '名單依所列報導與判決整理，並非完整傳訊名單。被懷疑、移送偵查或起訴均不等於定罪；檢方處分與法院結果分開列示，遭挾持者亦以受害者身分標明。';
    layout.append(teamNav, teamPanels);
    content.append(header, layout, note);
}

function renderMatchFixingCaseCards() {
    const list = document.getElementById('match-fixing-case-list');
    const timeline = document.getElementById('match-fixing-timeline');
    if (!list || typeof matchFixingTeamEvents === 'undefined') return;

    list.replaceChildren();
    timeline?.replaceChildren();
    const timelineEntries = [
        ...Object.entries(matchFixingTeamEvents).map(([year, event]) => ({ year: Number(year), event })),
        ...Object.entries(matchFixingTimelineMilestones).map(([year, milestone]) => ({ year: Number(year), milestone }))
    ].sort((a, b) => a.year - b.year);
    let caseIndex = 0;
    timelineEntries.forEach(({ year, event, milestone }) => {
        const eventId = `match-fixing-event-${year}`;
        if (timeline) {
            const timelineItem = document.createElement('li');
            timelineItem.className = 'match-fixing-timeline-item';
            const timelineLink = document.createElement(milestone ? 'a' : 'button');
            timelineLink.className = 'match-fixing-timeline-button';
            if (milestone) {
                timelineLink.href = milestone.url;
                timelineLink.target = '_blank';
                timelineLink.rel = 'noopener noreferrer';
                timelineLink.setAttribute('aria-label', `${year} 年${milestone.name}，來源：${milestone.sourceLabel}`);
            } else {
                timelineLink.type = 'button';
                timelineLink.dataset.scrollTarget = eventId;
                timelineLink.setAttribute('aria-label', `跳至 ${year} 年${event.name}案件介紹`);
            }
            const timelineYear = document.createElement('span');
            timelineYear.className = 'match-fixing-timeline-year';
            timelineYear.textContent = String(year);
            const timelineDot = document.createElement('span');
            timelineDot.className = 'match-fixing-timeline-dot';
            timelineDot.setAttribute('aria-hidden', 'true');
            const timelineName = document.createElement('span');
            timelineName.className = 'match-fixing-timeline-name';
            timelineName.textContent = milestone?.name || event.name;
            const timelineDetail = document.createElement('span');
            timelineDetail.className = 'match-fixing-timeline-detail';
            timelineDetail.textContent = milestone
                ? `${milestone.detail}｜資料來源：${milestone.sourceLabel} ↗`
                : '';
            timelineLink.append(timelineYear, timelineDot, timelineName, timelineDetail);
            timelineItem.appendChild(timelineLink);
            timeline.appendChild(timelineItem);
        }
        if (!event) return;

        const item = document.createElement('li');
        item.className = 'match-fixing-case-item';
        item.id = eventId;
        item.tabIndex = -1;
        const link = document.createElement('a');
        link.className = 'match-fixing-case-card';
        link.href = event.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        const number = document.createElement('span');
        number.className = 'match-fixing-case-index';
        number.textContent = String(++caseIndex).padStart(2, '0');
        const yearLabel = document.createElement('span');
        yearLabel.className = 'match-fixing-case-year';
        yearLabel.textContent = String(year);
        const title = document.createElement('strong');
        title.className = 'match-fixing-case-name';
        title.textContent = event.name;
        const summary = document.createElement('span');
        summary.className = 'match-fixing-case-summary';
        summary.textContent = event.summary || '';
        const development = document.createElement('span');
        development.className = 'match-fixing-case-development';
        const developmentLabel = document.createElement('strong');
        developmentLabel.textContent = '案件脈絡';
        const developmentText = document.createElement('span');
        developmentText.textContent = event.development || '';
        development.append(developmentLabel, developmentText);
        const teamLabel = document.createElement('span');
        teamLabel.className = 'match-fixing-case-team';
        const teamCaption = document.createElement('span');
        teamCaption.textContent = '相關球隊';
        const teamNames = document.createElement('span');
        teamNames.textContent = event.teams.join('、');
        teamLabel.append(teamCaption, teamNames);
        const arrow = document.createElement('span');
        arrow.className = 'match-fixing-case-arrow';
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '↗';

        link.append(number, yearLabel, title, summary, development, teamLabel, arrow);
        item.appendChild(link);

        if (Array.isArray(event.peopleByTeam) && event.peopleByTeam.length) {
            const actions = document.createElement('div');
            actions.className = 'match-fixing-case-actions';
            const peopleButton = document.createElement('button');
            peopleButton.type = 'button';
            peopleButton.className = 'match-fixing-case-people-trigger';
            peopleButton.dataset.matchFixingYear = String(year);
            peopleButton.setAttribute('aria-haspopup', 'dialog');
            peopleButton.setAttribute('aria-controls', 'match-fixing-people-dialog');
            peopleButton.setAttribute('aria-label', `開啟 ${year} 年${event.name}涉案嫌疑與檢方處分分隊檔案`);
            const buttonLabel = document.createElement('span');
            buttonLabel.textContent = '查看分隊名單與檢方處分';
            const buttonArrow = document.createElement('span');
            buttonArrow.setAttribute('aria-hidden', 'true');
            buttonArrow.textContent = '↗';
            peopleButton.append(buttonLabel, buttonArrow);
            actions.appendChild(peopleButton);
            item.appendChild(actions);
        }
        list.appendChild(item);
    });

    const peopleDialog = document.getElementById('match-fixing-people-dialog');
    const peopleClose = document.getElementById('match-fixing-people-close');
    if (peopleDialog && peopleClose && list.dataset.peopleDialogBound !== 'true') {
        list.dataset.peopleDialogBound = 'true';
        list.addEventListener('click', event => {
            if (!(event.target instanceof Element)) return;
            const trigger = event.target.closest('.match-fixing-case-people-trigger');
            if (!trigger) return;
            renderMatchFixingPeopleDialog(trigger.dataset.matchFixingYear);
            peopleDialog.showModal();
        });
        peopleClose.addEventListener('click', () => peopleDialog.close());
        peopleDialog.addEventListener('click', event => {
            if (event.target === peopleDialog) peopleDialog.close();
        });
    }
}

function renderTeamHistoryTable(bodyId = 'team-history-body', options = {}) {
    const tableBody = document.getElementById(bodyId);
    if (!tableBody) return;
    const showHonors = options.showHonors !== false;

    tableBody.replaceChildren();

    [...teamHistoryData].sort((a, b) => a.year - b.year).forEach(yearData => {
        const row = document.createElement('tr');
        row.dataset.year = String(yearData.year);

        const defaultChampionName = showHonors ? seasonChampionData[yearData.year]?.annual : null;
        const champion = yearData.teams.find(team => team && team.name === defaultChampionName);

        // 年份欄位
        const yearCell = document.createElement('td');
        yearCell.className = 'year-cell';
        if (yearLeagueArchiveData[yearData.year]) {
            const yearButton = document.createElement('button');
            yearButton.type = 'button';
            yearButton.className = 'year-archive-trigger';
            yearButton.dataset.year = String(yearData.year);
            yearButton.textContent = yearData.year;
            yearButton.setAttribute('aria-haspopup', 'dialog');
            yearButton.setAttribute('aria-controls', 'year-archive-dialog');
            yearButton.setAttribute('aria-label', `查看 ${yearData.year} 年度聯盟戰績`);
            yearCell.appendChild(yearButton);
        } else {
            yearCell.textContent = yearData.year;
        }
        row.appendChild(yearCell);

        const displayTeams = [...yearData.teams];
        if (yearData.year < 2003) {
            // 收合高屏雷公與台北太陽間的保留欄，維持三商虎、和信鯨與時報鷹相鄰排列。
            displayTeams.splice(5, 1);
        }
        while (displayTeams.length && displayTeams[displayTeams.length - 1] === null) {
            displayTeams.pop();
        }

        // Rakuten 與誠泰太陽傳承線都跨兩欄置中，色塊維持一欄寬。
        for (let column = 0; column < displayTeams.length; column++) {
            const storedTeam = displayTeams[column];
            const spansRakutenLineage = yearData.year >= 2003
                && column === 4
                && storedTeam === null
                && rakutenLineageNames.has(displayTeams[column + 1]?.name);
            const spansChengTaiLineage = yearData.year >= 2003
                && column === 7
                && storedTeam === null
                && chengTaiLineageNames.has(displayTeams[column + 1]?.name);
            const spansCenteredLineage = spansRakutenLineage || spansChengTaiLineage;
            const team = spansCenteredLineage ? displayTeams[column + 1] : storedTeam;
            const teamCell = document.createElement('td');
            teamCell.className = 'team-cell';
            if (team) teamCell.dataset.team = team.name;
            if (spansCenteredLineage) {
                teamCell.colSpan = 2;
                teamCell.classList.add('lineage-centered-span');
                teamCell.style.setProperty('--lineage-cell-background', getTeamBackgroundColor(team.name, team.color));
            }

            if (team === null) {
                // 空欄位
                teamCell.className = 'team-cell empty-cell';
            } else {
                if (!spansCenteredLineage) {
                    teamCell.style.backgroundColor = getTeamBackgroundColor(team.name, team.color);
                }
                if (showHonors && champion === team) {
                    teamCell.classList.add('champion-cell');
                }

                // 隊徽圖片
                if (teamLogos[team.name]) {
                    const logoImg = document.createElement('img');
                    logoImg.src = teamLogos[team.name];
                    logoImg.alt = getTeamDisplayName(team.name);
                    logoImg.className = 'team-logo';
                    logoImg.onerror = function() {
                        this.style.display = 'none';
                    };
                    if (yearData.year === 2020 && team.name === '中信兄弟') {
                        const profileTrigger = document.createElement('button');
                        profileTrigger.type = 'button';
                        profileTrigger.className = 'team-profile-trigger';
                        profileTrigger.setAttribute('aria-haspopup', 'dialog');
                        profileTrigger.setAttribute('aria-label', '查看 2020 年中信兄弟年度簡介');
                        profileTrigger.title = '查看 2020 年中信兄弟年度簡介';
                        profileTrigger.appendChild(logoImg);
                        teamCell.appendChild(profileTrigger);
                    } else if (hasArchiveTeamProfile(yearData.year, team.name)) {
                        const profileTrigger = document.createElement('button');
                        profileTrigger.type = 'button';
                        profileTrigger.className = 'team-season-profile-trigger';
                        profileTrigger.dataset.year = String(yearData.year);
                        profileTrigger.dataset.team = team.name;
                        profileTrigger.setAttribute('aria-haspopup', 'dialog');
                        profileTrigger.setAttribute('aria-controls', 'season-profile-dialog');
                        const displayName = getTeamDisplayName(team.name);
                        profileTrigger.setAttribute('aria-label', `查看 ${yearData.year} 年${displayName}年度簡介`);
                        profileTrigger.title = `查看 ${yearData.year} 年${displayName}年度簡介`;
                        profileTrigger.appendChild(logoImg);
                        teamCell.appendChild(profileTrigger);
                    } else {
                        teamCell.appendChild(logoImg);
                    }
                }

                // 球隊名稱
                const teamNameDiv = document.createElement('div');
                teamNameDiv.className = 'team-name';
                teamNameDiv.textContent = getTeamDisplayName(team.name);
                teamCell.appendChild(teamNameDiv);

                const merger = teamMergerRelations.find(relation =>
                    relation.year === yearData.year && relation.successorName === team.name
                );
                if (merger) {
                    teamCell.classList.add('team-merger-successor-cell');
                }

                if (showHonors) {
                    addSeasonChampionBadges(teamCell, yearData.year, team.name, champion?.name);
                    addChallengeSeriesMark(teamCell, yearData.year, team.name);
                }

                // 新球隊標記
                if (team.isNew) {
                    const newTeamBadge = document.createElement('div');
                    newTeamBadge.className = 'new-team-badge';
                    newTeamBadge.textContent = 'NEW';
                    teamCell.appendChild(newTeamBadge);
                }

                // 隊名變更標記
                if (team.hasTeamName) {
                    teamCell.classList.add('team-name-change');
                }
            }

            row.appendChild(teamCell);
            if (spansCenteredLineage) column++;
        }

        tableBody.appendChild(row);
    });
    if (bodyId === 'team-history-body') renderChampionshipCharts();
}

function refreshRenderedChampionships() {
    document.querySelectorAll('#team-history-body tr[data-year]').forEach(row => {
        const year = Number(row.dataset.year);
        const annualChampion = seasonChampionData[year]?.annual;
        row.querySelectorAll('.team-cell').forEach(cell => {
            cell.classList.remove('champion-cell', 'season-champion-cell');
            cell.querySelector('.champion-badges')?.remove();
            cell.querySelector('.challenge-series-mark')?.remove();

            const teamName = cell.dataset.team || cell.querySelector('.team-name')?.textContent;
            if (!teamName) return;
            if (teamName === annualChampion) cell.classList.add('champion-cell');
            addSeasonChampionBadges(cell, year, teamName, annualChampion);
            addChallengeSeriesMark(cell, year, teamName);
        });
    });
    renderChampionshipCharts();
}

