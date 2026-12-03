const db = require('../config/database');
async function catatAudit(userId, aksi, pengajuanId = null) {
  await db.execute(
    'INSERT INTO audit_log (user_id, aksi, pengajuan_id) VALUES (?, ?, ?)',
    [userId, aksi, pengajuanId]
  );
}
module.exports = catatAudit;
