/**
 * LOGO ALAT AI
 * Berkas ada di public/logo/ai/<logo>.svg. Logo milik perusahaan masing-masing,
 * jadi jangan diubah bentuk atau warnanya, dan jangan ditulis sebagai mitra.
 */
const logo: Record<string, string> = {
  ChatGPT: "chatgpt",
  Claude: "claude",
  Gemini: "gemini",
  "Gemini di Google Sheets": "gemini",
  Copilot: "copilot",
  "Copilot di Excel": "copilot",
  NotebookLM: "notebooklm",
  Perplexity: "perplexity",
  Canva: "canva",
  CapCut: "capcut",
  Descript: "descript",
  "GitHub Copilot": "github-copilot",
  Cursor: "cursor",
  Zapier: "zapier",
  Make: "make",
  n8n: "n8n",
};

/** Alamat logo, atau undefined bila alat itu belum punya logo (misalnya Gamma). */
export function logoAlat(nama: string): string | undefined {
  return logo[nama] && `/logo/ai/${logo[nama]}.svg`;
}

/** Kelompok di beranda. `tugas` menunjuk ke bagian di /panduan-ai. */
export const kelompokAlat = [
  { guna: "Menulis dan mengolah data", tugas: "menulis", alat: ["ChatGPT", "Claude", "Gemini", "Copilot"] },
  { guna: "Merangkum dan mencari informasi", tugas: "merangkum", alat: ["NotebookLM", "Perplexity"] },
  { guna: "Membuat desain dan video", tugas: "desain", alat: ["Canva", "CapCut", "Descript"] },
  { guna: "Membuat website dan IoT", tugas: "website", alat: ["GitHub Copilot", "Cursor"] },
  { guna: "Mengotomatiskan pekerjaan", tugas: "otomatis", alat: ["Zapier", "Make", "n8n"] },
];
