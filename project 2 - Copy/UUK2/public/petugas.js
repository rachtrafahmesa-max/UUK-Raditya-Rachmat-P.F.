const app = document.getElementById('app');
app.innerHTML = `
<aside class="sidebar bg-slate-950 text-white p-6">
  <div class="mb-8">
    <img src="/4-1-removebg-preview.png" alt="Logo SMKN 8 Malang" class="w-20 h-20 object-contain mb-3">
    <h1 class="text-xl font-bold text-blue-400">SMKN 8 Malang</h1>
    <p class="text-xs text-slate-400 mt-2">Sistem Informasi Dukungan Siswa</p>
  </div>
  <nav id="sidebarNav" class="space-y-2">
    <button type="button" data-page="dashboard" onclick="pindahHalaman('dashboard')" class="nav-btn w-full text-left block p-3 rounded-xl bg-blue-600 text-white font-medium transition">▦ Dashboard</button>
    <button type="button" data-page="pengajuan" onclick="pindahHalaman('pengajuan')" class="nav-btn w-full text-left block p-3 rounded-xl text-slate-300 hover:bg-slate-800 transition">📋 Data Pengajuan</button>
    <button type="button" data-page="audit" onclick="pindahHalaman('audit')" class="nav-btn w-full text-left block p-3 rounded-xl text-slate-300 hover:bg-slate-800 transition">🕘 Audit Log</button>
    <button type="button" data-page="informasi" onclick="pindahHalaman('informasi')" class="nav-btn w-full text-left block p-3 rounded-xl text-slate-300 hover:bg-slate-800 transition">ℹ️ Informasi</button>
  </nav>
  <div class="sidebar-logout border-t border-slate-800">
    <p id="namaPetugas" class="font-semibold text-sm">Petugas</p>
    <p class="text-xs text-slate-400 mb-4">Panel Petugas</p>
    <button onclick="logout()" class="w-full bg-red-600 hover:bg-red-700 p-3 rounded-xl text-sm">↪ Logout</button>
  </div>
</aside>

<main class="main-content p-5 md:p-8 flex flex-col min-h-screen">
  <header class="flex flex-wrap justify-between items-center gap-4 mb-8">
    <div>
      <h2 id="judulHalaman" class="text-2xl font-bold">Dashboard Petugas</h2>
      <p id="subjudulHalaman" class="text-sm text-slate-500 mt-1">Ringkasan jumlah pengajuan siswa berdasarkan status.</p>
    </div>
    <div class="text-right">
      <p id="headerNamaPetugas" class="font-semibold text-sm">Petugas</p>
      <p class="text-xs text-slate-500">Administrator</p>
    </div>
  </header>

  <!-- HALAMAN 1: DASHBOARD -->
  <div id="page-dashboard" class="page-view">
    <section id="dashboard">
      <div class="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h3 class="text-lg font-bold">Ringkasan Pengajuan</h3>
          <p class="text-sm text-slate-500">Jumlah pengajuan berdasarkan status, tanpa menampilkan identitas siswa.</p>
        </div>
        <a href="/api/petugas/ekspor" class="inline-block bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl font-semibold">↓ Ekspor Ringkasan Excel</a>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">
        <div class="bg-white p-6 rounded-2xl shadow-sm"><p class="text-sm text-slate-500">Total Pengajuan</p><h3 id="total" class="text-3xl font-bold text-blue-600 mt-3">0</h3></div>
        <div class="bg-white p-6 rounded-2xl shadow-sm"><p class="text-sm text-slate-500">Belum Ditinjau</p><h3 id="belum" class="text-3xl font-bold text-amber-500 mt-3">0</h3></div>
        <div class="bg-white p-6 rounded-2xl shadow-sm"><p class="text-sm text-slate-500">Perlu Komunikasi</p><h3 id="komunikasi" class="text-3xl font-bold text-orange-500 mt-3">0</h3></div>
        <div class="bg-white p-6 rounded-2xl shadow-sm"><p class="text-sm text-slate-500">Dirujuk BK</p><h3 id="bk" class="text-3xl font-bold text-purple-600 mt-3">0</h3></div>
        <div class="bg-white p-6 rounded-2xl shadow-sm"><p class="text-sm text-slate-500">Dalam Pendampingan</p><h3 id="pendampingan" class="text-3xl font-bold text-indigo-600 mt-3">0</h3></div>
        <div class="bg-white p-6 rounded-2xl shadow-sm"><p class="text-sm text-slate-500">Selesai</p><h3 id="selesai" class="text-3xl font-bold text-green-600 mt-3">0</h3></div>
      </div>

      <section class="bg-white rounded-2xl shadow-sm p-6">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h3 class="text-lg font-bold">Grafik Status Pengajuan</h3>
            <p class="text-sm text-slate-500">Visualisasi jumlah pengajuan tanpa menampilkan identitas siswa.</p>
          </div>
          <button id="btnCetakRingkasan" class="border border-slate-200 hover:bg-slate-50 px-4 py-2 rounded-xl text-sm font-semibold">Cetak Ringkasan</button>
        </div>
        <div id="grafikStatus" class="space-y-3"></div>
      </section>
    </section>
  </div>

  <!-- HALAMAN 2: DATA PENGAJUAN SISWA (DENGAN PAGINATION) -->
  <div id="page-pengajuan" class="page-view hidden">
    <section id="pengajuan" class="bg-white rounded-2xl shadow-sm p-5 md:p-6">
      <div class="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-6">
        <div>
          <h3 class="text-xl font-bold">Data Pengajuan Siswa</h3>
          <p class="text-sm text-slate-500 mt-1">Pilih data untuk melihat detail dan mengisi tindak lanjut.</p>
        </div>
        <button onclick="muatSemua()" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-xl">↻ Refresh Data</button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
        <input id="cari" placeholder="Cari nama atau kelas..." class="border rounded-xl px-4 py-3">
        <select id="filter" class="border rounded-xl px-4 py-3">
          <option value="">Semua Status</option>
          <option value="belum_ditinjau">Belum Ditinjau</option>
          <option value="perlu_komunikasi">Perlu Komunikasi</option>
          <option value="dirujuk_bk">Dirujuk BK</option>
          <option value="dalam_pendampingan">Dalam Pendampingan</option>
          <option value="selesai">Selesai</option>
        </select>
      </div>
      <div id="error" class="hidden bg-red-50 text-red-700 p-3 rounded-xl mb-4"></div>
      <div class="overflow-x-auto">
        <table class="w-full text-left min-w-[850px]">
          <thead class="bg-slate-50 text-slate-500 text-xs uppercase">
            <tr>
              <th class="p-4">No</th>
              <th class="p-4">Nama</th>
              <th class="p-4">Kelas</th>
              <th class="p-4">Status</th>
              <th class="p-4">Diperbarui</th>
              <th class="p-4">Aksi</th>
            </tr>
          </thead>
          <tbody id="tabel" class="divide-y">
            <tr><td colspan="6" class="p-8 text-center">Memuat...</td></tr>
          </tbody>
        </table>
      </div>
      <!-- Tombol Navigasi Halaman (Pagination) -->
      <div class="flex flex-wrap items-center justify-between gap-4 mt-6 pt-4 border-t">
        <p id="paginationInfo" class="text-sm text-slate-500">Menampilkan halaman 1 dari 1</p>
        <div id="paginationButtons" class="flex gap-2"></div>
      </div>
    </section>
  </div>

  <!-- HALAMAN DETAIL PENGAJUAN -->
  <div id="page-detail" class="page-view hidden">
    <section id="detail" class="bg-white rounded-2xl shadow-sm p-5 md:p-6">
      <div class="flex flex-wrap justify-between items-center gap-3 mb-6 pb-4 border-b">
        <div>
          <h3 class="text-xl font-bold">Detail Pengajuan Siswa</h3>
          <p class="text-sm text-slate-500">Informasi ini hanya untuk petugas berwenang.</p>
        </div>
        <button onclick="tutupDetail()" class="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-semibold">← Kembali ke Data Pengajuan</button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
        <div><span class="text-slate-500">Nama Siswa</span><p id="dNama" class="font-semibold mt-1">-</p></div>
        <div><span class="text-slate-500">Kelas</span><p id="dKelas" class="font-semibold mt-1">-</p></div>
        <div><span class="text-slate-500">Alamat</span><p id="dAlamat" class="font-semibold mt-1">-</p></div>
        <div><span class="text-slate-500">Status Tinggal</span><p id="dTinggal" class="font-semibold mt-1">-</p></div>
        <div><span class="text-slate-500">Kondisi Hunian</span><p id="dHunian" class="font-semibold mt-1">-</p></div>
        <div><span class="text-slate-500">Kondisi Keluarga</span><p id="dKeluarga" class="font-semibold mt-1">-</p></div>
      </div>
      <div class="mt-5">
        <p class="text-sm text-slate-500 mb-2">Kendala</p>
        <p id="dKendala" class="bg-slate-50 border rounded-xl p-4 text-sm whitespace-pre-wrap">-</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
        <div>
          <label for="statusBaru" class="block text-sm font-semibold mb-2">Status Tindak Lanjut</label>
          <select id="statusBaru" class="w-full border rounded-xl p-3">
            <option value="belum_ditinjau">Belum Ditinjau</option>
            <option value="perlu_komunikasi">Perlu Komunikasi</option>
            <option value="dirujuk_bk">Dirujuk BK</option>
            <option value="dalam_pendampingan">Dalam Pendampingan</option>
            <option value="selesai">Selesai</option>
          </select>
        </div>
        <div>
          <label for="pesanSiswa" class="block text-sm font-semibold mb-2">Pesan untuk Siswa</label>
          <textarea id="pesanSiswa" rows="3" class="w-full border rounded-xl p-3" placeholder="Pesan yang boleh dibaca siswa"></textarea>
        </div>
        <div class="md:col-span-2">
          <label for="catatanInternal" class="block text-sm font-semibold mb-2">Catatan Internal Petugas (Rahasia)</label>
          <textarea id="catatanInternal" rows="4" class="w-full border rounded-xl p-3" placeholder="Hanya dapat dibaca petugas"></textarea>
        </div>
      </div>
      <div class="flex flex-wrap gap-3 mt-5">
        <button onclick="simpanTindakLanjut()" class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold">Simpan Tindak Lanjut</button>
        <button onclick="tutupDetail()" class="border border-slate-300 hover:bg-slate-50 px-5 py-3 rounded-xl font-semibold">Batal</button>
      </div>
    </section>
  </div>

  <!-- HALAMAN 3: AUDIT LOG -->
  <div id="page-audit" class="page-view hidden">
    <section id="audit" class="bg-white rounded-2xl shadow-sm p-5 md:p-6">
      <div class="flex justify-between items-center mb-4">
        <div>
          <h3 class="font-bold text-lg">Audit Log</h3>
          <p class="text-sm text-slate-500">Riwayat aktivitas akun petugas dan pengguna.</p>
        </div>
        <button onclick="muatAudit()" class="bg-blue-50 text-blue-600 hover:bg-blue-100 px-4 py-2 rounded-xl font-semibold text-sm">↻ Refresh</button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full min-w-[650px] text-sm">
          <thead class="bg-slate-50">
            <tr>
              <th class="text-left p-3">Nama</th>
              <th class="text-left p-3">Username</th>
              <th class="text-left p-3">Aksi</th>
              <th class="text-left p-3">ID Pengajuan</th>
              <th class="text-left p-3">Waktu</th>
            </tr>
          </thead>
          <tbody id="tabelAudit"></tbody>
        </table>
      </div>
    </section>
  </div>

  <!-- HALAMAN 4: INFORMASI -->
  <div id="page-informasi" class="page-view hidden">
    <section id="informasi" class="bg-blue-50 border border-blue-100 rounded-2xl p-6">
      <h3 class="font-bold text-lg text-blue-800">Informasi Petugas</h3>
      <p class="text-sm text-blue-700 mt-2">Jaga kerahasiaan data siswa. Gunakan catatan internal hanya untuk koordinasi petugas.</p>
    </section>
  </div>

  <footer class="text-center text-sm text-slate-400 py-8 mt-auto">© 2026 ASTA ARKANANTA</footer>
</main>
`;

