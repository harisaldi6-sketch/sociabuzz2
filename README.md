# Socialbuzz Alert Server

Server kecil yang menerima webhook dari Sociabuzz setiap ada donasi masuk,
lalu langsung mengirim datanya ke overlay `alert.html` di OBS lewat
koneksi real-time (Socket.io). Jadi alert muncul otomatis, tanpa perlu
klik apa-apa.

## 1. Deploy server (gratis, pakai Render.com)

1. Buat akun GitHub kalau belum punya (github.com), lalu buat repository
   baru dan upload semua isi folder ini (`server.js`, `package.json`,
   folder `public`).
2. Buat akun di [render.com](https://render.com) (bisa login pakai GitHub).
3. Klik **New +** → **Web Service**, lalu hubungkan ke repository yang
   tadi dibuat.
4. Isi pengaturan:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free
5. Klik **Deploy**. Setelah selesai, Render akan kasih URL seperti:
   `https://socialbuzz-alert-namamu.onrender.com`

Simpan URL ini, dipakai di dua langkah berikutnya.

> Catatan: paket gratis Render akan "tidur" kalau tidak ada yang
> mengakses selama beberapa menit, jadi alert pertama setelah idle lama
> bisa telat beberapa detik saat server bangun lagi. Kalau ini mengganggu
> pas live, kamu bisa upgrade ke paket berbayar Render, atau pindah ke
> layanan lain seperti Railway atau Fly.io dengan cara deploy yang mirip.

## 2. Sambungkan ke Sociabuzz

1. Login ke akun Sociabuzz kamu.
2. Masuk ke **Tribe → Settings → Integrations → Webhook**.
3. Masukkan URL:
   `https://socialbuzz-alert-namamu.onrender.com/webhook/sociabuzz`
4. Aktifkan webhook-nya, lalu simpan.

## 3. Pasang di OBS

1. Tambah **Browser Source** baru di scene kamu.
2. Isi URL:
   `https://socialbuzz-alert-namamu.onrender.com/alert.html?demo=false`
   (parameter `?demo=false` menyembunyikan tombol "Tes alert" supaya
   tidak kelihatan pas live)
3. Atur width 700, height 400 (atau sesuaikan posisi/ukuran sesuai
   layout overlay kamu).

## 4. Cara tes tanpa donasi asli

Buka URL ini di browser (boleh di HP juga), ganti nama/nominal/pesan
sesuka kamu:

```
https://socialbuzz-alert-namamu.onrender.com/test-alert?name=Budi&amount=15000&message=Halo%20kak
```

Kalau alert muncul di OBS, berarti server dan koneksinya sudah benar.

## 5. Kalau nama/nominal donatur tidak muncul dengan benar

Sociabuzz belum punya dokumentasi publik yang pasti soal format data
webhook-nya, jadi `server.js` sudah dibuat untuk mencoba beberapa
kemungkinan nama field otomatis. Kalau setelah ada donasi asli ternyata
nama atau nominalnya masih salah/kosong:

1. Buka dashboard Render → service kamu → tab **Logs**.
2. Cari baris `=== Webhook Sociabuzz diterima ===`, di bawahnya akan
   muncul data asli yang dikirim Sociabuzz.
3. Salin data itu dan kasih ke aku, nanti aku sesuaikan bagian `pick(...)`
   di `server.js` supaya nama field-nya cocok persis.
