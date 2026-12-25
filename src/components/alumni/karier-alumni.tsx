import type { Alumni } from "@/data/alumni";

export function KarierAlumni({ alumni: { karier } }: { alumni: Alumni }) {
  if (!karier) return null;
  return (
    <p className="mt-3 font-semibold text-biru-tua">
      {karier.jenis === "magang" ? "Magang: " : "Berkarier: "}
      {karier.tempat}
    </p>
  );
}
