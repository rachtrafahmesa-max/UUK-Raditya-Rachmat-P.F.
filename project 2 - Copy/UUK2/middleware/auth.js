function khususSiswa(req, res, next) {
  if (req.session && req.session.user && req.session.user.role === 'siswa') {
    return next();
  }
  if (req.xhr || req.headers.accept?.includes('json')) {
    return res.status(401).json({ success: false, message: 'Sesi berakhir atau tidak diizinkan.' });
  }
  return res.redirect('/login');
}

function khususPetugas(req, res, next) {
  if (req.session && req.session.user && req.session.user.role === 'petugas') {
    return next();
  }
  if (req.xhr || req.headers.accept?.includes('json')) {
    return res.status(401).json({ success: false, message: 'Sesi berakhir atau tidak diizinkan.' });
  }
  return res.redirect('/login');
}

module.exports = { khususSisna: khususSiswa, khususSiswa, khususPetugas };