/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_USE_LIVE_PROGRAMMES?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
