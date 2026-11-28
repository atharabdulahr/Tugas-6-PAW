/// <reference types="vite/client" />

// Memberi tipe pada variabel .env agar import.meta.env.VITE_* terdeteksi TypeScript
interface ImportMetaEnv {
  readonly VITE_APP_NAME: string;
  readonly VITE_APP_VERSION: string;
  readonly VITE_APP_AUTHOR: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