document.getElementById('btnCetakRingkasan').addEventListener('click', () => {
  window.print();
});

const $ = id => document.getElementById(id);
const namaStatus = {
  belum_ditinjau: 'Belum Ditinjau',
  perlu_komunikasi: 'Perlu Komunikasi',
  dirujuk_bk: 'Dirujuk BK',
  dalam_pendampingan: 'Dalam Pendampingan',
  selesai: 'Selesai'
};

const infoHalaman = {
  dashboard: { judul: 'Dashboard Petugas', subjudul: 'Ringkasan jumlah pengajuan siswa berdasarkan status.' },
  pengajuan: { judul: 'Data Pengajuan Siswa', subjudul: 'Kelola daftar pengajuan dan tindak lanjut siswa.' },
  detail: { judul: 'Detail Pengajuan Siswa', subjudul: 'Periksa rincian data dan perbarui status tindak lanjut.' },
  audit: { judul: 'Audit Log Sistem', subjudul: 'Catatan riwayat aktivitas akses dan perubahan data.' },
  informasi: { judul: 'Informasi Petugas', subjudul: 'Panduan pengelolaan kerahasiaan data dukungan siswa.' }
};

let dataPengajuan = [], aktif = null;
let halamanAktif = 1;
const dataPerHalaman = 5;

