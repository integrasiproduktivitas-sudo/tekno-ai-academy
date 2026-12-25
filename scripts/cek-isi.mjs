// Menampilkan semua data yang masih "[PERLU DIISI]".  Jalankan: npm run cek-isi
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

let jumlah = 0;
for (const folder of ["src/config", "src/data"]) {
  for (const file of readdirSync(folder)) {
    const path = join(folder, file);
    let program = "";
    readFileSync(path, "utf8").split("\n").forEach((baris, i) => {
      program = baris.match(/^\s+nama: "(.+)"/)?.[1] ?? program;
      const kosong =
        /:\s*PERLU_DIISI/.test(baris) || /(domain|jawab|tanya)?:?\s*".*\[PERLU DIISI\]/.test(baris);
      if (!kosong || /export const PERLU_DIISI/.test(baris)) return;
      jumlah++;
      const konteks = file === "program.ts" ? ` (${program})` : "";
      console.log(`${path}:${i + 1}  ${baris.trim()}${konteks}`);
    });
  }
}
console.log(jumlah ? `\n${jumlah} baris masih perlu diisi.` : "Semua data sudah terisi.");
