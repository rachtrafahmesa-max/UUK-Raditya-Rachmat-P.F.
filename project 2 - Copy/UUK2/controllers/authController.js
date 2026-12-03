const bcrypt = require('bcryptjs');
const db = require('../config/database');
const catatAudit = require('../utils/audit');

exports.register = async (req, res) => {
  try {
    const nama = String(req.body.nama || req.body.username || '').trim();
    const username = String(req.body.username || '').trim();
    const password = String(req.body.password || '');
    const kelas = req.body.kelas ? String(req.body.kelas).trim() : null;
    const role = req.body.role === 'petugas' ? 'petugas' : 'siswa';

    if (!username || !password) {
      if (req.headers.accept && req.headers.accept.includes('application/json')) {
        return res.status(400).json({ success: false, message: 'Username dan password wajib diisi.' });
      }
      return res.redirect('/register?error=empty');
    }

    const [existingUsers] = await db.execute(
      'SELECT id FROM users WHERE username = ? LIMIT 1',
      [username]
    );

    if (existingUsers.length > 0) {
      if (req.headers.accept && req.headers.accept.includes('application/json')) {
        return res.status(400).json({ success: false, message: 'Username sudah terdaftar! Silakan gunakan username lain.' });
      }
      return res.redirect('/register?error=exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.execute(
      'INSERT INTO users (nama, username, password, role, kelas) VALUES (?, ?, ?, ?, ?)',
      [nama, username, hashedPassword, role, role === 'petugas' ? null : kelas]
    );

    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.status(201).json({ success: true, message: 'Registrasi berhasil! Silakan login.' });
    }
    return res.redirect('/login?registered=1');
  } catch (error) {
    console.error('Register Error:', error);
    if (req.headers.accept && req.headers.accept.includes('application/json')) {
      return res.status(500).json({ success: false, message: 'Terjadi kesalahan pada server.' });
    }
    return res.redirect('/register?error=server');
  }
};

exports.login = async (req, res) => {
  try {
    const username = String(req.body.username || '').trim();
    const password = String(req.body.password || '');
    if (!username || !password) return res.redirect('/login?error=empty');

    const [rows] = await db.execute(
      'SELECT id, nama, username, password, role, kelas FROM users WHERE username = ? LIMIT 1',
      [username]
    );
    const user = rows[0];

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.redirect('/login?error=1');
    }

    req.session.regenerate(async (err) => {
      if (err) return res.status(500).send('Gagal membuat sesi.');
      req.session.user = {
        id: user.id,
        nama: user.nama || user.username,
        username: user.username,
        role: user.role,
        kelas: user.kelas || '-'
      };
      req.session.save(async (saveErr) => {
        if (saveErr) return res.status(500).send('Gagal menyimpan sesi.');
        try { await catatAudit(user.id, 'login'); } catch (e) { console.error(e); }
        res.redirect(user.role === 'petugas' ? '/petugas' : '/dashboard');
      });
    });
  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).send('Terjadi kesalahan pada server.');
  }
};

exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ success: false, message: 'Gagal logout.' });
    res.clearCookie('sikds.sid');
    res.json({ success: true, message: 'Berhasil logout.' });
  });
};