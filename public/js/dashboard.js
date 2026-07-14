// Configuration for real-time charting
const MAX_DATA_POINTS = 50;

// Initialize Chart.js instances
const hrCtx = document.getElementById('hrChart').getContext('2d');
const gsrCtx = document.getElementById('gsrChart').getContext('2d');

const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: false, // Turn off animation for smooth real-time performance
    scales: {
        x: { display: false }, // Hide X axis labels for cleaner look
        y: { grid: { color: '#334155' } }
    },
    plugins: { legend: { display: false } },
    elements: {
        point: { radius: 0 }, // Hide points, just show line
        line: { tension: 0.4, borderWidth: 2 } // Smooth curves
    }
};

const hrChart = new Chart(hrCtx, {
    type: 'line',
    data: { labels: [], datasets: [{ data: [], borderColor: '#ff0055', backgroundColor: 'rgba(255, 0, 85, 0.1)', fill: true }] },
    options: { ...commonOptions, scales: { ...commonOptions.scales, y: { ...commonOptions.scales.y, min: 40, max: 140 } } }
});

const gsrChart = new Chart(gsrCtx, {
    type: 'line',
    data: { labels: [], datasets: [{ data: [], borderColor: '#00ffcc', backgroundColor: 'rgba(0, 255, 204, 0.1)', fill: true }] },
    options: { ...commonOptions, scales: { ...commonOptions.scales, y: { ...commonOptions.scales.y, min: 0, max: 25 } } }
});

// WebSocket Connection
const ws = new WebSocket(`ws://${window.location.hostname}:8080`);

ws.onopen = () => {
    document.getElementById('connection-dot').className = 'dot online';
    document.getElementById('connection-text').innerText = 'Receiving Data';
    document.getElementById('connection-text').style.color = '#22c55e';
};

ws.onclose = () => {
    document.getElementById('connection-dot').className = 'dot offline';
    document.getElementById('connection-text').innerText = 'Disconnected';
    document.getElementById('connection-text').style.color = '#ef4444';
};

// Handle incoming sensor data
ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    
    if (data.type === 'biometric') {
        const timeLabel = new Date(data.timestamp).toLocaleTimeString();
        
        // Update text UI
        document.getElementById('hr-value').innerText = data.hr;
        document.getElementById('gsr-value').innerText = data.gsr;

        // Update HR Chart
        hrChart.data.labels.push(timeLabel);
        hrChart.data.datasets[0].data.push(data.hr);
        if (hrChart.data.labels.length > MAX_DATA_POINTS) {
            hrChart.data.labels.shift();
            hrChart.data.datasets[0].data.shift();
        }
        hrChart.update();

        // Update GSR Chart
        gsrChart.data.labels.push(timeLabel);
        gsrChart.data.datasets[0].data.push(data.gsr);
        if (gsrChart.data.labels.length > MAX_DATA_POINTS) {
            gsrChart.data.labels.shift();
            gsrChart.data.datasets[0].data.shift();
        }
        gsrChart.update();
    }
};
