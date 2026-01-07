export function initUI() {
    // 1. Scrollbar Stability (External Fix)
    document.documentElement.style.overflowY = 'scroll';
    document.documentElement.style.overflowX = 'hidden'; // Prevent horizontal twitch

    // 2. Footer/Blank Space Mitigation (External Fix)
    const fixLayout = () => {
        const wrap = document.querySelector('.wrapper');
        const sidebar = document.querySelector('#sidebar');
        const content = document.querySelector('#content');

        if (wrap) {
            wrap.style.minHeight = '100vh';
            // wrap.style.background = '#f8f9fa'; /* REMOVED for Dark Mode */
        }

        // Dynamic Height Matching
        if (sidebar && content) {
            const maxH = Math.max(
                sidebar.scrollHeight,
                content.scrollHeight,
                document.documentElement.clientHeight
            );
            sidebar.style.minHeight = maxH + 'px';
        }
    };

    // Run interval to catch animations
    setInterval(fixLayout, 500);
    window.addEventListener('resize', fixLayout);
    new MutationObserver(fixLayout).observe(document.body, { childList: true, subtree: true });

    // 3. Chart Upgrade (Runtime)
    const chartObserver = new MutationObserver((list) => {
        for (const m of list) {
            m.addedNodes.forEach(n => {
                if (n.tagName === 'CANVAS' || n.querySelector?.('canvas')) {
                    setTimeout(upgradeCharts, 200);
                }
            });
        }
    });
    chartObserver.observe(document.body, { childList: true, subtree: true });
}

function upgradeCharts() {
    if (typeof Chart === 'undefined') return;

    ['patientsPieChart', 'doctorsBarChart', 'appointmentsDonutChart'].forEach(id => {
        const c = Chart.getChart(id);
        if (c) {
            c.options.plugins.legend.labels.font = { family: 'system-ui', size: 12 };
            c.update('none');
        }
    });
}
