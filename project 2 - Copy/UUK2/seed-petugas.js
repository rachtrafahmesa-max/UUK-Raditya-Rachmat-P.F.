require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('./config/database');

async function seed() {
  try {
    const hash = await bcrypt.hash('senior123', 10);
    await db.execute(
      `INSERT INTO users (nama, username, password, role, kelas)
       VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE nama=VALUES(nama), password=VALUES(password), role=VALUES(role), kelas=VALUES(kelas)`,
      ['Senior', 'senior', hash, 'petugas', null]
    );
    console.log('Akun petugas (senior) berhasil disiapkan.');
  } catch (e) {
    console.error(e);
    process.exitCode = 1;
  } finally {
    await db.end();
  }
}
seed();