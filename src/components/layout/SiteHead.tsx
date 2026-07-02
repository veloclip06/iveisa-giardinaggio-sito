import { Helmet } from "react-helmet-async";
import { site } from "@/content/site";
import { areas } from "@/content/areas";
import { buildLocalBusinessJsonLd } from "@/lib/jsonLd";

const title = "Giardiniere a Poggibonsi e Valdelsa | Iveisa Giardinaggio";
const description =
  "Manutenzione giardini a Poggibonsi, Colle di Val d'Elsa e Valdelsa: taglio erba, siepi, potature. Preventivo scritto in 24 ore, fattura, foto a fine lavoro. Scrivici su WhatsApp.";

export function SiteHead() {
  const jsonLd = buildLocalBusinessJsonLd(site, areas);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content="[PLACEHOLDER_OG_IMAGE — 1200x630, da produrre]" />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
}