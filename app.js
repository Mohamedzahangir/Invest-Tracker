// Application Data
const portfolioData = {
    portfolioSummary: {
        totalValue: 1250000,
        totalInvestment: 1100000,
        totalReturns: 150000,
        returnsPercentage: 13.64,
        todaysPnL: 8500,
        todaysPnLPercent: 0.68
    },
    platformConnections: [
        {
            name: "Zerodha",
            status: "connected",
            lastSync: "2025-08-12T10:30:00",
            holdings: 750000,
            logo: "zerodha"
        },
        {
            name: "Groww",
            status: "connected", 
            lastSync: "2025-08-12T11:15:00",
            holdings: 350000,
            logo: "groww"
        },
        {
            name: "Upstox",
            status: "connected",
            lastSync: "2025-08-12T09:45:00", 
            holdings: 150000,
            logo: "upstox"
        },
        {
            name: "Angel One",
            status: "disconnected",
            lastSync: null,
            holdings: 0,
            logo: "angelone"
        }
    ],
    assetAllocation: [
        {category: "Equity", value: 750000, percentage: 60, color: "#4F46E5"},
        {category: "Mutual Funds", value: 375000, percentage: 30, color: "#10B981"},
        {category: "Debt", value: 87500, percentage: 7, color: "#F59E0B"},
        {category: "Gold/Commodities", value: 37500, percentage: 3, color: "#EF4444"}
    ],
    sectorAllocation: [
        {sector: "Technology", percentage: 25, value: 312500},
        {sector: "Banking & Financial", percentage: 18, value: 225000},
        {sector: "Healthcare", percentage: 12, value: 150000},
        {sector: "Consumer Goods", percentage: 15, value: 187500},
        {sector: "Energy", percentage: 10, value: 125000},
        {sector: "Others", percentage: 20, value: 250000}
    ],
    topHoldings: [
        {name: "Reliance Industries", platform: "Zerodha", value: 125000, returns: 15.2, allocation: 10},
        {name: "HDFC Bank", platform: "Groww", value: 87500, returns: 12.8, allocation: 7},
        {name: "Infosys", platform: "Zerodha", value: 75000, returns: 18.5, allocation: 6},
        {name: "SBI Bluechip Fund", platform: "Groww", value: 62500, returns: 14.3, allocation: 5},
        {name: "TCS", platform: "Upstox", value: 50000, returns: 16.7, allocation: 4}
    ],
    performanceHistory: [
        {month: "Jan 2025", value: 1050000, returns: 5.0},
        {month: "Feb 2025", value: 1120000, returns: 6.67},
        {month: "Mar 2025", value: 1080000, returns: -3.57},
        {month: "Apr 2025", value: 1150000, returns: 6.48},
        {month: "May 2025", value: 1200000, returns: 4.35},
        {month: "Jun 2025", value: 1180000, returns: -1.67},
        {month: "Jul 2025", value: 1230000, returns: 4.24},
        {month: "Aug 2025", value: 1250000, returns: 1.63}
    ],
    aiInsights: [
        {
            type: "rebalancing",
            title: "Consider Rebalancing Technology Exposure",
            description: "Your technology allocation (25%) is above your target of 20%. Consider booking profits.",
            priority: "medium",
            action: "Reduce by ₹62,500"
        },
        {
            type: "opportunity",
            title: "Banking Sector Opportunity",
            description: "Banking stocks are trading at attractive valuations. Consider increasing allocation.",
            priority: "high",
            action: "Increase by ₹50,000"
        },
        {
            type: "alert",
            title: "Debt Allocation Below Target",
            description: "Your debt allocation (7%) is below recommended 10% for better risk management.",
            priority: "low",
            action: "Add ₹37,500"
        }
    ],
    marketComparison: {
        portfolio: {
            returns1M: 1.63,
            returns3M: 4.24,
            returns6M: 8.33,
            returns1Y: 13.64
        },
        nifty50: {
            returns1M: 1.2,
            returns3M: 3.8,
            returns6M: 7.5,
            returns1Y: 11.2
        },
        sensex: {
            returns1M: 1.1,
            returns3M: 3.6,
            returns6M: 7.2,
            returns1Y: 10.8
        }
    }
};

