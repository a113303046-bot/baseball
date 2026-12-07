function initializeBallparkHistory() {
    const filters = document.getElementById('ballpark-region-filters');
    const grid = document.getElementById('ballpark-grid');
    const status = document.getElementById('ballpark-results-status');
    if (!filters || !grid || !status || !Array.isArray(ballparkData)) return;

    const regions = ['全部', '北部', '中部', '南部', '東部'];
    filters.replaceChildren();
    regions.forEach((region, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'ballpark-region-filter';
        button.dataset.region = region;
        button.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
        button.textContent = region;
        filters.appendChild(button);
    });

    grid.replaceChildren();
    ballparkData.forEach((ballpark, index) => {
        const item = document.createElement('li');
        item.className = 'ballpark-grid-item';
        item.dataset.region = ballpark.region;

        const card = document.createElement('article');
        card.className = `ballpark-card${ballpark.category === '球團主場' ? ' is-home-park' : ''}`;

        const top = document.createElement('div');
        top.className = 'ballpark-card-top';
        const number = document.createElement('span');
        number.className = 'ballpark-card-number';
        number.textContent = String(index + 1).padStart(2, '0');
        const category = document.createElement('span');
        category.className = 'ballpark-card-category';
        category.textContent = ballpark.category;
        const mark = document.createElement('span');
        mark.className = 'ballpark-card-mark';
        mark.setAttribute('aria-hidden', 'true');
        mark.textContent = '◆';
        top.append(number, category, mark);

        const heading = document.createElement('div');
        heading.className = 'ballpark-card-heading';
        const district = document.createElement('p');
        district.className = 'ballpark-card-district';
        district.textContent = `${ballpark.region}｜${ballpark.district}`;
        const title = document.createElement('h4');
        title.textContent = ballpark.name;
        const highlight = document.createElement('p');
        highlight.className = 'ballpark-card-highlight';
        highlight.textContent = ballpark.highlight;
        heading.append(district, title, highlight);

        const facts = document.createElement('dl');
        facts.className = 'ballpark-card-facts';
        [
            ['常見主場／賽事', ballpark.homeClub],
            ['觀眾容量', ballpark.capacity],
            ['地址', ballpark.address]
        ].forEach(([label, value]) => {
            const row = document.createElement('div');
            row.className = 'ballpark-card-fact';
            const term = document.createElement('dt');
            term.textContent = label;
            const detail = document.createElement('dd');
            detail.textContent = value;
            row.append(term, detail);
            facts.appendChild(row);
        });

        const sources = document.createElement('div');
        sources.className = 'ballpark-card-sources';
        [{ label: ballpark.sourceLabel, url: ballpark.sourceUrl }, ...(ballpark.additionalSources || [])]
            .forEach(sourceInfo => {
                const source = document.createElement('a');
                source.className = 'ballpark-card-source';
                source.href = sourceInfo.url;
                source.target = '_blank';
                source.rel = 'noopener noreferrer';
                source.textContent = `${sourceInfo.label} ↗`;
                sources.appendChild(source);
            });

        card.append(top, heading, facts, sources);
        item.appendChild(card);
        grid.appendChild(item);
    });

    const updateFilter = region => {
        let visibleCount = 0;
        grid.querySelectorAll('.ballpark-grid-item').forEach(item => {
            const visible = region === '全部' || item.dataset.region === region;
            item.hidden = !visible;
            if (visible) visibleCount += 1;
        });
        filters.querySelectorAll('.ballpark-region-filter').forEach(button => {
            button.setAttribute('aria-pressed', button.dataset.region === region ? 'true' : 'false');
        });
        status.textContent = region === '全部'
            ? `收錄 ${visibleCount} 座球場，依 2026 球季中職一軍賽事場地整理。`
            : `${region}地區共有 ${visibleCount} 座球場。`;
    };

    filters.addEventListener('click', event => {
        if (!(event.target instanceof Element)) return;
        const button = event.target.closest('.ballpark-region-filter');
        if (!button || !filters.contains(button)) return;
        updateFilter(button.dataset.region);
    });
    updateFilter('全部');
}
