# SIKDS — SMKN 8 Malang

Aplikasi Pendataan Kondisi dan Dukungan Siswa untuk asesmen XI RPL.

## Teknologi
- Node.js + Express JS
- MySQL + mysql2/promise
- bcryptjs
- express-session
- ExcelJS
- UI dirender menggunakan JavaScript DOM (`login.js`, `dashboard.js`, `petugas.js`). Tidak ada file halaman `.html`; shell dokumen HTML dibuat dan dikirim dari JavaScript server melalui `utils/page.js`.

## Instalasi
1. Gunakan Node.js 18+ dan MySQL/Laragon.
2. Jalankan MySQL.
3. Impor `database/skema.sql`.
4. Salin `.env.example` menjadi `.env` dan sesuaikan koneksi database.
5. Jalankan `npm install`.
6. Jalankan `npm run seed` dan `npm run seed:petugas`.
7. Jalankan `npm start`.
8. Buka `http://localhost:3000`.

## Akun dummy
| Role | Username | Password |
|---|---|---|
| Siswa | siswa01 | siswa123 |
| Siswa | siswa02 | siswa123 |
| Petugas | petugas01 | petugas123 |

## Fitur
- Login/logout dengan bcrypt dan session.
- Role siswa dan petugas dengan middleware route.
- Siswa mengisi dan mengubah formulir kondisi.
- Validasi server dan pilihan Tidak Ingin Menjawab.
- Siswa hanya menerima data miliknya; `catatan_internal` tidak pernah dikirim API siswa.
- Petugas melihat daftar/detail dan mengubah status, pesan siswa, serta catatan internal.
- Dashboard jumlah pengajuan per status dan ekspor Excel.
- Audit log login, lihat, ubah, dan ekspor.
- Pencarian dan filter pengajuan.
- Tidak ada file halaman `.html`; halaman login, siswa, dan petugas dibuat melalui JavaScript DOM dan shell halaman dari `utils/page.js`.

## Struktur
- `config/` koneksi database
- `controllers/` logika aplikasi
- `routes/` endpoint
- `middleware/` pemeriksaan role
- `utils/` audit log
- `public/` aset dan JS UI
- `utils/page.js` pembuat shell halaman dari JavaScript; route halaman tetap dilindungi middleware
- `database/skema.sql` struktur tiga tabel sesuai soal

## Pengujian asesmen
Uji login salah, formulir kosong, akses `/petugas` sebagai siswa, perubahan ID URL, dan pastikan `catatan_internal` tidak tampil di sisi siswa.

Gunakan data dummy selama pengembangan dan presentasi.
