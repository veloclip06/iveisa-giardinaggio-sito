// FOTO MANCANTI. Formato richiesto: before/after JPG/WebP orizzontali,
// min 1600px lato lungo, STESSA inquadratura prima e dopo.
// Sostituire un placeholder = compilare before/after con i path reali e
// aggiornare comune + label (obbligatori: comune reale + tipo di lavoro).
// Mai foto stock o AI: solo lavori veri.
import type { GalleryItem } from "./types";

export const gallery: GalleryItem[] = [
  { id: "ph-1", serviceId: "taglio-erba", comune: "[Comune]", label: "Foto in arrivo — primo intervento documentato qui", before: "", after: "", visible: true },
  { id: "ph-2", serviceId: "siepi", comune: "[Comune]", label: "Foto in arrivo — primo intervento documentato qui", before: "", after: "", visible: true },
  { id: "ph-3", serviceId: "pulizia-aree-verdi", comune: "[Comune]", label: "Foto in arrivo — primo intervento documentato qui", before: "", after: "", visible: true },
];