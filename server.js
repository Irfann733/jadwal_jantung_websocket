// server.js (Node.js Backend Terpisah)
const { WebSocketServer } = require('ws');

// Membuat server WebSocket di port 8080
const wss = new WebSocketServer({ port: 8080 });

console.log("Server WebSocket Node.js berjalan di ws://localhost:8080");

wss.on('connection', (ws) => {
    let currentUser = "Anonim";

    // Mendengarkan data yang masuk dari Flutter
    ws.on('message', (message) => {
        const data = message.toString();
        console.log(`Diterima dari Flutter: ${data}`);

        // Format Protokol Sederhana untuk deteksi login
        if (data.startsWith("LOGIN|")) {
            currentUser = data.split("|")[1];
            console.log(`User ${currentUser} telah tersambung.`);
            
            // Kirim balik respon selamat datang ke Flutter
            ws.send(`[Server Node.js]: Halo ${currentUser}! Koneksi real-time berhasil.`);
        } else {
            // Jika user klik tombol Ping di Flutter, balas dengan data modifikasi
            ws.send(`[Server Node.js]: Memantulkan kembali -> "${data}"`);
        }
    });

    ws.on('close', () => {
        console.log(`User ${currentUser} memutus koneksi.`);
    });
});