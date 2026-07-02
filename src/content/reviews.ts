// RECENSIONI MANCANTI. Quando arrivano quelle vere: author = nome reale +
// iniziale cognome (es. "Marco B."), comune reale, rating 1-5, source
// "google" | "diretta". VIETATO inventare recensioni: i placeholder devono
// dichiararsi tali a colpo d'occhio (author/comune tra parentesi quadre).
import type { Review } from "./types";

export const reviews: Review[] = [
  { id: "ph-1", author: "[Nome cliente]", comune: "[Comune]", text: "Recensione in arrivo — qui compariranno le parole dei primi clienti.", rating: 5, source: "diretta", visible: true },
  { id: "ph-2", author: "[Nome cliente]", comune: "[Comune]", text: "Recensione in arrivo — qui compariranno le parole dei primi clienti.", rating: 5, source: "diretta", visible: true },
  { id: "ph-3", author: "[Nome cliente]", comune: "[Comune]", text: "Recensione in arrivo — qui compariranno le parole dei primi clienti.", rating: 5, source: "diretta", visible: true },
];