// DOM Elements
let portfolioGrowthChart, assetAllocationChart, sectorAllocationChart, marketComparisonChart;

// Utility Functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

function formatNumber(num) {
    return new Intl.NumberFormat('en-IN').format(num);
}

function formatPercentage(num) {
    return `${num >= 0 ? '+' : ''}${num.toFixed(2)}%`;
}

function getTimeAgo(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffInMinutes < 60) {
        return `${diffInMinutes} minutes ago`;
    } else if (diffInMinutes < 1440) {
        return `${Math.floor(diffInMinutes / 60)} hours ago`;
    } else {
        return `${Math.floor(diffInMinutes / 1440)} days ago`;
    }
}

// Navigation
function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const viewContainers = document.querySelectorAll('.view-container');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetView = item.dataset.view;

            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Show target view
            viewContainers.forEach(view => view.classList.remove('active'));
            document.getElementById(targetView).classList.add('active');

            // Initialize view-specific content
            if (targetView === 'analytics') {
                initializeAnalytics();
            } else if (targetView === 'platforms') {
                initializePlatforms();
            } else if (targetView === 'insights') {
                initializeInsights();
            } else if (targetView === 'holdings') {
                initializeHoldings();
            }
        });
    });
}

// Theme Toggle
function initializeThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-color-scheme', currentTheme);
    
    // Update icon based on current theme
    updateThemeIcon(currentTheme);
    
    themeToggle.addEventListener('click', () => {
        const isLight = body.getAttribute('data-color-scheme') === 'light';
        const newTheme = isLight ? 'dark' : 'light';
        
        body.setAttribute('data-color-scheme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Re-render charts with new theme colors
        setTimeout(() => {
            initializeCharts();
            if (document.getElementById('analytics').classList.contains('active')) {
                initializeAnalytics();
            }
        }, 100);
    });
}

function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

// Initialize Overview Dashboard
function initializeOverview() {
    // Update summary cards
    const summary = portfolioData.portfolioSummary;
    
    document.getElementById('totalValue').textContent = formatCurrency(summary.totalValue);
    document.getElementById('totalReturns').textContent = `+${formatCurrency(summary.totalReturns)} (${summary.returnsPercentage}%)`;
    document.getElementById('todayPnL').textContent = `+${formatCurrency(summary.todaysPnL)}`;
    document.getElementById('todayPnLPercent').textContent = `+${summary.todaysPnLPercent}%`;
    document.getElementById('totalInvestment').textContent = formatCurrency(summary.totalInvestment);
    document.getElementById('overallReturns').textContent = `${summary.returnsPercentage}%`;

    // Initialize platform list
    initializePlatformList();
    
    // Initialize charts
    initializeCharts();
}

function initializePlatformList() {
    const platformList = document.getElementById('platformList');
    platformList.innerHTML = '';

    portfolioData.platformConnections.forEach(platform => {
        const platformItem = document.createElement('div');
        platformItem.className = 'platform-item';
        
        const logoText = platform.name.charAt(0).toUpperCase();
        const statusClass = platform.status === 'connected' ? 'connected' : 'disconnected';
        const lastSyncText = platform.lastSync ? getTimeAgo(platform.lastSync) : 'Never';
        
        platformItem.innerHTML = `
            <div class="platform-logo">${logoText}</div>
            <div class="platform-info">
                <h4>${platform.name}</h4>
                <span class="platform-status ${statusClass}">${platform.status}</span>
                <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-top: var(--space-2);">
                    Last sync: ${lastSyncText}
                </div>
            </div>
        `;
        
        platformList.appendChild(platformItem);
    });
}

// Initialize Charts
function initializeCharts() {
    initializePortfolioGrowthChart();
    initializeAssetAllocationChart();
}

function initializePortfolioGrowthChart() {
    const ctx = document.getElementById('portfolioGrowthChart').getContext('2d');
    
    if (portfolioGrowthChart) {
        portfolioGrowthChart.destroy();
    }
    
    const labels = portfolioData.performanceHistory.map(item => item.month);
    const data = portfolioData.performanceHistory.map(item => item.value);
    
    portfolioGrowthChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Portfolio Value',
                data: data,
                borderColor: '#1FB8CD',
                backgroundColor: 'rgba(31, 184, 205, 0.1)',
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#1FB8CD',
                pointBorderColor: '#1FB8CD',
                pointHoverBackgroundColor: '#1FB8CD',
                pointHoverBorderColor: '#1FB8CD'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function(value) {
                            return '₹' + (value / 100000).toFixed(1) + 'L';
                        }
                    }
                }
            },
            elements: {
                point: {
                    radius: 4,
                    hoverRadius: 6
                }
            }
        }
    });
}

