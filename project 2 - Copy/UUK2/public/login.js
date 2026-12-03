const app = document.getElementById('app');

/* Background seluruh halaman */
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

  <!-- Logo -->
  <div class="text-center mb-6">

    <img
      src="/4-1-removebg-preview.png"
      alt="Logo SMKN 8 Malang"
      class="w-24 h-24 mx-auto mb-3 object-contain"
    >

    <h1 class="text-2xl font-bold text-white">
      SMKN 8 Malang
    </h1>

    <p class="text-slate-400 mt-2">
      Sistem Informasi Dukungan Siswa
    </p>

  </div>

  <!-- Error -->
  <div
    id="loginError"
    class="hidden bg-red-950 text-red-200 p-3 rounded-lg mb-4 text-sm">
  </div>

  <!-- Form -->
  <form action="/login" method="POST" class="space-y-4">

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
      <label class="block text-white mb-1.5" for="password">
        Password
      </label>

      <input
        id="password"
        name="password"
        type="password"
        autocomplete="current-password"
        required
        class="w-full p-3 rounded-lg bg-slate-800 text-white
               border border-slate-700
               focus:outline-none focus:border-blue-500"
        placeholder="Masukkan password"
      >
    </div>

    <button
      type="submit"
      class="w-full bg-blue-600 hover:bg-blue-700
             text-white font-semibold p-3 rounded-lg transition">
      Login
    </button>

  </form>

  <p class="text-center text-slate-400 text-sm mt-4">
    Belum punya akun?
    <a href="/register" class="text-blue-400 hover:text-blue-300 font-medium underline">
      Daftar di sini
    </a>
  </p>

  <p class="text-center text-slate-500 text-sm mt-5">
    © 2026 ASTA ARKANANTA
  </p>

</div>
`;

/* Pesan error */
const params = new URLSearchParams(location.search);
const box = document.getElementById('loginError');

if (params.has('error')) {

  box.textContent =
    params.get('error') === 'empty'
      ? 'Username dan password wajib diisi.'
      : 'Username atau password salah.';

  box.classList.remove('hidden');
}

/* Tombol login */
const form = document.querySelector('form');

form.addEventListener('submit', () => {

  const button = form.querySelector('button');

  button.disabled = true;
  button.textContent = 'Memproses...';

});