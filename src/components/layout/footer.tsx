import Link from "next/link";
import { situs } from "@/config/site";
import { tautanWhatsApp } from "@/lib/whatsapp";
import { Logo } from "./logo";

const gayaTautan = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";

export function Footer() {
  return (
    <footer className="atas-navy bg-tinta text-white">
      <div className="wadah grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-3 font-semibold">{situs.namaLengkap}</p>
          <p className="mt-1 max-w-xs text-white/80">Belajar coding dan AI dari nol lewat proyek nyata.</p>
        </div>
        <nav aria-label="Menu bawah">
          <h2 className="font-sans text-base font-semibold tracking-normal">Halaman</h2>
          <ul className="mt-2">
            {situs.menu.map((m) => (
              <li key={m.href}><Link href={m.href} className={gayaTautan}>{m.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-sans text-base font-semibold tracking-normal">Ikuti kami</h2>
          <ul className="mt-2">
            {situs.medsos.map((m) => (
              <li key={m.url}><a href={m.url} target="_blank" rel="noopener noreferrer" className={gayaTautan}>{m.nama}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-base font-semibold tracking-normal">Hubungi kami</h2>
          <ul className="mt-2">
            <li><a href={tautanWhatsApp()} target="_blank" rel="noopener noreferrer" className={gayaTautan}>WhatsApp {situs.whatsappTampil}</a></li>
            <li><a href={`mailto:${situs.email}`} className={gayaTautan}>{situs.email}</a></li>
          </ul>
          <address className="mt-3 space-y-3 text-white/80 not-italic">
            {situs.kantor.map((k) => (
              <p key={k.kota}><span className="block font-medium text-white">{k.kota}</span>{k.alamat}</p>
            ))}
          </address>
        </div>
      </div>
      <div className="border-t border-white/20">
        <p className="wadah py-5 text-white/80">
          Bagian dari ekosistem{" "}
          <a href={situs.induk.url} target="_blank" rel="noopener noreferrer" className="inline-block py-2 font-medium text-white underline underline-offset-4">
            {situs.induk.nama}
          </a>{" "}
          ({situs.induk.badanHukum})
        </p>
      </div>
    </footer>
  );
}
