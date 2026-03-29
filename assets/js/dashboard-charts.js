/* ============================================
   DASHBOARD CHARTS - Chart.js Configuration
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    // Common Chart Options
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.color = '#8892b0';

    // Admin Dashboard Charts
    if (document.getElementById('revenueChart')) {
        initAdminCharts();
    }

    // User Dashboard Charts
    if (document.getElementById('shipmentStatusChart')) {
        initUserCharts();
    }
});

function initAdminCharts() {
    // 1. Revenue Overview (Bar + Line)
    const ctxRevenue = document.getElementById('revenueChart').getContext('2d');
    new Chart(ctxRevenue, {
        type: 'bar',
        data: {
            labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
            datasets: [
                {
                    label: 'Revenue',
                    data: [1.8, 2.1, 1.9, 2.4, 2.2, 2.8],
                    backgroundColor: 'rgba(232, 163, 23, 0.2)',
                    borderColor: '#e8a317',
                    borderWidth: 1,
                    borderRadius: 4,
                    order: 2
                },
                {
                    label: 'Growth Trend',
                    data: [1.8, 2.15, 2.0, 2.45, 2.3, 2.9],
                    type: 'line',
                    borderColor: '#10b981',
                    borderWidth: 2,
                    tension: 0.4,
                    pointRadius: 3,
                    pointBackgroundColor: '#10b981',
                    order: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        callback: function (value) {
                            return '$' + value + 'M';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });

    // 2. Shipment Volume (Line Area)
    const ctxVolume = document.getElementById('volumeChart').getContext('2d');

    // Gradient for Volume
    const gradientVolume = ctxVolume.createLinearGradient(0, 0, 0, 300);
    gradientVolume.addColorStop(0, 'rgba(59, 130, 246, 0.3)');
    gradientVolume.addColorStop(1, 'rgba(59, 130, 246, 0)');

    new Chart(ctxVolume, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Shipment Volume',
                data: [150, 230, 180, 320, 290, 140, 120],
                backgroundColor: gradientVolume,
                borderColor: '#3b82f6',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 4,
                pointBackgroundColor: '#0a192f',
                pointBorderColor: '#3b82f6',
                pointBorderWidth: 2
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
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });

    // 3. Fleet Distribution (Doughnut)
    const ctxFleet = document.getElementById('fleetChart').getContext('2d');
    new Chart(ctxFleet, {
        type: 'doughnut',
        data: {
            labels: ['Active', 'Maintenance', 'Transit', 'Idle'],
            datasets: [{
                data: [65, 10, 20, 5],
                backgroundColor: [
                    '#10b981', // Active - Green
                    '#ef4444', // Maintenance - Red
                    '#3b82f6', // Transit - Blue
                    '#8892b0'  // Idle - Grey
                ],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                }
            }
        }
    });
}

function initUserCharts() {
    // 1. Shipment Status (Polar Area)
    const ctxStatus = document.getElementById('shipmentStatusChart').getContext('2d');
    new Chart(ctxStatus, {
        type: 'polarArea',
        data: {
            labels: ['Delivered', 'In Transit', 'Processing', 'Delayed', 'Returned'],
            datasets: [{
                data: [247, 45, 12, 4, 8],
                backgroundColor: [
                    'rgba(16, 185, 129, 0.6)', // Green
                    'rgba(59, 130, 246, 0.6)', // Blue
                    'rgba(245, 158, 11, 0.6)', // Orange
                    'rgba(239, 68, 68, 0.6)',  // Red
                    'rgba(136, 146, 176, 0.6)' // Grey
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        display: false,
                        backdropColor: 'transparent'
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        usePointStyle: true
                    }
                }
            }
        }
    });

    // 2. Monthly Spend (Vertical Bar)
    const ctxSpend = document.getElementById('spendChart').getContext('2d');
    new Chart(ctxSpend, {
        type: 'bar',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Shipping Spend ($)',
                data: [450, 720, 580, 910],
                backgroundColor: '#3b82f6',
                borderRadius: 4,
                barPercentage: 0.6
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
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        callback: function (value) {
                            return '$' + value;
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}
