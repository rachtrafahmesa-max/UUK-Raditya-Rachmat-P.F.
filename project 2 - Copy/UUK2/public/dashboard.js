const app = document.getElementById('app');
app.innerHTML = `<aside class="sidebar bg-white border-r border-slate-200 p-6">
  <div class="flex items-center gap-3 mb-8"><img src="/4-1-removebg-preview.png" alt="Logo SMKN 8 Malang" class="w-14 h-14 object-contain"><div><h1 class="font-bold text-lg text-blue-700">SMKN 8 Malang</h1><p class="text-xs text-slate-500">Sistem Informasi Dukungan Siswa</p></div></div>
  <p class="text-xs text-slate-400 font-semibold mb-4">MENU UTAMA</p>
  <nav class="space-y-2">
    <a href="#dashboard" class="block p-3 rounded-xl bg-blue-600 text-white">▦ Dashboard</a>
    <a href="#formulir" class="block p-3 rounded-xl hover:bg-blue-50">📋 Formulir Saya</a>
    <a href="#pesan" class="block p-3 rounded-xl hover:bg-blue-50">💬 Pesan Tindak Lanjut</a>
    <a href="#profil" class="block p-3 rounded-xl hover:bg-blue-50">👤 Profil Saya</a>
  </nav>
  <div class="sidebar-logout"><button onclick="logout()" class="w-full text-left p-3 text-red-600 hover:bg-red-50 rounded-xl">↪ Logout</button></div>
</aside>
<main class="main-content p-5 md:p-8">
<header class="flex flex-wrap justify-between items-center gap-4 mb-8"><div><h2 class="text-2xl font-bold">Dashboard Siswa</h2><p class="text-sm text-slate-500 mt-1">Pantau kondisi dan tindak lanjut pengajuanmu.</p></div>
<div class="bg-white p-3 rounded-xl shadow-sm"><p id="namaHeader" class="font-semibold text-sm">Memuat profil...</p><p id="kelasHeader" class="text-xs text-slate-500"></p></div></header>
<section id="dashboard" class="bg-gradient-to-r from-blue-700 to-blue-500 text-white rounded-2xl p-7 mb-7 shadow-lg">
<h3 class="text-2xl font-bold mb-2">Halo, <span id="namaSapaan">Siswa</span>! 👋</h3><p class="text-blue-100">Isi formulir dengan nyaman. Informasi hanya dapat dilihat oleh akunmu dan petugas yang berwenang.</p></section>
<section class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-7">
<div class="bg-white p-6 rounded-2xl shadow-sm"><p class="text-slate-500 text-sm mb-3">Status Pengajuan</p><span id="statusKartu" class="inline-block bg-slate-100 text-slate-700 px-4 py-2 rounded-full text-sm font-semibold">Belum ada</span><p class="text-xs text-slate-400 mt-4">Status tindak lanjut saat ini.</p></div>
<div class="bg-white p-6 rounded-2xl shadow-sm"><p class="text-slate-500 text-sm mb-3">Terakhir Diperbarui</p><h3 id="tanggalKartu" class="text-lg font-bold">-</h3><p class="text-xs text-slate-400 mt-4">Tanggal perubahan pengajuan.</p></div>
<div class="bg-white p-6 rounded-2xl shadow-sm"><p class="text-slate-500 text-sm mb-3">Formulir</p><h3 id="formStatus" class="text-xl font-bold text-blue-600">Belum diisi</h3><p class="text-xs text-slate-400 mt-4">Kamu dapat memperbarui formulir.</p></div></section>
<section class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-7">
<div id="profil" class="bg-white p-6 rounded-2xl shadow-sm"><h3 class="font-bold text-lg mb-5">Profil Siswa</h3>
<div class="space-y-4 text-sm"><div class="flex justify-between border-b pb-3"><span class="text-slate-500">Nama</span><b id="profilNama">-</b></div><div class="flex justify-between border-b pb-3"><span class="text-slate-500">Username</span><b id="profilUsername">-</b></div><div class="flex justify-between border-b pb-3"><span class="text-slate-500">Kelas</span><b id="profilKelas">-</b></div></div>
<a href="#formulir" class="block text-center bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl mt-6 font-semibold">Buka Formulir</a></div>
<div id="pesan" class="bg-white p-6 rounded-2xl shadow-sm"><h3 class="font-bold text-lg mb-5">Pesan Tindak Lanjut</h3><div class="bg-blue-50 border border-blue-100 p-5 rounded-xl"><p class="font-semibold text-blue-700 mb-2">Pesan dari petugas</p><p id="pesanSiswa" class="text-sm text-slate-600 whitespace-pre-wrap">Belum ada pesan dari petugas.</p></div><p class="text-xs text-slate-400 mt-4">Catatan internal petugas tidak ditampilkan di halaman siswa.</p></div></section>
<section id="formulir" class="bg-white p-6 rounded-2xl shadow-sm mb-7">
<div class="mb-6"><h3 class="font-bold text-lg">Formulir Kondisi Siswa</h3><p class="text-sm text-slate-500 mt-1">Jawablah sesuai keadaanmu. Jika tidak ingin menjawab pertanyaan tertentu, pilih “Tidak Ingin Menjawab”.</p></div>
<div id="pesanForm" class="hidden p-3 rounded-lg mb-4 text-sm"></div>
<form id="formPengajuan" class="grid grid-cols-1 md:grid-cols-2 gap-5" enctype="multipart/form-data">
<div class="md:col-span-2">
  <label class="block text-sm font-semibold mb-2" for="alamat">Alamat</label>
  <input id="alamat" name="alamat" required class="w-full border border-slate-200 rounded-xl p-3" placeholder="Masukkan alamat tempat tinggal">
</div>
<div><label class="block text-sm font-semibold mb-2" for="status_tinggal">Status Tinggal</label><select id="status_tinggal" name="status_tinggal" required class="w-full border border-slate-200 rounded-xl p-3"><option value="bersama_orang_tua">Bersama Orang Tua</option><option value="wali_keluarga">Wali Keluarga</option><option value="kos">Kos</option><option value="lainnya">Lainnya</option><option value="tidak_ingin_menjawab">Tidak Ingin Menjawab</option></select></div>
<div><label class="block text-sm font-semibold mb-2" for="kondisi_hunian">Kondisi Hunian</label><select id="kondisi_hunian" name="kondisi_hunian" required class="w-full border border-slate-200 rounded-xl p-3"><option value="layak">Layak</option><option value="cukup">Cukup</option><option value="perlu_perbaikan">Perlu Perbaikan</option><option value="tidak_ingin_menjawab">Tidak Ingin Menjawab</option></select></div>
<div><label class="block text-sm font-semibold mb-2" for="kondisi_keluarga">Kondisi Keluarga</label><select id="kondisi_keluarga" name="kondisi_keluarga" required class="w-full border border-slate-200 rounded-xl p-3"><option value="tinggal_dengan_orang_tua">Tinggal dengan Orang Tua</option><option value="salah_satu_orang_tua">Salah Satu Orang Tua</option><option value="wali_keluarga">Wali Keluarga</option><option value="lainnya">Lainnya</option><option value="tidak_ingin_menjawab">Tidak Ingin Menjawab</option></select></div>
<div class="md:col-span-2"><label class="block text-sm font-semibold mb-2" for="kendala">Kendala (Opsional)</label><textarea id="kendala" name="kendala" rows="4" class="w-full border border-slate-200 rounded-xl p-3" placeholder="Ceritakan hal yang ingin kamu sampaikan. Boleh dikosongkan."></textarea></div>
<div class="md:col-span-2">
  <label class="block text-sm font-semibold mb-2" for="foto">Unggah Foto Pendukung (Opsional)</label>
  <input type="file" id="foto" name="foto" accept="image/png, image/jpeg, image/jpg" class="w-full border border-slate-200 rounded-xl p-2 text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100">
  <p class="text-xs text-slate-400 mt-1">Format yang didukung: JPG, JPEG, PNG (Maks. 2MB).</p>
  <div id="previewFoto" class="mt-3 hidden">
    <p class="text-xs text-slate-500 mb-1">Foto saat ini:</p>
    <img id="imgPreview" src="" alt="Foto Kendala" class="w-32 h-32 object-cover rounded-xl border">
  </div>
</div>
<div class="md:col-span-2 flex justify-end"><button id="btnSimpan" class="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-xl font-semibold">Simpan Formulir</button></div>
</form></section><footer class="text-center text-sm text-slate-400 py-5">© 2026 ASTA ARKANANTA</footer>
</main>`;