function initializeAssetAllocationChart() {
    const ctx = document.getElementById('assetAllocationChart').getContext('2d');
    
    if (assetAllocationChart) {
        assetAllocationChart.destroy();
    }
    
    const chartColors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5'];
    
    assetAllocationChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: portfolioData.assetAllocation.map(item => item.category),
            datasets: [{
                data: portfolioData.assetAllocation.map(item => item.percentage),
                backgroundColor: chartColors,
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true
                    }
                }
            },
            cutout: '65%'
        }
    });
}

// Initialize Analytics
function initializeAnalytics() {
    initializeSectorAllocationChart();
    initializeMarketComparisonChart();
}

function initializeSectorAllocationChart() {
    const ctx = document.getElementById('sectorAllocationChart').getContext('2d');
    
    if (sectorAllocationChart) {
        sectorAllocationChart.destroy();
    }
    
    const chartColors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545'];
    
    sectorAllocationChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: portfolioData.sectorAllocation.map(item => item.sector),
            datasets: [{
                label: 'Allocation %',
                data: portfolioData.sectorAllocation.map(item => item.percentage),
                backgroundColor: chartColors,
                borderRadius: 4,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                },
                x: {
                    ticks: {
                        maxRotation: 45
                    }
                }
            }
        }
    });
}

