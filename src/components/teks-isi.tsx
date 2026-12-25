import { PERLU_DIISI } from "@/config/site";

/** Menandai "[PERLU DIISI]" supaya mudah ditemukan saat meninjau. */
export function TeksIsi({ children }: { children: string }) {
  return children.split(PERLU_DIISI).map((bagian, i) => (
    <span key={i}>
      {i > 0 && <mark className="bg-terang px-1 font-medium text-tinta">{PERLU_DIISI}</mark>}
      {bagian}
    </span>
  ));
}
