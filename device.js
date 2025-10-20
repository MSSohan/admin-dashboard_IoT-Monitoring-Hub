// Device-specific JavaScript functionality
class DeviceMonitor {
    constructor() {
        this.deviceChart = null;
        this.secondaryChart = null;
        this.updateInterval = null;

        this.init();
        this.initCharts();
        this.startRealTimeUpdates();
        this.bindEvents();
    }

    init() {
        this.updateLastSeenTime();
        this.updateMetrics();
    }

    initCharts() {
        // Main device chart (Current & Voltage)
        const deviceCtx = document.getElementById('device-chart').getContext('2d');
        this.deviceChart = new Chart(deviceCtx, {
            type: 'line',
            data: {
                labels: this.generateTimeLabels(24),
                datasets: [{
                    label: 'Current (A)',
                    data: this.generateRandomData(10, 20, 24),
                    borderColor: '#ff006e',
                    backgroundColor: 'rgba(255, 0, 110, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 6
                }, {
                    label: 'Voltage (V)',
                    data: this.generateRandomData(215, 225, 24),
                    borderColor: '#ffaa00',
                    backgroundColor: 'rgba(255, 170, 0, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: '#ffffff',
                            font: { size: 12 }
                        }
                    }
                },
                scales: {
                    x: {
                        display: true,
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#a0a0a0', font: { size: 10 } }
                    },
                    y: {
                        display: true,
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#a0a0a0', font: { size: 10 } }
                    }
                }
            }
        });

