import Image from "next/image";
import type { TempatKerja } from "@/data/tempat-kerja";

type Props = { daftar: TempatKerja[]; /** Tulis nama di bawah logo. */ bernama?: boolean };

/** Deretan logo. Tempat tanpa logo ditulis sebagai kalimat di bawahnya. */
export function LogoTempat({ daftar, bernama }: Props) {
  const berlogo = daftar.filter((t) => t.logo);
  const tanpaLogo = daftar.filter((t) => !t.logo);
  return (
    <>
      <ul className={bernama ? "grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 lg:grid-cols-5" : "grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-7"}>
        {berlogo.map((t) => (
          <li key={t.nama}>
            <Image
              src={`/logo/tempat-kerja/${t.logo}.webp`}
              alt={bernama ? "" : t.nama}
              width={480}
              height={210}
              sizes={bernama ? "(min-width: 1024px) 210px, (min-width: 640px) 31vw, 46vw" : "(min-width: 1024px) 150px, (min-width: 640px) 18vw, 30vw"}
              className="w-full"
            />
            {bernama && <p className="mt-2 leading-snug">{t.nama}</p>}
          </li>
        ))}
      </ul>
      {tanpaLogo.length > 0 && (
        <p className="mt-5 text-muted-foreground">Juga di {new Intl.ListFormat("id").format(tanpaLogo.map((t) => t.nama))}.</p>
      )}
    </>
  );
}
