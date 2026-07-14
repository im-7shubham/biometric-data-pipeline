# Biometric Data Pipeline 🫀📊

A full-stack Node.js application designed to ingest, process, and visualize high-frequency biometric sensor data (like Heart Rate and Galvanic Skin Response) in real-time. 

**Creator:** Shubham Sunil Kumar

## 🎯 The Vision
To translate "dreams to reality," your smart glasses will eventually need to read the physiological state of the user. This repository provides the robust backend infrastructure needed to handle time-series biometric data. It features a WebSocket server capable of receiving thousands of data points per second from hardware (like an ESP32), and a frontend dashboard that visualizes this data continuously, similar to a medical monitor.

*(Note: While the previous repo handled head-tracking directly to the browser, this repo introduces a **Node.js middleware layer**. This is crucial for saving data to a database, running heavy sleep-analysis algorithms, or triggering events—like the "lucid haptic trigger"—based on biological patterns).*

## 🚀 Setup & Installation
1. Ensure you have [Node.js](https://nodejs.org/) installed.
2. Clone or extract this repository.
3. Open your terminal in the project folder and install the dependencies:
   ```bash
   npm install
   ```

## 🏃‍♂️ Running the Pipeline

### Step 1: Start the Server
Start the Node.js server to host the dashboard and open the WebSocket listener.
```bash
npm start
```
* The dashboard will be live at `http://localhost:3000`
* The WebSocket server will be listening on `ws://localhost:8080`

### Step 2: Start the Data Simulator
Don't have biometric hardware wired up yet? No problem! Open a **second terminal window** in the same folder and run the simulator. This script acts exactly like an ESP32, pumping realistic-looking Heart Rate and GSR data into the server.
```bash
npm run simulate
```

## 🔌 Connecting Real Hardware (ESP32)
To connect the ESP32 from your previous repository to this backend:
1. Ensure your ESP32 and this Node server are on the same Wi-Fi network.
2. Update your ESP32 C++ code to act as a **WebSocket Client** (connecting to `ws://YOUR_COMPUTER_IP:8080`) instead of a WebSocket Server.
3. Stream JSON payloads matching this format: `{"type": "biometric", "hr": 75, "gsr": 5.2}`.

## 📄 License
MIT License
