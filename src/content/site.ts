// DATI MANCANTI (sostituire i placeholder quando disponibili):
// - whatsapp: numero in formato internazionale senza "+" ne' spazi (es. 393331234567)
// - phone: numero leggibile (es. 333 123 4567) — usato anche nel link tel:
// - piva: partita IVA
// - email: opzionale; se vuota non viene mostrata
import type { SiteConfig } from "./types";

export const site: SiteConfig = {
  name: "Iveisa Giardinaggio",
  tagline: "Il verde in ordine, senza pensieri.",
  legalName: "Iveisa di Andries Ion",
  piva: "[PARTITA_IVA]",
  city: "Poggibonsi (SI)",
  phone: "[NUMERO_TELEFONO]",
  whatsapp: "[NUMERO_WHATSAPP]",
  email: "",
  waMessages: {
    generico: "Ciao, ho bisogno di un preventivo per il giardino a [comune].",
    manutenzione: "Ciao, vorrei un preventivo per la manutenzione programmata del giardino a [comune].",
    secondeCase: "Ciao, ho una casa in Valdelsa ma vivo altrove: vorrei informazioni sulla manutenzione a distanza.",
  },
  flags: { showGallery: true, showReviews: true },
  socials: [],
};