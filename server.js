const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const path = require('path');

const app = express();
const PORT = 3000;
const WS_PORT = 8080;

// Serve the frontend files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Create standard HTTP server for Express
const server = http.createServer(app);

// Create WebSocket server for high-frequency data ingestion
const wss = new WebSocket.Server({ port: WS_PORT }, () => {
    console.log(`🔌 WebSocket server listening on ws://localhost:${WS_PORT}`);
});

// Handle WebSocket connections
wss.on('connection', (ws) => {
    console.log('🟢 New client connected.');

    ws.on('message', (message) => {
        try {
            // Parse incoming data
            const data = JSON.parse(message);
            
            // Broadcast the data to all OTHER connected clients (like the frontend dashboard)
            wss.clients.forEach((client) => {
                if (client !== ws && client.readyState === WebSocket.OPEN) {
                    client.send(JSON.stringify(data));
                }
            });
        } catch (error) {
            console.error('Error parsing message:', error);
        }
    });

    ws.on('close', () => {
        console.log('🔴 Client disconnected.');
    });
});

// Start the Express server
server.listen(PORT, () => {
    console.log(`🌐 Dashboard UI available at http://localhost:${PORT}`);
});