const $ = id => document.getElementById(id);
const labelsStatus = {belum_ditinjau:'Belum Ditinjau',perlu_komunikasi:'Perlu Komunikasi',dirujuk_bk:'Dirujuk BK',dalam_pendampingan:'Dalam Pendampingan',selesai:'Selesai'};

async function api(url,options={}) {
  const r=await fetch(url,{...options});
  const d=await r.json().catch(()=>({message:'Respons server tidak valid.'}));
  if(r.status===401){location.replace('/login');throw new Error('Sesi berakhir.');}
  if(!r.ok)throw new Error(d.message||'Permintaan gagal.');
  return d;
}

function tanggal(v){if(!v)return '-';const d=new Date(v);return isNaN(d)?'-':d.toLocaleString('id-ID',{dateStyle:'long',timeStyle:'short'});}
function tampilkanPesan(teks,ok=false){const el=$('pesanForm');el.classList.remove('hidden');el.textContent=teks;el.className=`p-3 rounded-lg mb-4 text-sm ${ok?'bg-green-50 text-green-700':'bg-red-50 text-red-700'}`;}

async function muat(){
  try{
    const p = await api('/api/siswa/profil');
    const u = p.data || p; 
    if (u && u.nama) {
      $('namaHeader').textContent = u.nama;
      $('kelasHeader').textContent = u.kelas || '-';
      $('namaSapaan').textContent = u.nama.split(' ')[0];
      $('profilNama').textContent = u.nama;
      $('profilUsername').textContent = u.username || '-';
      $('profilKelas').textContent = u.kelas || '-';
    } else {
      $('namaHeader').textContent = 'Gagal memuat';
    }

    try {
      const a = await api('/api/siswa/pengajuan');
      const x = a.data;
      if(!x){
        $('statusKartu').textContent='Belum Ada Pengajuan';
        $('tanggalKartu').textContent='-';
        $('formStatus').textContent='Belum diisi';
        return;
      }
      $('statusKartu').textContent = labelsStatus[x.status] || x.status;
      $('tanggalKartu').textContent = tanggal(x.updated_at);
      $('formStatus').textContent = 'Sudah diisi';
      if(x.pesan_siswa) $('pesanSisian').textContent = x.pesan_siswa;
      ['alamat','kendala'].forEach(k => { if($(k)) $(k).value = x[k] || ''; });
      ['status_tinggal','kondisi_hunian','kondisi_keluarga'].forEach(k => { if($(k)) $(k).value = x[k]; });
      if(x.foto && $('imgPreview')){
        $('imgPreview').src = x.foto;
        $('previewFoto').classList.remove('hidden');
      }
    } catch(err) {
      console.log('Belum ada pengajuan.');
    }
  }catch(e){
    console.error("Error muat profil:", e);
    $('namaHeader').textContent = 'Sesi Habis';
    setTimeout(() => location.replace('/login'), 2000);
  }
}

$('formPengajuan').addEventListener('submit', async e => {
  e.preventDefault();
  const btn = $('btnSimpan');
  btn.disabled = true;
  btn.textContent = 'Menyimpan...';
  try {
    const formData = new FormData(e.currentTarget);
    const r = await fetch('/api/siswa/pengajuan', {
      method: 'PUT',
      body: formData
    });
    const d = await r.json().catch(() => ({ message: 'Gagal memproses respons.' }));
    if (!r.ok) throw new Error(d.message || 'Gagal menyimpan.');
    tampilkanPesan(d.message, true);
    await muat();
  } catch (err) {
    tampilkanPesan(err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Simpan Formulir';
  }
});

async function logout(){
  if(!confirm('Yakin ingin logout?'))return;
  try{
    await fetch('/logout',{method:'POST'});
    location.replace('/login');
  }catch(e){alert(e.message);}
}

muat();