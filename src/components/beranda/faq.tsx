import { TeksIsi } from "@/components/teks-isi";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { Faq } from "@/data/faq";

export function BagianFaq({ daftar }: { daftar: Faq[] }) {
  return (
    <section aria-labelledby="judul-faq" className="wadah grid gap-8 py-16 lg:grid-cols-[1fr_1.7fr] lg:gap-14 lg:py-24">
      <h2 id="judul-faq" className="text-4xl sm:text-5xl">Yang sering ditanyakan</h2>
      <Accordion type="single" collapsible className="border-t">
        {daftar.map((f) => (
          <AccordionItem key={f.tanya} value={f.tanya}>
            <AccordionTrigger className="py-5 text-lg font-semibold">{f.tanya}</AccordionTrigger>
            <AccordionContent className="max-w-prose pb-6 text-base text-muted-foreground">
              <TeksIsi>{f.jawab}</TeksIsi>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
