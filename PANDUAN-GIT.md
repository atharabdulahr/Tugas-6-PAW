# Panduan Git & Deploy — Tugas Pertemuan 6

Ikuti urutan ini persis. Setiap bagian memuat **alasannya**, jadi kamu bisa menjelaskannya ke dosen.

## 0. Persiapan
1. Ganti `VITE_APP_AUTHOR` di file `.env` dan `.env.example` dengan namamu.
2. Jalankan `npm install` lalu `npm run dev` untuk memastikan aplikasi tampil.
3. Atur identitas Git (sekali saja):
   ```bash
   git config --global user.name "Nama Kamu"
   git config --global user.email "emailgithub@kamu.com"
   ```

## 1. Hubungkan folder ke repository (di terminal, di dalam folder proyek)
```bash
git init
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
```
> Jika saat membuat repo di GitHub kamu mencentang "Add README / .gitignore", repo sudah punya riwayat sendiri. Setelah menambahkan remote jalankan dulu:
> `git pull origin main --allow-unrelated-histories` (jika muncul editor, simpan & tutup), lalu lanjut.

## 2. Lima commit di branch main
Commit dibuat bertahap (per kelompok file) agar riwayat bermakna: satu commit = satu perubahan logis.

```bash
git add package.json package-lock.json tsconfig.json vite.config.ts .gitignore .env.example src/vite-env.d.ts
git commit -m "chore: inisialisasi proyek Vite + TypeScript"

git add src/types.ts src/utils.ts src/config.ts
git commit -m "feat: tambah tipe data, utilitas generik, dan konfigurasi env"

git add src/store.ts
git commit -m "feat: tambah store tugas dengan penyimpanan localStorage"

git add index.html src/style.css
git commit -m "feat: tambah tampilan HTML dan CSS responsif"

git add src/main.ts README.md PANDUAN-GIT.md
git commit -m "feat: tambah logika tambah/edit/hapus dan filter status"

git push -u origin main
```
Cek dengan `git status`: **`.env` dan `node_modules` tidak boleh muncul** (sudah diabaikan `.gitignore`). Ini bukti syarat "rahasia tidak diunggah ke GitHub".

## 3. Buat 2 branch dari `main` (keduanya dibuat SEBELUM merge apa pun)
Alasannya: dua orang/fitur bekerja paralel dari titik awal yang sama, dan di sinilah conflict muncul secara alami.

**Branch A**
```bash
git switch -c feature/subtitle-a
```
Buka `index.html`, ubah baris:
```html
<p class="subtitle">Kelola tugas kuliahmu dengan rapi</p>
```
menjadi:
```html
<p class="subtitle">Catat, edit, dan selesaikan tugas kuliahmu</p>
```
```bash
git add index.html
git commit -m "feat: ubah subtitle versi A"
git push -u origin feature/subtitle-a
```

**Branch B** (kembali ke main dulu!)
```bash
git switch main
git switch -c feature/subtitle-b
```
Ubah **baris yang sama** di `index.html` menjadi:
```html
<p class="subtitle">Pantau tenggat dan status tugas kuliahmu</p>
```
```bash
git add index.html
git commit -m "feat: ubah subtitle versi B"
git push -u origin feature/subtitle-b
```

## 4. Pull Request (di GitHub) — merge branch A
1. Buka repo di GitHub → tab **Pull requests** → **New pull request**.
2. base: `main`, compare: `feature/subtitle-a` → **Create pull request**.
3. **Screenshot halaman PR**, lalu klik **Merge pull request** → Confirm. **Screenshot hasil merged.**

## 5. Pull ke lokal, lalu merge branch B → muncul conflict
```bash
git switch main
git pull origin main          # mengambil hasil merge PR A (bukti "pull")
git merge feature/subtitle-b  # CONFLICT di index.html (memang disengaja)
```
**Screenshot** pesan `CONFLICT (content): Merge conflict in index.html`.

Buka `index.html`, kamu akan melihat:
```
<<<<<<< HEAD
<p class="subtitle">Catat, edit, dan selesaikan tugas kuliahmu</p>
=======
<p class="subtitle">Pantau tenggat dan status tugas kuliahmu</p>
>>>>>>> feature/subtitle-b
```
**Screenshot bagian ini.** Pilih/gabungkan teksnya (mis. `Catat dan pantau tugas kuliahmu`), **hapus ketiga baris penanda** (`<<<<<<<`, `=======`, `>>>>>>>`), simpan, lalu:
```bash
git add index.html
git commit -m "merge: selesaikan conflict subtitle A dan B"
git push origin main
```
Git tidak bisa memutuskan sendiri versi mana yang benar saat dua branch mengubah baris yang sama, karena itu manusia yang harus memilih.

## 6. Bukti riwayat
```bash
git log --oneline --graph --all
git branch -a
```
**Screenshot** keduanya (memperlihatkan branch, merge, dan jumlah commit).

## 7. Build & unggah ke website pribadi
```bash
npm run build
```
Isi folder `dist/` (bukan folder `dist`-nya) diunggah ke folder di websitemu, mis. `/tugas-kuliah/` sehingga bisa dibuka di `https://atharabdullahrahmat.my.id/tugas-kuliah/`. Konfigurasi `base: "./"` di `vite.config.ts` membuat path aset relatif sehingga tidak 404 di subfolder. Tambahkan juga link ke aplikasi di halaman utama websitemu.

## Checklist pengumpulan
- [ ] Link website pribadi (aplikasi tampil)
- [ ] Link repository GitHub
- [ ] Screenshot: branch, PR (dan merged), conflict (pesan + penanda), hasil resolve, `git log --graph`
- [ ] Penjelasan Git/npm/TypeScript/Vite/env + compiler/transpiler/bundler (sudah ada di bagian "Penjelasan Teknis Proyek" pada aplikasi)
