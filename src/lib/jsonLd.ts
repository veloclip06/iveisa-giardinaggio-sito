import type { SiteConfig } from "@/content/types";

export function buildLocalBusinessJsonLd(site: SiteConfig, areas: string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    description:
      "Manutenzione del verde in Valdelsa: taglio erba e prati, siepi, potature, piantumazione, pulizia aree verdi, smaltimento sfalci a norma. Preventivo scritto in 24 ore, fattura e foto a fine intervento.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Poggibonsi",
      addressRegion: "SI",
      addressCountry: "IT",
    },
    telephone: site.phone,
    priceRange: "€€",
    areaServed: areas,
    // aggregateRating: solo con recensioni vere
    // url profilo Google: solo a verifica completata
    // openingHours: da definire
  };
}