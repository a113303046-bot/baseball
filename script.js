/** 頁面入口：初始化各頁面功能並提供公開方法。 */

// 頁面加載完成後執行
document.addEventListener('DOMContentLoaded', function() {
    console.log('初始化球隊沿革頁面...');

    // 綁定導覽優先於各區塊渲染，避免任一資料區塊發生錯誤時整頁無法切換。
    const historyPageNav = document.querySelector('.history-page-nav');
    const historyPageNavToggle = document.querySelector('.history-page-nav-toggle');
    const closeHistoryPageNav = () => {
        historyPageNav?.classList.remove('is-open');
        historyPageNavToggle?.setAttribute('aria-expanded', 'false');
    };
    historyPageNavToggle?.addEventListener('click', () => {
        const isOpen = historyPageNav?.classList.toggle('is-open') ?? false;
        historyPageNavToggle.setAttribute('aria-expanded', String(isOpen));
    });
    document.addEventListener('click', event => {
        if (!(event.target instanceof Node)) return;
        if (historyPageNav?.classList.contains('is-open')
            && !historyPageNav.contains(event.target)
            && !historyPageNavToggle?.contains(event.target)) closeHistoryPageNav();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') closeHistoryPageNav();
    });
    historyPageNav?.addEventListener('click', event => {
        if (!(event.target instanceof Element)) return;
        const link = event.target.closest('a[href^="#"]');
        if (!link || !historyPageNav.contains(link)) return;
        closeHistoryPageNav();
        try {
            setActiveHistoryPage(link.hash.slice(1));
        } catch (error) {
            console.error('頁面切換時發生錯誤。', error);
        }
    });
    historySectionScrollControls();
    window.addEventListener('hashchange', syncHistoryPageFromHash);
    window.addEventListener('popstate', syncHistoryPageFromHash);

    // 生成動態表格
    renderTeamHistoryTable();
    renderMatchFixingCaseCards();
    initializeTeamProfileDialog();
    initializeChampionGameDialog();
    initializeTaiwanSeriesDialog();
    initializeTmlChampionshipSeriesDialog();
    initializeChallengeSeriesDialog();
    initializeChampionConfetti();
    initializeSeasonProfileDialog();
    initializeYearArchiveDialog();
    initializeHistoricalFantasyTeam();
    initializeChampionshipAdmin();
    initializeInternationalHistory();
    initializeBallparkHistory();

    // 執行初始化函數
    initializeTeamLogos();
    addInteractiveEffects();
    displayChampionshipStats();
    syncHistoryPageFromHash();
    if (typeof firebase !== 'undefined' && typeof firebase.auth === 'function') {
        firebase.auth().onAuthStateChanged(user => { if (user) syncHistoryPageFromHash(); });
    }

    console.log('✓ 頁面初始化完成');
});

function historySectionScrollControls() {
    document.querySelector('.match-fixing-history-page')?.addEventListener('click', event => {
        if (!(event.target instanceof Element)) return;
        const button = event.target.closest('button[data-scroll-target]');
        if (!button) return;
        const target = document.getElementById(button.dataset.scrollTarget);
        if (!target) return;
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.focus({ preventScroll: true });
    });
}

// 提供公開的重新加載隊徽方法（如果動態更新圖片）
window.reloadTeamLogos = function() {
    console.log('重新加載隊徽...');
    initializeTeamLogos();
};

// 提供獲取冠軍統計的公開方法
window.getChampionshipStats = function() {
    const champStats = {};
    const winBars = document.querySelectorAll('.timeline_bar.win');
    
    winBars.forEach(bar => {
        const teamName = bar.querySelector('.team_logo a')?.getAttribute('title') || '未知';
        champStats[teamName] = (champStats[teamName] || 0) + 1;
    });
    
    return champStats;
};