function initializeMarketComparisonChart() {
    const ctx = document.getElementById('marketComparisonChart').getContext('2d');
    
    if (marketComparisonChart) {
        marketComparisonChart.destroy();
    }
    
    const comparison = portfolioData.marketComparison;
    
    marketComparisonChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['1M', '3M', '6M', '1Y'],
            datasets: [
                {
                    label: 'Your Portfolio',
                    data: [comparison.portfolio.returns1M, comparison.portfolio.returns3M, comparison.portfolio.returns6M, comparison.portfolio.returns1Y],
                    backgroundColor: '#1FB8CD',
                    borderRadius: 4
                },
                {
                    label: 'Nifty 50',
                    data: [comparison.nifty50.returns1M, comparison.nifty50.returns3M, comparison.nifty50.returns6M, comparison.nifty50.returns1Y],
                    backgroundColor: '#FFC185',
                    borderRadius: 4
                },
                {
                    label: 'Sensex',
                    data: [comparison.sensex.returns1M, comparison.sensex.returns3M, comparison.sensex.returns6M, comparison.sensex.returns1Y],
                    backgroundColor: '#B4413C',
                    borderRadius: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

// Initialize Platforms
function initializePlatforms() {
    const platformsGrid = document.getElementById('platformsGrid');
    platformsGrid.innerHTML = '';

    portfolioData.platformConnections.forEach(platform => {
        const platformCard = document.createElement('div');
        platformCard.className = 'platform-card';
        
        const logoText = platform.name.charAt(0).toUpperCase();
        const statusClass = platform.status === 'connected' ? 'connected' : 'disconnected';
        const lastSyncText = platform.lastSync ? getTimeAgo(platform.lastSync) : 'Never synced';
        const buttonText = platform.status === 'connected' ? 'Disconnect' : 'Connect';
        const buttonClass = platform.status === 'connected' ? 'btn--secondary' : 'btn--primary';
        
        platformCard.innerHTML = `
            <div class="platform-card-header">
                <div class="platform-card-logo">${logoText}</div>
                <div class="platform-card-info">
                    <h3>${platform.name}</h3>
                    <span class="platform-status ${statusClass}">${platform.status}</span>
                </div>
            </div>
            <div class="platform-card-body">
                <div class="platform-stat">
                    <span class="platform-stat-label">Holdings Value</span>
                    <span class="platform-stat-value">${formatCurrency(platform.holdings)}</span>
                </div>
                <div class="platform-stat">
                    <span class="platform-stat-label">Last Sync</span>
                    <span class="platform-stat-value">${lastSyncText}</span>
                </div>
            </div>
            <div class="platform-card-footer">
                <button class="btn ${buttonClass} btn--full-width" onclick="togglePlatformConnection('${platform.name}')">${buttonText}</button>
            </div>
        `;
        
        platformsGrid.appendChild(platformCard);
    });

    // Add "Add New Platform" card
    const addPlatformCard = document.createElement('div');
    addPlatformCard.className = 'platform-card';
    addPlatformCard.style.border = '2px dashed var(--color-border)';
    addPlatformCard.style.display = 'flex';
    addPlatformCard.style.alignItems = 'center';
    addPlatformCard.style.justifyContent = 'center';
    addPlatformCard.style.minHeight = '200px';
    addPlatformCard.style.cursor = 'pointer';
    
    addPlatformCard.innerHTML = `
        <div style="text-align: center;">
            <i class="fas fa-plus" style="font-size: var(--font-size-4xl); color: var(--color-primary); margin-bottom: var(--space-16);"></i>
            <h3 style="margin: 0; color: var(--color-primary);">Add New Platform</h3>
            <p style="color: var(--color-text-secondary); margin: var(--space-8) 0 0 0;">Connect another broker account</p>
        </div>
    `;
    
    addPlatformCard.addEventListener('click', () => {
        document.getElementById('connectModal').classList.remove('hidden');
    });
    
    platformsGrid.appendChild(addPlatformCard);
}

// Initialize Insights
function initializeInsights() {
    const insightsGrid = document.getElementById('insightsGrid');
    insightsGrid.innerHTML = '';

    portfolioData.aiInsights.forEach(insight => {
        const insightCard = document.createElement('div');
        insightCard.className = 'insight-card';
        
        let iconClass = 'fas fa-balance-scale';
        if (insight.type === 'opportunity') iconClass = 'fas fa-chart-line';
        if (insight.type === 'alert') iconClass = 'fas fa-exclamation-triangle';
        
        insightCard.innerHTML = `
            <div class="insight-icon ${insight.type}">
                <i class="${iconClass}"></i>
            </div>
            <div class="insight-content">
                <h4>${insight.title}</h4>
                <p>${insight.description}</p>
                <span class="insight-priority ${insight.priority}">${insight.priority} priority</span>
                <div class="insight-action">${insight.action}</div>
            </div>
        `;
        
        insightsGrid.appendChild(insightCard);
    });
}

// Initialize Holdings
function initializeHoldings() {
    const holdingsTable = document.getElementById('holdingsTable').getElementsByTagName('tbody')[0];
    holdingsTable.innerHTML = '';

    portfolioData.topHoldings.forEach(holding => {
        const row = holdingsTable.insertRow();
        
        const returnsClass = holding.returns >= 0 ? 'returns-positive' : 'returns-negative';
        
        row.innerHTML = `
            <td>
                <div class="holding-name">${holding.name}</div>
            </td>
            <td>
                <span class="platform-badge">${holding.platform}</span>
            </td>
            <td>${formatCurrency(holding.value)}</td>
            <td class="${returnsClass}">${formatPercentage(holding.returns)}</td>
            <td>${holding.allocation}%</td>
        `;
    });
}

// Platform Connection Toggle
function togglePlatformConnection(platformName) {
    const platform = portfolioData.platformConnections.find(p => p.name === platformName);
    if (platform) {
        platform.status = platform.status === 'connected' ? 'disconnected' : 'connected';
        if (platform.status === 'connected') {
            platform.lastSync = new Date().toISOString();
        } else {
            platform.lastSync = null;
            platform.holdings = 0;
        }
        
        // Refresh the platforms view
        initializePlatforms();
        initializePlatformList();
    }
}

// Modal Functions
function initializeModal() {
    const modal = document.getElementById('connectModal');
    const closeModal = document.getElementById('closeModal');
    
    closeModal.addEventListener('click', () => {
        modal.classList.add('hidden');
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });
}

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeThemeToggle();
    initializeOverview();
    initializeModal();
    
    // Add smooth transitions
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
});

// Make togglePlatformConnection available globally
window.togglePlatformConnection = togglePlatformConnection;