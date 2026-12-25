"use client";

import { MessageCircle } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { situs } from "@/config/site";
import {
  bacaIsian,
  BATAS_KEBUTUHAN,
  type GalatPenawaran,
  periksaPenawaran,
  pesanPenawaran,
} from "@/lib/validasi";
import { tautanPesan } from "@/lib/whatsapp";

const gayaInput = "mt-2 h-12 bg-white text-base md:text-base";
const gayaPilihan =
  "flex min-h-12 cursor-pointer items-center gap-3 rounded-md border border-input bg-white px-4 py-2 has-checked:border-biru has-checked:bg-kabut";

function Galat({ id, children }: { id: string; children?: string }) {
  return children ? <p id={id} className="mt-2 font-medium text-destructive">{children}</p> : null;
}

export function FormPenawaran({ program }: { program: string[] }) {
  const form = useRef<HTMLFormElement>(null);
  const [galat, setGalat] = useState<GalatPenawaran>({});
  const [tautan, setTautan] = useState<string>();

  /** Atribut agar pesan galat terbaca bersama kolomnya. */
  const status = (nama: keyof GalatPenawaran) => ({
    "aria-invalid": galat[nama] ? true : undefined,
    "aria-describedby": galat[nama] ? `galat-${nama}` : undefined,
  });

  function kirim(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const isi = bacaIsian(new FormData(e.currentTarget));
    const temuan = periksaPenawaran(isi);
    setGalat(temuan);
    setTautan(undefined);

    const pertama = Object.keys(isi).find((k) => k in temuan);
    if (pertama) {
      form.current?.querySelector<HTMLElement>(`[name="${pertama}"]`)?.focus();
      return;
    }
    const url = tautanPesan(pesanPenawaran(isi, situs.nama));
    setTautan(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  /** Setelah galat muncul, periksa ulang selama kolom diperbaiki. */
  function ubah() {
    setTautan(undefined);
    if (Object.keys(galat).length && form.current) {
      const terbaru = periksaPenawaran(bacaIsian(new FormData(form.current)));
      setGalat((lama) =>
        Object.fromEntries(Object.keys(lama).flatMap((k) => {
          const pesan = terbaru[k as keyof GalatPenawaran];
          return pesan ? [[k, pesan]] : [];
        })),
      );
    }
  }

  return (
    <form ref={form} onSubmit={kirim} onChange={ubah} noValidate aria-labelledby="judul-form" className="space-y-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <Label htmlFor="nama" className="text-base font-semibold">Nama Anda</Label>
          <Input id="nama" name="nama" autoComplete="name" required maxLength={80} className={gayaInput} {...status("nama")} />
          <Galat id="galat-nama">{galat.nama}</Galat>
        </div>
        <div>
          <Label htmlFor="perusahaan" className="text-base font-semibold">Perusahaan</Label>
          <Input id="perusahaan" name="perusahaan" autoComplete="organization" required maxLength={100} className={gayaInput} {...status("perusahaan")} />
          <Galat id="galat-perusahaan">{galat.perusahaan}</Galat>
        </div>
      </div>

      <div>
        <Label htmlFor="email" className="text-base font-semibold">Email <span className="font-normal text-muted-foreground">(opsional)</span></Label>
        <Input id="email" name="email" type="email" autoComplete="email" maxLength={120} className={gayaInput} {...status("email")} />
        <Galat id="galat-email">{galat.email}</Galat>
      </div>

      <fieldset>
        <legend className="font-semibold">Program yang diminati</legend>
        <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
          {[...program, "Belum tahu, butuh saran"].map((p) => (
            <label key={p} className={gayaPilihan}>
              <input type="checkbox" name="program" value={p} className="size-5 shrink-0 accent-biru" {...status("program")} />
              {p}
            </label>
          ))}
        </div>
        <Galat id="galat-program">{galat.program}</Galat>
      </fieldset>

      <div className="grid gap-7 sm:grid-cols-[1fr_2.1fr]">
        <div>
          <Label htmlFor="peserta" className="text-base font-semibold">Jumlah peserta</Label>
          <Input id="peserta" name="peserta" inputMode="numeric" required maxLength={5} className={gayaInput} {...status("peserta")} />
          <Galat id="galat-peserta">{galat.peserta}</Galat>
        </div>
        <fieldset>
          <legend className="font-semibold">Format</legend>
          <div className="mt-2 flex flex-wrap gap-2.5">
            {["Offline", "Online", "Belum tahu"].map((f) => (
              <label key={f} className={gayaPilihan}>
                <input type="radio" name="format" value={f} className="size-5 shrink-0 accent-biru" aria-describedby={galat.format ? "galat-format" : undefined} />
                {f}
              </label>
            ))}
          </div>
          <Galat id="galat-format">{galat.format}</Galat>
        </fieldset>
      </div>

      <div>
        <Label htmlFor="kebutuhan" className="text-base font-semibold">Ceritakan kebutuhan tim <span className="font-normal text-muted-foreground">(opsional)</span></Label>
        <p id="bantuan-kebutuhan" className="mt-1 text-muted-foreground">Misalnya bagian yang dilatih dan pekerjaan yang ingin dibereskan.</p>
        <Textarea
          id="kebutuhan"
          name="kebutuhan"
          rows={4}
          maxLength={BATAS_KEBUTUHAN}
          className="mt-2 min-h-28 bg-white text-base md:text-base"
          aria-invalid={galat.kebutuhan ? true : undefined}
          aria-describedby={galat.kebutuhan ? "bantuan-kebutuhan galat-kebutuhan" : "bantuan-kebutuhan"}
        />
        <Galat id="galat-kebutuhan">{galat.kebutuhan}</Galat>
      </div>

      <div>
        <Button type="submit" variant="cta" size="xl" className="w-full sm:w-auto">
          <MessageCircle aria-hidden /> Lanjut ke WhatsApp
        </Button>
        <p className="mt-3 text-muted-foreground">
          WhatsApp terbuka dengan pesan yang sudah terisi. Isian ini tidak disimpan di website.
        </p>
        <div role="status">
          {tautan && (
            <p className="mt-4 border-l-4 border-biru bg-white p-4">
              Pesan sudah siap. Tekan kirim di WhatsApp agar kami menerimanya.{" "}
              <a href={tautan} target="_blank" rel="noopener noreferrer" className="font-semibold text-biru underline underline-offset-4">
                WhatsApp tidak terbuka? Buka di sini
              </a>
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