function pindahHalaman(nama) {
  document.querySelectorAll('.page-view').forEach(el => el.classList.add('hidden'));
  const target = $(`page-${nama}`);
  if (target) target.classList.remove('hidden');

  const menuAktif = nama === 'detail' ? 'pengajuan' : nama;
  document.querySelectorAll('.nav-btn').forEach(btn => {
    if (btn.dataset.page === menuAktif) {
      btn.className = 'nav-btn w-full text-left block p-3 rounded-xl bg-blue-600 text-white font-medium transition';
    } else {
      btn.className = 'nav-btn w-full text-left block p-3 rounded-xl text-slate-300 hover:bg-slate-800 transition';
    }
  });

  if (infoHalaman[nama]) {
    $('judulHalaman').textContent = infoHalaman[nama].judul;
    $('subjudulHalaman').textContent = infoHalaman[nama].subjudul;
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function api(url, opt = {}) {
  const r = await fetch(url, { ...opt, headers: { 'Content-Type': 'application/json', ...(opt.headers || {}) } });
  const d = await r.json().catch(() => ({ message: 'Respons tidak valid.' }));
  if (r.status === 401) {
    location.replace('/login');
    throw Error('Sesi berakhir.');
  }
  if (!r.ok) throw Error(d.message || 'Permintaan gagal.');
  return d;
}

function fmt(v) {
  if (!v) return '-';
  const d = new Date(v);
  return isNaN(d) ? '-' : d.toLocaleString('id-ID');
}

function gambarGrafik(x) {
  const target = $('grafikStatus');
  target.replaceChildren();
  const items = [
    ['belum_ditinjau', 'Belum Ditinjau'],
    ['perlu_komunikasi', 'Perlu Komunikasi'],
    ['dirujuk_bk', 'Dirujuk BK'],
    ['dalam_pendampingan', 'Dalam Pendampingan'],
    ['selesai', 'Selesai']
  ];
  const max = Math.max(1, ...items.map(([k]) => Number(x[k] || 0)));
  items.forEach(([key, label]) => {
    const row = document.createElement('div');
    row.className = 'grid grid-cols-[150px_1fr_45px] gap-3 items-center';
    const name = document.createElement('div');
    name.className = 'text-xs sm:text-sm font-semibold';
    name.textContent = label;
    const track = document.createElement('div');
    track.className = 'h-4 rounded-full bg-slate-100 overflow-hidden';
    const bar = document.createElement('div');
    bar.className = 'h-full rounded-full bg-blue-600 transition-all';
    bar.style.width = `${Math.round((Number(x[key] || 0) / max) * 100)}%`;
    const count = document.createElement('div');
    count.className = 'text-right text-sm font-bold';
    count.textContent = Number(x[key] || 0);
    track.appendChild(bar);
    row.append(name, track, count);
    target.appendChild(row);
  });
}

async function muatSemua() {
  try {
    const [p, a, s] = await Promise.all([
      api('/api/petugas/profil'),
      api('/api/petugas/pengajuan'),
      api('/api/petugas/ringkasan')
    ]);
    $('namaPetugas').textContent = p.data.nama;
    $('headerNamaPetugas').textContent = p.data.nama;
    dataPengajuan = a.data;
    halamanAktif = 1;
    render();
    const x = s.data;
    $('total').textContent = x.total;
    $('belum').textContent = x.belum_ditinjau;
    gambarGrafik(x);
    $('komunikasi').textContent = x.perlu_komunikasi;
    $('bk').textContent = x.dirujuk_bk;
    $('pendampingan').textContent = x.dalam_pendampingan;
    $('selesai').textContent = x.selesai;
  } catch (e) {
    $('error').textContent = e.message;
    $('error').classList.remove('hidden');
  }
}

function render() {
  const body = $('tabel');
  body.replaceChildren();
  const key = $('cari').value.toLowerCase(), status = $('filter').value;
  const filtered = dataPengajuan.filter(x => (x.nama.toLowerCase().includes(key) || (x.kelas || '').toLowerCase().includes(key)) && (!status || x.status === status));
  
  if (!filtered.length) {
    body.innerHTML = '<tr><td colspan="6" class="p-8 text-center text-slate-400">Tidak ada data pengajuan.</td></tr>';
    $('paginationInfo').textContent = 'Menampilkan 0 dari 0 data';
    $('paginationButtons').replaceChildren();
    return;
  }

  const totalHalaman = Math.ceil(filtered.length / dataPerHalaman);
  if (halamanAktif > totalHalaman) halamanAktif = totalHalaman;

  const mulai = (halamanAktif - 1) * dataPerHalaman;
  const dataHalamanIni = filtered.slice(mulai, mulai + dataPerHalaman);

  dataHalamanIni.forEach((x, i) => {
    const nomorUrut = mulai + i + 1;
    const tr = document.createElement('tr');
    tr.className = 'hover:bg-slate-50';
    [nomorUrut, x.nama, x.kelas || '-', namaStatus[x.status] || x.status, fmt(x.updated_at)].forEach(v => {
      const td = document.createElement('td');
      td.className = 'p-4 text-sm';
      td.textContent = v;
      tr.appendChild(td);
    });
    const td = document.createElement('td');
    td.className = 'p-4';
    const b = document.createElement('button');
    b.textContent = 'Detail';
    b.className = 'bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-xs';
    b.onclick = () => buka(x.id);
    td.appendChild(b);
    tr.appendChild(td);
    body.appendChild(tr);
  });

  $('paginationInfo').textContent = `Menampilkan ${mulai + 1} - ${Math.min(mulai + dataPerHalaman, filtered.length)} dari ${filtered.length} data (Halaman ${halamanAktif} dari ${totalHalaman})`;

  const btnContainer = $('paginationButtons');
  btnContainer.replaceChildren();

  const prevBtn = document.createElement('button');
  prevBtn.textContent = '« Prev';
  prevBtn.className = `px-3 py-1.5 rounded-lg text-sm border ${halamanAktif === 1 ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-white hover:bg-slate-50 text-slate-700'}`;
  prevBtn.disabled = halamanAktif === 1;
  prevBtn.onclick = () => { if (halamanAktif > 1) { halamanAktif--; render(); } };
  btnContainer.appendChild(prevBtn);

  for (let p = 1; p <= totalHalaman; p++) {
    const pageBtn = document.createElement('button');
    pageBtn.textContent = p;
    pageBtn.className = `px-3 py-1.5 rounded-lg text-sm border font-semibold ${p === halamanAktif ? 'bg-blue-600 text-white border-blue-600' : 'bg-white hover:bg-slate-50 text-slate-700'}`;
    pageBtn.onclick = () => { halamanAktif = p; render(); };
    btnContainer.appendChild(pageBtn);
  }

  const nextBtn = document.createElement('button');
  nextBtn.textContent = 'Next »';
  nextBtn.className = `px-3 py-1.5 rounded-lg text-sm border ${halamanAktif === totalHalaman ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-white hover:bg-slate-50 text-slate-700'}`;
  nextBtn.disabled = halamanAktif === totalHalaman;
  nextBtn.onclick = () => { if (halamanAktif < totalHalaman) { halamanAktif++; render(); } };
  btnContainer.appendChild(nextBtn);
}

function buka(id) {
  aktif = dataPengajuan.find(x => x.id === id);
  if (!aktif) return;
  const map = {
    dNama: aktif.nama,
    dKelas: aktif.kelas,
    dAlamat: aktif.alamat,
    dTinggal: aktif.status_tinggal,
    dHunian: aktif.kondisi_hunian,
    dKeluarga: aktif.kondisi_keluarga,
    dKendala: aktif.kendala
  };
  Object.entries(map).forEach(([k, v]) => $(k).textContent = v || '-');

  let containerFoto = $('dFotoContainer');
  if (!containerFoto) {
    const detailGrid = document.querySelector('#page-detail .grid');
    if (detailGrid) {
      const div = document.createElement('div');
      div.id = 'dFotoContainer';
      div.className = 'md:col-span-2 mt-2';
      div.innerHTML = `<span class="text-slate-500 block mb-2">Foto Pendukung</span><div id="wrapperFoto"></div>`;
      detailGrid.appendChild(div);
    }
  }
  
  const wrapperFoto = $('wrapperFoto');
  if (wrapperFoto) {
    if (aktif.foto) {
      wrapperFoto.innerHTML = `<a href="${aktif.foto}" target="_blank"><img src="${aktif.foto}" alt="Foto Kondisi Siswa" class="w-48 h-auto rounded-xl border shadow-sm hover:opacity-95 transition"></a><p class="text-xs text-slate-400 mt-1">Klik gambar untuk memperbesar</p>`;
    } else {
      wrapperFoto.innerHTML = `<p class="text-sm text-slate-400 italic">Tidak ada foto yang diunggah.</p>`;
    }
  }

  $('statusBaru').value = aktif.status;
  $('pesanSiswa').value = aktif.pesan_siswa || '';
  $('catatanInternal').value = aktif.catatan_internal || '';
  pindahHalaman('detail');
}

function tutupDetail() {
  aktif = null;
  pindahHalaman('pengajuan');
}

async function simpanTindakLanjut() {
  if (!aktif) return;
  try {
    const d = await api(`/api/petugas/pengajuan/${aktif.id}/tindak-lanjut`, {
      method: 'PUT',
      body: JSON.stringify({
        status: $('statusBaru').value,
        pesan_siswa: $('pesanSiswa').value,
        catatan_internal: $('catatanInternal').value
      })
    });
    alert(d.message);
    tutupDetail();
    await muatSemua();
  } catch (e) {
    alert(e.message);
  }
}

async function muatAudit() {
  try {
    const d = await api('/api/petugas/audit-log');
    const b = $('tabelAudit');
    b.replaceChildren();
    d.data.forEach(x => {
      const tr = document.createElement('tr');
      [x.nama, x.username, x.aksi, x.pengajuan_id ?? '-', fmt(x.waktu)].forEach(v => {
        const td = document.createElement('td');
        td.className = 'p-3 border-b';
        td.textContent = v;
        tr.appendChild(td);
      });
      b.appendChild(tr);
    });
    if (!d.data.length) b.innerHTML = '<tr><td colspan="5" class="p-4 text-center">Belum ada aktivitas.</td></tr>';
  } catch (e) {
    alert(e.message);
  }
}

async function logout() {
  if (!confirm('Yakin ingin logout?')) return;
  try {
    await api('/logout', { method: 'POST' });
    location.replace('/login');
  } catch (e) {
    alert(e.message);
  }
}

$('cari').addEventListener('input', () => { halamanAktif = 1; render(); });
$('filter').addEventListener('change', () => { halamanAktif = 1; render(); });
muatSemua();
muatAudit();