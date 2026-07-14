const WebSocket = require('ws');

// Connect to the local WebSocket server
const ws = new WebSocket('ws://localhost:8080');

// Base values for our simulation
let currentHR = 65;
let currentGSR = 5.0; // microSiemens

ws.on('open', () => {
    console.log('✅ Simulator connected to Pipeline. Pumping data...');
    
    // Simulate high-frequency sensor reads (every 100ms / 10Hz)
    setInterval(() => {
        // Add random "noise" and drift to simulate real biological data
        currentHR += (Math.random() - 0.5) * 2; // HR fluctuates slightly
        currentGSR += (Math.random() - 0.5) * 0.1; // GSR fluctuates slightly

        // Keep bounds somewhat realistic (HR: 50-120, GSR: 1-20)
        currentHR = Math.max(50, Math.min(120, currentHR));
        currentGSR = Math.max(1, Math.min(20, currentGSR));

        const payload = JSON.stringify({
            type: 'biometric',
            timestamp: Date.now(),
            hr: currentHR.toFixed(1),
            gsr: currentGSR.toFixed(3)
        });

        // Send to server
        ws.send(payload);
        
        // Print to console to show it's working
        process.stdout.write(`\r📤 Transmitting -> HR: ${currentHR.toFixed(1)} bpm | GSR: ${currentGSR.toFixed(3)} uS  `);
    }, 100);
});

ws.on('error', (err) => {
    console.error('\n❌ Connection Error! Make sure you run `npm start` in another terminal first.');
    process.exit(1);
});
