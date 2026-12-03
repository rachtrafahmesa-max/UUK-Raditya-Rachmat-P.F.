const db = require('../config/database');
const ExcelJS = require('exceljs');
const catatAudit = require('../utils/audit');

exports.profil = (req,res) => res.json({success:true,data:req.session.user});

exports.daftarPengajuan = async (req,res) => {
  try {
    const [rows] = await db.execute(
      `SELECT p.id, p.user_id, u.nama, u.kelas, p.alamat, p.status_tinggal,
       p.kondisi_hunian, p.kondisi_keluarga, p.kendala, p.foto, p.status, p.pesan_siswa,
       p.catatan_internal, p.updated_at
       FROM pengajuan p JOIN users u ON u.id=p.user_id
       ORDER BY p.updated_at DESC`
    );
    await catatAudit(req.session.user.id,'lihat');
    res.json({success:true,data:rows});
  } catch(e) {
    console.error(e); res.status(500).json({success:false,message:'Gagal mengambil data pengajuan.'});
  }
};

exports.ubahTindakLanjut = async (req,res) => {
  try {
    const id = Number(req.params.id);
    const {status,pesan_siswa,catatan_internal} = req.body || {};
    const statuses = ['belum_ditinjau','perlu_komunikasi','dirujuk_bk','dalam_pendampingan','selesai'];
    if (!Number.isInteger(id) || id < 1 || !statuses.includes(status)) {
      return res.status(400).json({success:false,message:'ID atau status tidak valid.'});
    }
    const [result] = await db.execute(
      `UPDATE pengajuan SET status=?,pesan_siswa=?,catatan_internal=? WHERE id=?`,
      [status,String(pesan_siswa || '').trim() || null,String(catatan_internal || '').trim() || null,id]
    );
    if (!result.affectedRows) return res.status(404).json({success:false,message:'Pengajuan tidak ditemukan.'});
    await catatAudit(req.session.user.id,'ubah',id);
    res.json({success:true,message:'Tindak lanjut berhasil disimpan.'});
  } catch(e) {
    console.error(e); res.status(500).json({success:false,message:'Gagal menyimpan tindak lanjut.'});
  }
};

exports.ringkasan = async (req,res) => {
  try {
    const [rows] = await db.execute(
      `SELECT status, COUNT(*) AS jumlah FROM pengajuan GROUP BY status`
    );
    const ringkasan = {total:0,belum_ditinjau:0,perlu_komunikasi:0,dirujuk_bk:0,dalam_pendampingan:0,selesai:0};
    rows.forEach(r => { ringkasan[r.status]=Number(r.jumlah); ringkasan.total += Number(r.jumlah); });
    res.json({success:true,data:ringkasan});
  } catch(e) {
    console.error(e); res.status(500).json({success:false,message:'Gagal mengambil ringkasan.'});
  }
};

exports.eksporExcel = async (req,res) => {
  try {
    const [rows] = await db.execute(
      `SELECT status, COUNT(*) AS jumlah FROM pengajuan GROUP BY status`
    );
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Ringkasan Pengajuan');
    sheet.columns = [{header:'Status',key:'status',width:28},{header:'Jumlah',key:'jumlah',width:14}];
    const labels = {
      belum_ditinjau:'Belum Ditinjau',perlu_komunikasi:'Perlu Komunikasi',
      dirujuk_bk:'Dirujuk BK',dalam_pendampingan:'Dalam Pendampingan',selesai:'Selesai'
    };
    const counts = Object.fromEntries(rows.map(r=>[r.status,Number(r.jumlah)]));
    Object.entries(labels).forEach(([key,label])=>sheet.addRow({status:label,jumlah:counts[key] || 0}));
    sheet.addRow({status:'TOTAL',jumlah:rows.reduce((a,r)=>a+Number(r.jumlah),0)});
    sheet.getRow(1).font = {bold:true};
    await catatAudit(req.session.user.id,'ekspor');
    res.setHeader('Content-Type','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition','attachment; filename="laporan-pengajuan-sikds.xlsx"');
    await workbook.xlsx.write(res);
    res.end();
  } catch(e) {
    console.error(e); res.status(500).json({success:false,message:'Gagal mengekspor laporan.'});
  }
};

exports.auditLog = async (req,res) => {
  try {
    const [rows] = await db.execute(
      `SELECT a.id,u.nama,u.username,a.aksi,a.pengajuan_id,a.waktu
       FROM audit_log a JOIN users u ON u.id=a.user_id
       ORDER BY a.waktu DESC LIMIT 200`
    );
    res.json({success:true,data:rows});
  } catch(e) {
    console.error(e); res.status(500).json({success:false,message:'Gagal mengambil audit log.'});
  }
};