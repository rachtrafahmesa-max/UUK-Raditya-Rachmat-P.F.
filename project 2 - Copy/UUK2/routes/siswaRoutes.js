const express = require('express');
const router = express.Router();
const siswaController = require('../controllers/siswaController');
const upload = require('../middleware/upload');
const { khususSiswa } = require('../middleware/auth');

router.put('/pengajuan', khususSiswa, upload.single('foto'), siswaController.simpanPengajuan);
router.get('/pengajuan', khususSiswa, siswaController.pengajuanSaya);
router.get('/profil', khususSiswa, siswaController.profil);

module.exports = router;