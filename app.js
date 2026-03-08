document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Theme Management
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const themeIcon = document.getElementById('theme-icon');

    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    htmlElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.setAttribute('data-lucide', 'sun');
        } else {
            themeIcon.setAttribute('data-lucide', 'moon');
        }
        lucide.createIcons();
    }

    // Background Management
    const bgOverlay = document.getElementById('main-bg');
    const viewBackgrounds = {
        'dashboard': 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?auto=format&fit=crop&q=80&w=2670',
        'leads': 'https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&q=80&w=2670',
        'logs': 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=2670',
        'recordings': 'https://images.unsplash.com/photo-1483058712412-4245e9b90334?auto=format&fit=crop&q=80&w=2670',
        'performance': 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=2670',
        'dialer': 'https://images.unsplash.com/photo-1557426165-8dbd669ecb78?auto=format&fit=crop&q=80&w=2670'
    };

    function updateBackground(view) {
        if (viewBackgrounds[view]) {
            bgOverlay.style.backgroundImage = `url('${viewBackgrounds[view]}')`;
        }
    }

    // Initial background
    updateBackground('dashboard');

    // Mock Data
    const agents = ['Ahmed Khan', 'Sana Malik', 'Zubair Ali', 'Maria J.', 'Usman S.'];
    const callLogs = [
        { id: 1, date: '10:24', agent: 'Ahmed Khan', customer: '+92 300 1234567', duration: '4:12', status: 'Success' },
        { id: 2, date: '10:15', agent: 'Sana Malik', customer: '+92 321 9876543', duration: '2:45', status: 'Pending' },
        { id: 3, date: '09:58', agent: 'Ahmed Khan', customer: '+92 333 4567890', duration: '1:30', status: 'Failed' },
        { id: 4, date: '09:42', agent: 'Zubair Ali', customer: '+92 345 1122334', duration: '6:20', status: 'Success' },
        { id: 5, date: '09:30', agent: 'Sana Malik', customer: '+92 312 5566778', duration: '3:15', status: 'Success' }
    ];

    const leaderboardData = [
        { rank: 1, name: 'Sana Malik', score: '124 Calls' },
        { rank: 2, name: 'Ahmed Khan', score: '118 Calls' },
        { rank: 3, name: 'Zubair Ali', score: '95 Calls' },
        { rank: 4, name: 'Maria J.', score: '88 Calls' }
    ];

    // Render Components
    const renderCallLogs = (data = callLogs) => {
        const tbody = document.getElementById('call-logs-body');
        tbody.innerHTML = data.map(log => `
            <tr id="log-${log.id}">
                <td>${log.date}</td>
                <td class="agent-cell">
                    <img src="https://ui-avatars.com/api/?name=${log.agent}&background=random" class="agent-avatar" alt="${log.agent}">
                    <span>${log.agent}</span>
                </td>
                <td>${log.customer}</td>
                <td>${log.duration}</td>
                <td>
                    <span class="status-pills ${log.status.toLowerCase()}">${log.status}</span>
                </td>
                <td>
                    <div style="display: flex; gap: 8px;">
                        <button class="play-btn" onclick="playRecording('${log.agent}', '${log.duration}', false)" title="Play Recording">
                            <i data-lucide="play"></i>
                        </button>
                        <button class="play-btn" style="background: var(--warning-light); color: var(--warning);" onclick="playRecording('${log.agent}', 'Live', true)" title="Monitor/Barge">
                            <i data-lucide="mic"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
        lucide.createIcons();
    };

    const renderLeaderboard = () => {
        const container = document.getElementById('leaderboard');
        container.innerHTML = leaderboardData.map(item => `
            <div class="leader-item">
                <span class="leader-rank">#${item.rank}</span>
                <img src="https://ui-avatars.com/api/?name=${item.name}&background=random" class="leader-avatar">
                <div class="leader-info">
                    <span class="leader-name">${item.name}</span>
                    <span class="leader-score">${item.score}</span>
                </div>
                <i data-lucide="trending-up" style="width: 16px; color: var(--success);"></i>
            </div>
        `).join('');
        lucide.createIcons();
    };

    // Live Metrics Simulation
    setInterval(() => {
        const active = document.getElementById('active-calls');
        const queue = document.getElementById('queue-count');
        const agentsVal = document.getElementById('agents-online');

        // Random slight fluctuations
        const activeVal = parseInt(active.textContent) + (Math.random() > 0.5 ? 1 : -1);
        const queueVal = Math.max(0, parseInt(queue.textContent) + (Math.random() > 0.7 ? 1 : -1));

        active.textContent = Math.max(0, activeVal);
        queue.textContent = queueVal;

        // Update Target (Simulated progress)
        const targetFill = document.getElementById('target-fill');
        const targetPct = document.getElementById('target-pct');
        let currentPct = parseInt(targetPct.textContent);
        if (currentPct < 98) {
            currentPct += 0.1;
            targetPct.textContent = currentPct.toFixed(1) + '%';
            targetFill.style.width = currentPct + '%';
        }
    }, 5000);

    // Smart Search
    const smartSearch = document.getElementById('smart-search');
    smartSearch.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = callLogs.filter(log =>
            log.customer.toLowerCase().includes(query) ||
            log.agent.toLowerCase().includes(query) ||
            log.status.toLowerCase().includes(query)
        );
        renderCallLogs(filtered);
    });

    // Table Filter
    const tableFilter = document.getElementById('table-filter');
    tableFilter.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = callLogs.filter(log => log.agent.toLowerCase().includes(query));
        renderCallLogs(filtered);
    });

    // Modal Logic
    const dispModal = document.getElementById('disposition-modal');
    window.showDisposition = (customer) => {
        document.getElementById('disp-customer').textContent = customer;
        dispModal.classList.add('active');
    };

    window.submitDisposition = (type) => {
        console.log(`Call result for customer: ${type}`);
        dispModal.classList.remove('active');
        // Show success notification
        alert(`Call disposition saved: ${type}`);
    };

    document.querySelector('.close-modal').addEventListener('click', () => {
        dispModal.classList.remove('active');
    });

    // Simulate Call Logic
    document.getElementById('sim-call').addEventListener('click', () => {
        const customer = '+92 300 9998877';
        alert(`Incoming Call from ${customer}... Simulation Active.`);
        setTimeout(() => {
            window.showDisposition(customer);
        }, 3000);
    });

    // Recording Player Logic
    window.playRecording = (agent, duration, isLive) => {
        const player = document.getElementById('recording-player');
        const bargeIcon = player.querySelector('.barge-icon');

        player.querySelector('.player-title').textContent = isLive ? `MONITORING: ${agent}` : `Call_with_${agent.replace(' ', '_')}.mp3`;
        player.querySelector('.player-duration').textContent = isLive ? 'LIVE | 0:00' : `0:00 / ${duration}`;

        bargeIcon.style.display = isLive ? 'block' : 'none';

        player.classList.remove('hidden');
    };

    document.querySelector('.close-player').addEventListener('click', () => {
        document.getElementById('recording-player').classList.add('hidden');
    });

    // Export Logic
    window.exportData = (format) => {
        alert(`Generating and downloading ${format} report...`);
    };

    // Chart.js Configuration
    const ctx = document.getElementById('callVolumeChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Successful Calls',
                data: [45, 60, 52, 75, 68, 30, 42],
                backgroundColor: '#10b981',
                borderRadius: 6,
            }, {
                label: 'Total Calls',
                data: [120, 190, 150, 210, 180, 90, 110],
                backgroundColor: '#0066FF',
                borderRadius: 6,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'top', labels: { font: { family: 'Outfit' } } }
            },
            scales: {
                y: { grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { font: { family: 'Outfit' } } },
                x: { grid: { display: false }, ticks: { font: { family: 'Outfit' } } }
            }
        }
    });

    // Sidebar Navigation & View Switching
    const navItems = document.querySelectorAll('.nav-item');
    const pageTitle = document.getElementById('page-title');
    const dashboardContent = document.querySelector('.content-wrapper');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();

            // Update Active State
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Update Title and Background
            const view = item.getAttribute('data-view');
            pageTitle.textContent = view.charAt(0).toUpperCase() + view.slice(1) + ' Overview';
            updateBackground(view);

            // View Switching Logic
            if (view === 'dashboard') {
                dashboardContent.style.display = 'block';
                // Remove any previous temporary view containers
                const tempView = document.getElementById('temp-view-container');
                if (tempView) tempView.remove();
            } else {
                // Hide main dashboard
                dashboardContent.style.display = 'none';

                // Show temporary placeholder for other views
                let tempView = document.getElementById('temp-view-container');
                if (!tempView) {
                    tempView = document.createElement('div');
                    tempView.id = 'temp-view-container';
                    tempView.className = 'content-wrapper';
                    document.querySelector('.main-content').appendChild(tempView);
                }

                tempView.innerHTML = `
                    <div class="grid-item" style="padding: 40px; text-align: center; background: var(--card-bg); border-radius: var(--radius-lg); box-shadow: var(--shadow);">
                        <i data-lucide="${item.querySelector('i').getAttribute('data-lucide')}" style="width: 64px; height: 64px; color: var(--primary); margin-bottom: 20px;"></i>
                        <h2 style="font-size: 2rem; margin-bottom: 10px;">${view.charAt(0).toUpperCase() + view.slice(1)} Section</h2>
                        <p style="color: var(--text-muted);">Accessing the ${view} database... This section is now open and ready for your data.</p>
                        <button class="btn btn-primary" style="margin-top: 24px;" onclick="location.reload()">Return to Dashboard</button>
                    </div>
                `;
                lucide.createIcons();
            }
        });
    });

    // Initial Renders
    renderCallLogs();
    renderLeaderboard();
});
