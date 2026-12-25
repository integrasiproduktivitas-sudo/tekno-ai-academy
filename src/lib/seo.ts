import { domainSitus, PERLU_DIISI, situs } from "@/config/site";
import type { Program } from "@/data/program";

export function skemaOrganisasi() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: situs.nama,
    description: situs.deskripsi,
    ...(domainSitus && { url: domainSitus }),
    email: situs.email,
    telephone: `+${situs.whatsapp.split("/").pop()}`,
    sameAs: situs.medsos.map((m) => m.url),
    address: situs.kantor.map((k) => ({
      "@type": "PostalAddress",
      streetAddress: k.alamat,
      addressLocality: k.kota,
      addressCountry: "ID",
    })),
    parentOrganization: {
      "@type": "Organization",
      name: situs.induk.nama,
      legalName: situs.induk.badanHukum,
      url: situs.induk.url,
    },
  };
}

/** Data yang masih "[PERLU DIISI]" tidak ikut dikirim ke mesin pencari. */
export function skemaKursus(p: Program) {
  const terisi = (nilai: string) => !nilai.includes(PERLU_DIISI);
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: p.nama,
    description: `${p.janji} ${p.ringkasan}`,
    inLanguage: "id",
    ...(domainSitus && { url: `${domainSitus}/program/${p.slug}` }),
    provider: {
      "@type": "EducationalOrganization",
      name: situs.nama,
      ...(domainSitus && { url: domainSitus }),
    },
    audience: { "@type": "EducationalAudience", audienceType: p.untuk.join(", ") },
    teaches: p.materi.map((m) => m.judul),
    hasCourseInstance: p.format.map((f) => ({
      "@type": "CourseInstance",
      courseMode: f === "online" ? "Online" : "Onsite",
      ...(terisi(p.mentor) && { instructor: { "@type": "Person", name: p.mentor } }),
    })),
  };
}
