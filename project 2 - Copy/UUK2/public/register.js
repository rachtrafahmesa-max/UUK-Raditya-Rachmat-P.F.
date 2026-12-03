const app = document.getElementById('app');

app.className = `
  min-h-screen
  flex
  items-center
  justify-center
  bg-[#0f1f3d]
  p-4
`;

app.innerHTML = `
<div class="w-full max-w-md bg-slate-900 p-7 rounded-2xl shadow-xl">

  <div class="text-center mb-6">
    <img
      src="/4-1-removebg-preview.png"
      alt="Logo SMKN 8 Malang"
      class="w-20 h-20 mx-auto mb-3 object-contain"
    >
    <h1 class="text-2xl font-bold text-white">
      Registrasi Akun
    </h1>
    <p class="text-slate-400 mt-1 text-sm">
      Sistem Informasi Dukungan Siswa — SMKN 8 Malang
    </p>
  </div>

  <div
    id="registerError"
    class="hidden bg-red-950 text-red-200 p-3 rounded-lg mb-4 text-sm">
  </div>

  <form action="/register" method="POST" class="space-y-4">

    <div>
      <label class="block text-white mb-1.5" for="nama">
        Nama Lengkap
      </label>
      <input
        id="nama"
        name="nama"
        type="text"
        required
        class="w-full p-3 rounded-lg bg-slate-800 text-white
               border border-slate-700
               focus:outline-none focus:border-blue-500"
        placeholder="Masukkan nama lengkap"
      >
    </div>

    <div>
      <label class="block text-white mb-1.5" for="username">
        Username
      </label>
      <input
        id="username"
        name="username"
        type="text"
        autocomplete="username"
        required
        class="w-full p-3 rounded-lg bg-slate-800 text-white
               border border-slate-700
               focus:outline-none focus:border-blue-500"
        placeholder="Masukkan username"
      >
    </div>

    <div>
      <label class="block text-white mb-1.5" for="kelas">
        Kelas
      </label>
      <input
        id="kelas"
        name="kelas"
        type="text"
        class="w-full p-3 rounded-lg bg-slate-800 text-white
               border border-slate-700
               focus:outline-none focus:border-blue-500"
        placeholder="Contoh: XI RPL A"
      >
    </div>

    <div>
      <label class="block text-white mb-1.5" for="password">
        Password
      </label>
      <input
        id="password"
        name="password"
        type="password"
        autocomplete="new-password"
        required
        class="w-full p-3 rounded-lg bg-slate-800 text-white
               border border-slate-700
               focus:outline-none focus:border-blue-500"
        placeholder="Buat password minimal 8 digit"
      >
    </div>

    <button
      type="submit"
      class="w-full bg-blue-600 hover:bg-blue-700
             text-white font-semibold p-3 rounded-lg transition">
      Daftar
    </button>

  </form>

  <p class="text-center text-slate-400 text-sm mt-4">
    Sudah punya akun?
    <a href="/login" class="text-blue-400 hover:text-blue-300 font-medium underline">
      Login di sini
    </a>
  </p>

  <p class="text-center text-slate-500 text-sm mt-4">
    © 2026 ASTA ARKANANTA
  </p>

</div>
`;

const params = new URLSearchParams(location.search);
const box = document.getElementById('registerError');

if (params.has('error')) {
  const err = params.get('error');
  if (err === 'empty') {
    box.textContent = 'Username dan password wajib diisi.';
  } else if (err === 'exists') {
    box.textContent = 'Username sudah terdaftar! Silakan gunakan username lain.';
  } else {
    box.textContent = 'Terjadi kesalahan saat mendaftar.';
  }
  box.classList.remove('hidden');
}

const form = document.querySelector('form');
form.addEventListener('submit', () => {
  const button = form.querySelector('button');
  button.disabled = true;
  button.textContent = 'Mendaftarkan...';
});