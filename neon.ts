import { defineConfig } from "@neon/config/v1";

// Aplikacja korzysta wyłącznie z PostgreSQL. Usługi Auth, Realtime i Object Storage
// nie są częścią tego projektu, więc nie wymagamy ich sekretów w środowisku.
export default defineConfig({});