        // Secondary chart (Power & Temperature)
        const secondaryCtx = document.getElementById('device-secondary-chart').getContext('2d');
        this.secondaryChart = new Chart(secondaryCtx, {
            type: 'line',
            data: {
                labels: this.generateTimeLabels(24),
                datasets: [{
                    label: 'Power (kW)',
                    data: this.generateRandomData(2, 5, 24),
                    borderColor: '#7b2cbf',
                    backgroundColor: 'rgba(123, 44, 191, 0.2)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 6,
                    yAxisID: 'y'
                }, {
                    label: 'Temperature (°C)',
                    data: this.generateRandomData(20, 35, 24),
                    borderColor: '#00d4ff',
                    backgroundColor: 'rgba(0, 212, 255, 0.1)',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 6,
                    yAxisID: 'y1'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: '#ffffff',
                            font: { size: 12 }
                        }
                    }
                },
                scales: {
                    x: {
                        display: true,
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#a0a0a0', font: { size: 10 } }
                    },
                    y: {
                        display: true,
                        position: 'left',
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#a0a0a0', font: { size: 10 } },
                        title: {
                            display: true,
                            text: 'Power (kW)',
                            color: '#ffffff'
                        }
                    },
                    y1: {
                        display: true,
                        position: 'right',
                        grid: { drawOnChartArea: false },
                        ticks: { color: '#a0a0a0', font: { size: 10 } },
                        title: {
                            display: true,
                            text: 'Temperature (°C)',
                            color: '#ffffff'
                        }
                    }
                }
            }
        });
    }

    generateTimeLabels(hours) {
        const labels = [];
        const now = new Date();

        for (let i = hours - 1; i >= 0; i--) {
            const time = new Date(now.getTime() - (i * 60 * 60 * 1000));
            labels.push(time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        }

        return labels;
    }

    generateRandomData(min, max, points) {
        const data = [];
        let lastValue = (min + max) / 2;

        for (let i = 0; i < points; i++) {
            const change = (Math.random() - 0.5) * 0.3;
            lastValue += change;
            lastValue = Math.max(min, Math.min(max, lastValue));
            data.push(parseFloat(lastValue.toFixed(2)));
        }

        return data;
    }

    startRealTimeUpdates() {
        // Update every 5 seconds for device pages
        this.updateInterval = setInterval(() => {
            this.updateMetrics();
            this.updateLastSeenTime();

            // Only update charts if device is online
            const statusBadge = document.querySelector('.device-status-badge');
            if (statusBadge && statusBadge.classList.contains('online')) {
                this.updateCharts();
            }
        }, 5000);
    }

    updateCharts() {
        if (!this.deviceChart || !this.secondaryChart) return;

        const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        // Update main chart
        this.deviceChart.data.labels.shift();
        this.deviceChart.data.labels.push(currentTime);

        this.deviceChart.data.datasets[0].data.shift();
        this.deviceChart.data.datasets[0].data.push(this.generateRandomData(10, 20, 1)[0]);

        this.deviceChart.data.datasets[1].data.shift();
        this.deviceChart.data.datasets[1].data.push(this.generateRandomData(215, 225, 1)[0]);

        this.deviceChart.update('none');

        // Update secondary chart
        this.secondaryChart.data.labels.shift();
        this.secondaryChart.data.labels.push(currentTime);

        this.secondaryChart.data.datasets[0].data.shift();
        this.secondaryChart.data.datasets[0].data.push(this.generateRandomData(2, 5, 1)[0]);

        this.secondaryChart.data.datasets[1].data.shift();
        this.secondaryChart.data.datasets[1].data.push(this.generateRandomData(20, 35, 1)[0]);

        this.secondaryChart.update('none');
    }

    updateMetrics() {
        const statusBadge = document.querySelector('.device-status-badge');
        const isOffline = statusBadge && statusBadge.classList.contains('offline');

        if (isOffline) {
            // Set offline values
            document.getElementById('device-current').textContent = '--';
            document.getElementById('device-voltage').textContent = '--';
            document.getElementById('device-temp').textContent = '--';
            document.getElementById('device-power').textContent = '--';
        } else {
            // Generate random but realistic values based on device type
            const deviceType = this.getDeviceType();

            let current, voltage, temp, power;

            switch(deviceType) {
                case 'server':
                    current = (8 + Math.random() * 8).toFixed(1);
                    voltage = (218 + Math.random() * 4).toFixed(1);
                    temp = (25 + Math.random() * 10).toFixed(0);
                    power = (2 + Math.random() * 2).toFixed(2);
                    break;
                case 'desktop':
                    current = (12 + Math.random() * 8).toFixed(1);
                    voltage = (217 + Math.random() * 5).toFixed(1);
                    temp = (30 + Math.random() * 8).toFixed(0);
                    power = (2.5 + Math.random() * 2).toFixed(2);
                    break;
                case 'mobile':
                    current = (1 + Math.random() * 2).toFixed(1);
                    voltage = (3.7 + Math.random() * 0.5).toFixed(1);
                    temp = (20 + Math.random() * 15).toFixed(0);
                    power = (0.1 + Math.random() * 0.5).toFixed(2);
                    break;
                default:
                    current = (10 + Math.random() * 10).toFixed(1);
                    voltage = (218 + Math.random() * 4).toFixed(1);
                    temp = (25 + Math.random() * 10).toFixed(0);
                    power = (2 + Math.random() * 3).toFixed(2);
            }

            document.getElementById('device-current').textContent = `${current}A`;
            document.getElementById('device-voltage').textContent = `${voltage}V`;
            document.getElementById('device-temp').textContent = `${temp}°C`;
            document.getElementById('device-power').textContent = `${power}kW`;
        }
    }

    getDeviceType() {
        if (document.title.includes('001')) return 'server';
        if (document.title.includes('002')) return 'desktop';
        if (document.title.includes('003')) return 'mobile';
        return 'unknown';
    }

    updateLastSeenTime() {
        const lastUpdateElement = document.getElementById('last-update');
        if (lastUpdateElement) {
            const statusBadge = document.querySelector('.device-status-badge');
            const isOffline = statusBadge && statusBadge.classList.contains('offline');

            if (isOffline) {
                lastUpdateElement.textContent = '1 hour ago';
            } else {
                const now = new Date();
                const minutes = now.getMinutes();
                const seconds = now.getSeconds();

                if (minutes === 0) {
                    lastUpdateElement.textContent = 'Just now';
                } else {
                    lastUpdateElement.textContent = `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
                }
            }
        }
    }

    bindEvents() {
        // Time range buttons
        const timeRangeButtons = document.querySelectorAll('.time-range');
        timeRangeButtons.forEach(button => {
            button.addEventListener('click', () => {
                const range = button.getAttribute('data-range');

                // Update active button
                timeRangeButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                this.updateTimeRange(range);
            });
        });

        // Reconnection button for offline devices
        const reconnectBtn = document.querySelector('.connection-alert .btn');
        if (reconnectBtn) {
            reconnectBtn.addEventListener('click', () => {
                this.attemptReconnection();
            });
        }

        // Alert action buttons
        const alertButtons = document.querySelectorAll('.alert-actions .btn');
        alertButtons.forEach(button => {
            button.addEventListener('click', () => {
                if (button.textContent.includes('Edit')) {
                    this.editAlert();
                } else if (button.textContent.includes('Delete')) {
                    this.deleteAlert();
                }
            });
        });

        // Troubleshooting buttons
        const troubleshootButtons = document.querySelectorAll('.troubleshoot-card .btn');
        troubleshootButtons.forEach(button => {
            button.addEventListener('click', () => {
                this.handleTroubleshootingAction(button.textContent.trim());
            });
        });
    }

    updateTimeRange(range) {
        let hours = 24;

        switch(range) {
            case '1h':
                hours = 1;
                break;
            case '6h':
                hours = 6;
                break;
            case '24h':
                hours = 24;
                break;
            case '7d':
                hours = 168;
                break;
        }

        // Update charts with new time range
        this.deviceChart.data.labels = this.generateTimeLabels(hours);
        this.deviceChart.data.datasets[0].data = this.generateRandomData(10, 20, hours);
        this.deviceChart.data.datasets[1].data = this.generateRandomData(215, 225, hours);
        this.deviceChart.update();

        this.secondaryChart.data.labels = this.generateTimeLabels(hours);
        this.secondaryChart.data.datasets[0].data = this.generateRandomData(2, 5, hours);
        this.secondaryChart.data.datasets[1].data = this.generateRandomData(20, 35, hours);
        this.secondaryChart.update();
    }

    attemptReconnection() {
        const reconnectBtn = document.querySelector('.connection-alert .btn');
        const alertContent = document.querySelector('.connection-alert .alert-content');

        // Show loading state
        reconnectBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Connecting...';
        reconnectBtn.disabled = true;

        // Simulate reconnection attempt
        setTimeout(() => {
            if (Math.random() > 0.3) { // 70% success rate
                this.simulateReconnection();
            } else {
                this.showReconnectionFailed();
            }
        }, 3000);
    }

    simulateReconnection() {
        // Update status badge
        const statusBadge = document.querySelector('.device-status-badge');
        if (statusBadge) {
            statusBadge.className = 'device-status-badge online';
            statusBadge.innerHTML = '<i class="fas fa-circle"></i><span>Online</span>';
        }

        // Hide connection alert
        const connectionAlert = document.querySelector('.connection-alert');
        if (connectionAlert) {
            connectionAlert.style.opacity = '0';
            setTimeout(() => {
                connectionAlert.style.display = 'none';
            }, 300);
        }

        // Update metrics
        this.updateMetrics();

        // Show success message
        this.showNotification('Device reconnected successfully!', 'success');
    }

    showReconnectionFailed() {
        const reconnectBtn = document.querySelector('.connection-alert .btn');
        reconnectBtn.innerHTML = 'Attempt Reconnection';
        reconnectBtn.disabled = false;

        this.showNotification('Reconnection failed. Please check device status.', 'error');
    }

    editAlert() {
        this.showNotification('Alert editing feature coming soon!', 'info');
    }

    deleteAlert() {
        if (confirm('Are you sure you want to delete this alert?')) {
            this.showNotification('Alert deleted successfully!', 'success');
        }
    }

    handleTroubleshootingAction(action) {
        this.showNotification(`Executing: ${action}`, 'info');

        // Simulate troubleshooting actions
        setTimeout(() => {
            if (Math.random() > 0.5) {
                this.showNotification(`${action} completed successfully!`, 'success');
            } else {
                this.showNotification(`${action} encountered an issue. Please try again.`, 'warning');
            }
        }, 2000);
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-info-circle"></i>
            <span>${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;

        // Add to page
        document.body.appendChild(notification);

        // Add close functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (document.body.contains(notification)) {
                notification.remove();
            }
        }, 5000);
    }
}

// Initialize device monitor when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.deviceMonitor = new DeviceMonitor();
});

// Add notification styles
const notificationCSS = `
.notification {
    position: fixed;
    top: 20px;
    right: 20px;
    background: rgba(22, 33, 62, 0.95);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    padding: var(--spacing-lg);
    backdrop-filter: blur(10px);
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
    min-width: 300px;
    max-width: 400px;
    z-index: 1000;
    animation: slideInRight 0.3s ease-out;
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
}

.notification-success {
    border-left: 4px solid var(--success-green);
}

.notification-error {
    border-left: 4px solid var(--error-red);
}

.notification-warning {
    border-left: 4px solid var(--warning-yellow);
}

.notification-info {
    border-left: 4px solid var(--accent-blue);
}

.notification-success i {
    color: var(--success-green);
}

.notification-error i {
    color: var(--error-red);
}

.notification-warning i {
    color: var(--warning-yellow);
}

.notification-info i {
    color: var(--accent-blue);
}

.notification span {
    flex: 1;
    color: var(--text-primary);
    font-size: 0.9rem;
}

.notification-close {
    background: none;
    border: none;
    color: var(--text-muted);
    cursor: pointer;
    padding: var(--spacing-xs);
    border-radius: var(--radius-sm);
    transition: var(--transition-fast);
}

.notification-close:hover {
    background: rgba(255, 255, 255, 0.1);
    color: var(--text-primary);
}

@keyframes slideInRight {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}
`;

// Add styles to document
const style = document.createElement('style');
style.textContent = notificationCSS;
document.head.appendChild(style);