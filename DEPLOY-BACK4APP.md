# Deploy ke Back4app Containers (tanpa kartu pembayaran)

Ini alternatif kalau kamu tidak punya kartu pembayaran untuk Render.
Back4app Containers punya paket gratis yang tidak minta kartu sama sekali.

## 1. Pastikan file sudah ada di GitHub

Kalau repo GitHub kamu (`sociabuzz`) sudah berisi semua file ini, lanjut
ke langkah 2:

- `server.js`
- `package.json`
- `Dockerfile`
- `README.md`
- folder `public/alert.html`

## 2. Daftar Back4app

1. Buka [back4app.com](https://www.back4app.com)
2. Klik **Sign Up**, bisa langsung pakai akun **GitHub** biar lebih cepat
   (tidak perlu isi kartu apapun)

## 3. Buat Container baru

1. Di dashboard, cari menu **Containers** (atau **Container as a Service**)
2. Klik **New App** / **Create new app**
3. Pilih **Deploy from GitHub**
4. Izinkan Back4app mengakses repository GitHub kamu (`sociabuzz`)
5. Pilih repo `sociabuzz`, pilih branch `main`
6. Back4app akan otomatis mendeteksi `Dockerfile` yang sudah ada di
   repo, biarkan pengaturan default
7. Klik **Deploy** / **Create app**

## 4. Tunggu proses build

Proses ini biasanya makan waktu beberapa menit. Setelah selesai, Back4app
akan kasih URL publik seperti:

`https://sociabuzz-xxxx.back4app.io`

Simpan URL ini.

## 5. Sambungkan ke Sociabuzz

1. Login ke akun Sociabuzz kamu
2. Masuk ke **Tribe → Settings → Integrations → Webhook**
3. Masukkan URL:
   `https://sociabuzz-xxxx.back4app.io/webhook/sociabuzz`
4. Aktifkan webhook-nya, simpan

## 6. Pasang di OBS

1. Tambah **Browser Source** baru
2. URL:
   `https://sociabuzz-xxxx.back4app.io/alert.html?demo=false`
3. Width 700, height 400 (sesuaikan lagi kalau perlu)

## 7. Tes tanpa donasi asli

Buka di browser:

`https://sociabuzz-xxxx.back4app.io/test-alert?name=Budi&amount=15000&message=Halo%20kak`

Kalau alert-nya muncul di OBS, semua sudah berhasil terhubung.

## Catatan

Container gratis Back4app kadang butuh waktu untuk "bangun" lagi kalau
lama tidak diakses, mirip seperti Render. Kalau alert pertama setelah
lama idle agak telat muncul, itu wajar.
