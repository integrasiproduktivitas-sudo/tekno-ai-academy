import { Check, MessageCircle } from "lucide-react";

/* Ilustrasi latihan untuk tiap program. Isinya contoh, bukan data peserta. */

export function ContohPrompt() {
  return (
    <div className="grid gap-px bg-border sm:grid-cols-2">
      <div className="bg-kabut p-6">
        <p className="font-semibold">Catatan rapat</p>
        <p className="mt-3 leading-loose text-muted-foreground">
          promo akhir bulan jadi?? / stok cek dulu ke gudang - Rina / desain spanduk blm ada / rapat lagi jumat
        </p>
      </div>
      <div className="bg-white p-6">
        <p className="font-semibold text-biru">Setelah dirapikan dengan AI</p>
        <ul className="mt-3 space-y-3">
          <li><strong className="block font-semibold">Keputusan</strong>Promo menunggu hasil cek stok.</li>
          <li><strong className="block font-semibold">Tugas</strong>Rina mengecek stok ke gudang. Desain spanduk perlu penanggung jawab.</li>
          <li><strong className="block font-semibold">Rapat berikutnya</strong>Jumat</li>
        </ul>
      </div>
    </div>
  );
}

export function ContohWebsite() {
  return (
    <div className="overflow-hidden rounded-lg border-2 border-tinta bg-white">
      <div className="flex items-center gap-2 border-b-2 border-tinta px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-tinta" />
        <span className="size-2.5 rounded-full bg-tinta" />
        <span className="ml-2 flex-1 truncate rounded-sm bg-kabut px-3 py-1 text-sm">tokokue-anda.com</span>
      </div>
      <div className="grid grid-cols-[1.3fr_1fr] items-center gap-4 p-5 sm:p-7">
        <div>
          <p className="font-judul text-2xl leading-tight font-bold sm:text-3xl">Kue basah segar setiap pagi</p>
          <p className="mt-2 text-muted-foreground">Pesan hari ini, ambil besok.</p>
          <span className="mt-4 inline-flex items-center gap-2 rounded-md bg-biru px-3 py-2 text-sm font-semibold text-white">
            <MessageCircle aria-hidden className="size-4" /> Pesan
          </span>
        </div>
        <div aria-hidden className="grid aspect-square grid-cols-2 gap-2">
          <span className="rounded-full bg-terang" />
          <span className="rounded-md bg-biru" />
          <span className="rounded-md bg-kabut" />
          <span className="rounded-full bg-tinta" />
        </div>
      </div>
    </div>
  );
}

const pekerjaanKantor = [
  ["Admin", "Catatan rapat", "Notulen dan SOP"],
  ["HR", "Kebutuhan posisi", "Deskripsi pekerjaan"],
  ["Finance", "Catatan kas", "Ringkasan arus kas"],
  ["Purchasing", "Penawaran vendor", "Tabel perbandingan"],
];

export function ContohKantor() {
  return (
    <table className="w-full text-left text-sm wrap-anywhere min-[360px]:text-base min-[360px]:wrap-normal">
      <caption className="sr-only">Contoh latihan untuk tiap bagian kantor</caption>
      <thead>
        <tr className="border-b-2 border-tinta">
          <th scope="col" className="py-3 pr-3 font-semibold">Bagian</th>
          <th scope="col" className="py-3 pr-3 font-semibold">Bahan</th>
          <th scope="col" className="py-3 font-semibold">Hasil latihan</th>
        </tr>
      </thead>
      <tbody>
        {pekerjaanKantor.map(([bagian, bahan, hasil]) => (
          <tr key={bagian} className="border-b align-top">
            <th scope="row" className="py-4 pr-3 font-judul font-bold text-biru sm:text-xl">{bagian}</th>
            <td className="py-4 pr-3 text-muted-foreground">{bahan}</td>
            <td className="py-4 font-medium">{hasil}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const inspeksi = [
  { titik: "Pelindung mesin terpasang", status: "Sesuai" },
  { titik: "Pelumas mesin press", status: "Perlu dicek" },
  { titik: "Jalur evakuasi bebas hambatan", status: "Sesuai" },
  { titik: "Label produk terbaca", status: "Sesuai" },
];

export function ContohInspeksi() {
  return (
    <div className="border border-white/40">
      <p className="border-b border-white/40 px-5 py-4 font-semibold">Checklist inspeksi harian</p>
      <ul>
        {inspeksi.map(({ titik, status }) => (
          <li key={titik} className="flex items-center justify-between gap-4 border-b border-white/25 px-5 py-3.5 last:border-b-0">
            <span>{titik}</span>
            {status === "Sesuai" ? (
              <span className="inline-flex shrink-0 items-center gap-1.5"><Check aria-hidden className="size-4" />{status}</span>
            ) : (
              <span className="shrink-0 bg-terang px-2 py-0.5 font-semibold text-tinta">{status}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
