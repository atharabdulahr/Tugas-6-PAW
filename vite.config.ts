import { defineConfig } from "vite";

// base: "./" membuat semua path aset (JS/CSS) bersifat relatif,
// sehingga hasil build bisa ditaruh di folder mana pun pada website pribadi
// (mis. atharabdullahrahmat.my.id/tugas-kuliah/) tanpa error 404.
export default defineConfig({
  base: "./",
});
