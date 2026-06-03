const express = require('express');
const app = express();

// Render'ın otomatik atayacağı portu veya lokaldeki 3000 portunu kullanır
const PORT = process.env.PORT || 3000;

// RAM üzerinde tutulan global oyun istatistiği (Bulut bilişim sunumu için harika bir detay)
let globalStats = {
    totalPings: 0
};

// 1. ANA SAYFA: Hocanın tarayıcıda göreceği görsel arayüz
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="tr">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Bulut Bilişim - Ping Pong Projesi</title>
            <style>
                body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; text-align: center; background: #1a1a1a; color: #ffffff; padding-top: 50px; }
                .card { background: #2a2a2a; max-width: 500px; margin: 0 auto; padding: 30px; border-radius: 15px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); }
                h1 { color: #00b4d8; }
                .btn { padding: 15px 40px; font-size: 20px; font-weight: bold; cursor: pointer; background: #00b4d8; border: none; color: white; border-radius: 8px; transition: 0.2s; }
                .btn:hover { background: #0077b6; transform: scale(1.05); }
                .stats { margin-top: 30px; font-size: 22px; color: #90e0ef; padding: 15px; background: #333; border-radius: 8px; }
                #reply { font-size: 26px; font-weight: bold; color: #00f5d4; margin-top: 20px; min-height: 35px; }
            </style>
        </head>
        <body>
            <div class="card">
                <h1>Bulut Tabanlı Ping Pong</h1>
                <p>Butona bastığında tarayıcı, Render üzerindeki backend'e bir PING gönderecek.</p>
                
                <button class="btn" onclick="sendPing()">PING AT!</button>
                
                <div id="reply">...</div>
                
                <div class="stats">
                    Buluttaki Toplam Skor (PONG): <span id="global-count">0</span>
                </div>
            </div>

            <script>
                function sendPing() {
                    document.getElementById('reply').innerText = "Top havada... ";
                    
                    // Backend API'sine istek atıyoruz
                    fetch('/api/ping')
                        .then(res => res.json())
                        .then(data => {
                            // Backend'den gelen cevabı ekrana yazdırıyoruz
                            document.getElementById('reply').innerText = data.reply;
                            document.getElementById('global-count').innerText = data.totalPings;
                        })
                        .catch(err => {
                            document.getElementById('reply').innerText = "Hata oluştu! ❌";
                        });
                }
            </script>
        </body>
        </html>
    `);
});

// 2. BACKEND API ENDPOINT: Oyunun mantığının döndüğü yer
app.get('/api/ping', (req, res) => {
    globalStats.totalPings++; // Her istek geldiğinde buluttaki sayacı 1 arttır
    
    res.json({
        reply: "PONG! (Backend vurdu)",
        totalPings: globalStats.totalPings
    });
});

app.listen(PORT, () => {
    console.log(`Oyun sunucusu http://localhost:${PORT} adresinde hazır!`);
});