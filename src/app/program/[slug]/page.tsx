import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Ajakan } from "@/components/beranda/ajakan";
import { ContohInspeksi, ContohKantor, ContohPrompt, ContohWebsite } from "@/components/beranda/contoh-latihan";
import { BagianFaq } from "@/components/beranda/faq";
import { DataTerstruktur } from "@/components/data-terstruktur";
import { PelatihanGratis } from "@/components/pelatihan-gratis";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { domainSitus, sudahDiisi } from "@/config/site";
import { daftarAlumni } from "@/data/alumni";
import { ambilProgram, daftarProgram, type SlugProgram } from "@/data/program";
import { skemaKursus } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

/** Alamat program di luar daftar langsung dibalas 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return daftarProgram.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = ambilProgram((await params).slug);
  if (!p) return { title: "Program tidak ditemukan" };
  return {
    title: p.nama,
    description: `${p.janji} Untuk ${p.untuk.join(", ")}. Belajar dari nol lewat proyek nyata.`,
    alternates: domainSitus ? { canonical: `/program/${p.slug}` } : undefined,
  };
}

const urutan = new Intl.ListFormat("id", { type: "conjunction" });
/** ["Durasi", "Jadwal", "Biaya"] menjadi "Durasi, jadwal, dan biaya" */
const gabung = (nama: string[]) =>
  urutan.format(nama.map((n, i) => (i === 0 ? n : n.toLowerCase())));

const contoh: Record<SlugProgram, React.ReactNode> = {
  "ai-business-productivity": <div className="border"><ContohPrompt /></div>,
  "web-developer-for-business": <ContohWebsite />,
  "ai-for-office-administration": <ContohKantor />,
  "ai-industry-smart-manufacturing": <div className="bg-tinta text-white"><ContohInspeksi /></div>,
};

