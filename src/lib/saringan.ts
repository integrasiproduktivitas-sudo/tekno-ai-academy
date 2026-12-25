/** Menyimpan pilihan saringan di alamat halaman tanpa memuat ulang. */
export function ubahSaringan(kunci: string, nilai: string) {
  const url = new URL(window.location.href);
  if (nilai) url.searchParams.set(kunci, nilai);
  else url.searchParams.delete(kunci);
  window.history.replaceState(null, "", url);
}
