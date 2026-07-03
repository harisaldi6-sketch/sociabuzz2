const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

io.on('connection', (socket) => {
  console.log('Overlay terhubung:', socket.id);
});

function pick(obj, keys, fallback) {
  for (const k of keys) {
    if (obj[k] !== undefined && obj[k] !== null && obj[k] !== '') return obj[k];
  }
  return fallback;
}

// Endpoint ini yang didaftarkan sebagai Webhook URL di pengaturan Sociabuzz.
app.post('/webhook/sociabuzz', (req, res) => {
  console.log('=== Webhook Sociabuzz diterima ===');
  console.log(JSON.stringify(req.body, null, 2));

  const body = req.body || {};

  // Sociabuzz belum punya dokumentasi field publik yang pasti, jadi kita coba
  // beberapa kemungkinan nama field yang umum dipakai platform donasi Indonesia.
  // Cek tab "Logs" di layanan hosting untuk lihat payload asli kalau nama
  // donatur/nominal belum terbaca dengan benar, lalu sesuaikan daftar di bawah.
  const name = pick(body, ['supporter_name', 'donator_name', 'from_name', 'name', 'sender_name'], 'Seseorang');
  const amountRaw = pick(body, ['amount', 'amount_paid', 'nominal', 'total_amount', 'support_amount'], 0);
  const amount = parseInt(String(amountRaw).replace(/[^0-9]/g, ''), 10) || 0;
  const message = pick(body, ['message', 'support_message', 'note', 'comment'], '');

  io.emit('donation', { name, amount, message });

  res.status(200).json({ received: true });
});

// Endpoint untuk tes manual dari browser, tanpa perlu donasi asli.
// Contoh: /test-alert?name=Budi&amount=15000&message=Halo
app.get('/test-alert', (req, res) => {
  const name = req.query.name || 'Tester';
  const amount = parseInt(req.query.amount, 10) || 25000;
  const message = req.query.message || 'Ini alert percobaan';

  io.emit('donation', { name, amount, message });
  res.send('Alert terkirim ke overlay. Cek Browser Source di OBS.');
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log('Server jalan di port ' + PORT);
});