export default async function DetailProgram({ params }: Props) {
  const p = ambilProgram((await params).slug);
  if (!p) notFound();

  const rincian = [
    ["Durasi", p.durasi],
    ["Jadwal", p.jadwal],
    ["Biaya", p.biaya],
    ["Mentor", p.mentor],
  ];
  const fakta = [
    ["Format", p.format.map((f) => (f === "online" ? "Online" : "Offline")).join(" dan ")],
    ...rincian.filter(([, nilai]) => sudahDiisi(nilai)),
  ];
  // Rincian yang belum diisi digabung menjadi satu ajakan bertanya.
  const ditanyakan = rincian.filter(([, nilai]) => !sudahDiisi(nilai)).map(([nama]) => nama);
  if (ditanyakan.length > 0) fakta.push([gabung(ditanyakan), "Tanyakan saat konsultasi gratis"]);
  const jawabanBiaya = [
    ...rincian.slice(0, 3).filter(([, nilai]) => sudahDiisi(nilai)).map(([nama, nilai]) => `${nama}: ${nilai}.`),
    ditanyakan.length > 0
      ? `${gabung(ditanyakan)} untuk kelas terdekat kami jelaskan lewat WhatsApp. Konsultasinya gratis.`
      : "Ada pertanyaan lain? Konsultasinya gratis.",
  ].join(" ");

  return (
    <>
      <DataTerstruktur data={skemaKursus(p)} />

      <div className="wadah grid items-end gap-8 pt-6 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pt-10">
        <div className="lg:pb-14">
          <Link href="/program" className="inline-flex min-h-11 items-center font-medium text-biru underline underline-offset-4">Semua program</Link>
          <h1 className="mt-3 text-[2.5rem] leading-[1.08] font-extrabold text-biru sm:text-6xl">{p.nama}</h1>
          <p className="mt-4 max-w-xl text-xl font-medium text-balance sm:text-2xl">{p.janji}</p>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">{p.ringkasan}</p>
          <TombolWhatsApp program={p.nama} className="mt-7 hidden lg:inline-flex">Konsultasi program ini</TombolWhatsApp>
        </div>
        <Image
          src={p.foto.src}
          alt={p.foto.alt}
          preload
          fetchPriority="high"
          sizes="(min-width: 1152px) 500px, (min-width: 1024px) 44vw, 100vw"
          className="aspect-[4/3] w-full object-cover lg:aspect-square"
        />
      </div>

      <section aria-label="Informasi kelas" className="atas-navy bg-tinta text-white">
        <dl className="wadah flex flex-wrap gap-x-14 gap-y-6 py-8">
          {fakta.map(([nama, nilai]) => (
            <div key={nama}>
              <dt className="text-white/85">{nama}</dt>
              <dd className="mt-1 text-lg font-semibold">{nilai}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="judul-untuk" className="wadah grid gap-8 pt-16 lg:grid-cols-[1fr_1.7fr] lg:gap-14 lg:pt-24">
        <h2 id="judul-untuk" className="text-4xl sm:text-5xl">Untuk siapa</h2>
        <div>
          <p className="text-2xl font-medium text-balance">{p.untuk.join(", ")}</p>
          <p className="mt-5 text-lg text-muted-foreground">Program ini cocok bila Anda:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-lg marker:text-biru">
            {p.cocokBila.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </section>

      <section aria-labelledby="judul-materi" className="wadah grid gap-8 py-16 lg:grid-cols-[1fr_1.7fr] lg:gap-14 lg:py-24">
        <h2 id="judul-materi" className="text-4xl sm:text-5xl">Yang dipelajari</h2>
        <div>
          {p.materi.map((m) => (
            <div key={m.judul} className="grid gap-1 border-t py-5 sm:grid-cols-[1fr_1.5fr] sm:gap-6">
              <h3 className="text-xl">{m.judul}</h3>
              <p className="text-muted-foreground">{m.isi}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="judul-hasil" className="bg-kabut">
        <div className="wadah grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-14 lg:py-24">
          <div>
            <h2 id="judul-hasil" className="text-4xl sm:text-5xl">Hasil proyek</h2>
            <p className="mt-4 text-lg text-muted-foreground">Yang Anda kerjakan selama belajar:</p>
            <ul className="mt-4">
              {p.hasil.map((h) => <li key={h} className="border-t border-biru/30 py-4 text-xl font-medium">{h}</li>)}
            </ul>
            {daftarAlumni.some((a) => a.program === p.slug) && (
              <Link href={`/alumni?program=${p.slug}`} className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-semibold text-biru underline-offset-4 hover:underline">
                Lihat alumni program ini <ArrowRight aria-hidden className="size-4" />
              </Link>
            )}
          </div>
          <figure>
            {contoh[p.slug]}
            <figcaption className="mt-3 text-sm text-muted-foreground">Contoh latihan, bukan data peserta</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="judul-didapat" className="wadah pt-16 lg:pt-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
          <h2 id="judul-didapat" className="text-4xl sm:text-5xl">Yang Anda terima</h2>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {p.didapat.map((d) => <li key={d} className="border-t py-4 text-lg font-medium">{d}</li>)}
          </ul>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-1.5 sm:grid-cols-3 sm:gap-2">
          {p.galeri.map((g) => (
            <Image
              key={g.alt}
              src={g.src}
              alt={g.alt}
              sizes="(min-width: 1152px) 360px, (min-width: 640px) 33vw, 100vw"
              className="aspect-[4/3] w-full object-cover object-[50%_75%] first:col-span-2 sm:first:col-span-1"
            />
          ))}
        </div>
      </section>

      <BagianFaq
        daftar={[
          ...p.faq,
          { tanya: "Berapa biaya dan kapan jadwalnya?", jawab: jawabanBiaya },
        ]}
      />

      <PelatihanGratis />

      <nav aria-labelledby="judul-lain" className="wadah py-16 lg:py-24">
        <h2 id="judul-lain" className="text-2xl">Program lain</h2>
        <ul className="mt-4">
          {daftarProgram.filter((l) => l.slug !== p.slug).map((l) => (
            <li key={l.slug} className="border-t last:border-b">
              <Link href={`/program/${l.slug}`} className="group flex items-center justify-between gap-6 py-5">
                <span>
                  <span className="block font-judul text-xl font-bold text-biru underline-offset-4 group-hover:underline">{l.nama}</span>
                  <span className="text-muted-foreground">Untuk {l.untuk.join(", ")}</span>
                </span>
                <ArrowRight aria-hidden className="size-5 shrink-0 text-biru" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <Ajakan program={p.nama} />
    </>
  );
}
