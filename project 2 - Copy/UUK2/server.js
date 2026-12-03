require('dotenv').config();
const express = require('express');
const path = require('path');
const session = require('express-session');
const multer = require('multer');
const fs = require('fs');
const db = require('./config/database');
const authRoutes = require('./routes/authRoutes');
const siswaRoutes = require('./routes/siswaRoutes');
const petugasRoutes = require('./routes/petugasRoutes');
const { khususSiswa, khususPetugas } = require('./middleware/auth');
const { pageShell } = require('./utils/page');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json({ limit: '1mb' }));
app.use(session({
  name: 'sikds.sid',
  secret: process.env.SESSION_SECRET || 'ubah-secret-ini-sebelum-deploy',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', secure: false, maxAge: 1000 * 60 * 60 }
}));

app.use(authRoutes);

app.get('/', (req, res) => {
  if (!req.session.user) return res.redirect('/login');
  return res.redirect(req.session.user.role === 'petugas' ? '/petugas' : '/dashboard');
});

app.get('/login', (req, res) => {
  if (req.session.user) return res.redirect(req.session.user.role === 'petugas' ? '/petugas' : '/dashboard');
  res.send(pageShell({ title: 'Login | SMKN 8 Malang', script: '/login.js', withStyle: false }));
});

app.get('/register', (req, res) => {
  if (req.session.user) return res.redirect(req.session.user.role === 'petugas' ? '/petugas' : '/dashboard');
  res.send(pageShell({ title: 'Registrasi | SMKN 8 Malang', script: '/register.js', withStyle: false }));
});

app.get('/dashboard', khususSiswa, (req, res) => res.send(pageShell({ title: 'Dashboard Siswa | SMKN 8 Malang', script: '/dashboard.js' })));
app.get('/petugas', khususPetugas, (req, res) => res.send(pageShell({ title: 'Dashboard Petugas | SMKN 8 Malang', script: '/petugas.js' })));

app.use('/api/siswa', siswaRoutes);
app.use('/api/petugas', petugasRoutes);

app.use(express.static(path.join(__dirname, 'public')));
app.use((req, res) => res.status(404).send('Halaman tidak ditemukan.'));

async function start() {
  try {
    await db.query('SELECT 1');
    app.listen(PORT, () => console.log(`SIKDS berjalan di http://localhost:${PORT}`));
  } catch (e) {
    console.error('Database belum dapat dihubungi:', e.message);
    process.exit(1);
  }
}

start();