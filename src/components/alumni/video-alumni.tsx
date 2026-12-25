import { Play } from "lucide-react";
import { videoAlumni } from "@/data/alumni";

export function VideoAlumni() {
  return (
    <section aria-labelledby="judul-video" className="atas-biru bg-biru text-white">
      <div className="wadah grid gap-8 py-14 lg:grid-cols-[1fr_1.9fr] lg:gap-14 lg:py-20">
        <h2 id="judul-video" className="text-4xl">Dengar langsung dari alumni</h2>
        <ul>
          {videoAlumni.map((v) => (
            <li key={v.id} className="border-t border-white/40 last:border-b">
              <a
                href={`https://www.youtube.com/watch?v=${v.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 py-5"
              >
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white text-biru">
                  <Play aria-hidden className="size-6 translate-x-0.5 fill-current" />
                </span>
                <span>
                  <span className="block text-xl font-semibold group-hover:underline group-hover:underline-offset-4">{v.judul}</span>
                  <span className="mt-1 block">Bersama {v.nama}, di YouTube<span className="sr-only">, buka di tab baru</span></span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
