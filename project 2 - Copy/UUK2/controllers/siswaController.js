const db = require('../config/database');
const catatAudit = require('../utils/audit');

const pilihan = {
  status_tinggal:['bersama_orang_tua','wali_keluarga','kos','lainnya','tidak_ingin_menjawab'],
  kondisi_hunian:['layak','cukup','perlu_perbaikan','tidak_ingin_menjawab'],
  kondisi_keluarga:['tinggal_dengan_orang_tua','salah_satu_orang_tua','wali_keluarga','lainnya','tidak_ingin_menjawab']
};

exports.profil = (req,res) => res.json({success:true,data:req.session.user});

exports.pengajuanSaya = async (req,res) => {
  try {
    const [rows] = await db.execute(
      `SELECT id, alamat, status_tinggal, kondisi_hunian, kondisi_keluarga,
              kendala, foto, status, pesan_siswa, updated_at
       FROM pengajuan WHERE user_id = ? LIMIT 1`,
      [req.session.user.id]
    );
    await catatAudit(req.session.user.id,'lihat',rows[0]?.id || null);
    res.json({success:true,data:rows[0] || null});
  } catch(e) {
    console.error(e); res.status(500).json({success:false,message:'Gagal mengambil pengajuan.'});
  }
};

exports.simpanPengajuan = async (req,res) => {
  try {
    const b = req.body || {};
    const alamat = String(b.alamat || '').trim();
    const kendala = String(b.kendala || '').trim();
    
    if (!alamat) {
      return res.status(400).json({success:false,message:'Alamat wajib diisi.'});
    }

    for (const key of Object.keys(pilihan)) {
      if (!pilihan[key].includes(b[key])) {
        return res.status(400).json({success:false,message:`Pilihan ${key.replaceAll('_',' ')} tidak valid.`});
      }
    }

    const fotoPath = req.file ? `/uploads/${req.file.filename}` : null;
    const [existing] = await db.execute('SELECT id, foto FROM pengajuan WHERE user_id = ? LIMIT 1', [req.session.user.id]);
    const finalFoto = fotoPath || (existing.length ? existing[0].foto : null);

    const values = [alamat, b.status_tinggal, b.kondisi_hunian, b.kondisi_keluarga, kendala || null, finalFoto];

    if (existing.length) {
      await db.execute(
        `UPDATE pengajuan SET alamat=?, status_tinggal=?, kondisi_hunian=?,
         kondisi_keluarga=?, kendala=?, foto=? WHERE user_id=?`,
        [...values, req.session.user.id]
      );
      await catatAudit(req.session.user.id,'ubah',existing[0].id);
    } else {
      await db.execute(
        `INSERT INTO pengajuan (alamat, status_tinggal, kondisi_hunian, kondisi_keluarga, kendala, foto, user_id)
         VALUES (?,?,?,?,?,?,?)`,
        [...values, req.session.user.id]
      );
      const [newRow] = await db.execute('SELECT id FROM pengajuan WHERE user_id = ? LIMIT 1', [req.session.user.id]);
      await catatAudit(req.session.user.id,'ubah',newRow[0]?.id || null);
    }
    res.json({success:true,message:'Formulir berhasil disimpan.'});
  } catch(e) {
    console.error('Simpan pengajuan:',e);
    res.status(500).json({success:false,message:'Gagal menyimpan formulir.'});
  }
};