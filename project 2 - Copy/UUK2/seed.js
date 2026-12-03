require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('./config/database');

async function seed() {
  try {
    const akun = [
      ['Raditya', 'Raditya', 'raditya123', 'siswa', 'XI RPL A'],
      ['Bagus', 'Bagus', 'bagus123', 'siswa', 'XI RPL A'],
      ['Akbar', 'Akbar', 'akbar123', 'siswa', 'XI RPL A'],
      ['Nafsaka', 'Nafsaka', 'nafsaka123', 'siswa', 'XI RPL B'],
      ['Danendra', 'Danendra', 'danendra123', 'siswa', 'XI RPL B']
    ];
    for (const [nama, username, password, role, kelas] of akun) {
      const hash = await bcrypt.hash(password, 10);
      await db.execute(
        `INSERT INTO users (nama, username, password, role, kelas)
         VALUES (?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE nama=VALUES(nama), password=VALUES(password), role=VALUES(role), kelas=VALUES(kelas)`,
        [nama, username, hash, role, kelas]
      );
    }
    console.log('Lima akun siswa (Raditya, Bagus, Akbar, Nafsaka, Danendra) berhasil disiapkan.');
  } catch (e) {
    console.error(e);
    process.exitCode = 1;
  } finally {
    await db.end();
  }
}
seed();