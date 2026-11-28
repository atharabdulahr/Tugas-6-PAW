# Daftar Tugas Kuliah

Aplikasi web sederhana untuk mengelola tugas kuliah — **Tugas Pertemuan 6, Pengembangan Aplikasi Web** (Git, npm, TypeScript, Vite).

## Fitur
- Menampilkan, menambah, mengedit, dan menghapus tugas
- Status tugas: Belum Selesai / Selesai (centang untuk mengubah)
- Filter status, penanda tugas terlambat, data tersimpan di `localStorage`
- Tampilan responsif (HP dan desktop)

## Menjalankan
```bash
cp .env.example .env     # lalu isi VITE_APP_AUTHOR dengan namamu
npm install
npm run dev              # mode pengembangan
npm run build            # build produksi -> folder dist/
npm run preview          # uji hasil build secara lokal
```

## Struktur
| File | Isi |
|---|---|
| `src/types.ts` | interface, type alias, union type |
| `src/utils.ts` | fungsi generik (`loadFromStorage<T>`, `countBy<T,K>`) |
| `src/store.ts` | state tugas + penyimpanan |
| `src/config.ts` | membaca variabel `.env` |
| `src/main.ts` | logika tampilan (DOM) |

## Environment variables
Lihat `.env.example`. Variabel `VITE_*` ikut masuk ke hasil build dan terlihat publik, jadi **jangan** isi dengan password atau API key.
